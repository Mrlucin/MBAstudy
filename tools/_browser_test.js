/* 浏览器端实测：真实 Edge 里打开页面，逐题点选项，核对反馈与数据文件是否一致 */
const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');

const PORT = 9444;
const BASE = 'http://127.0.0.1:8777';
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

function get(path, method = 'GET') {
  return new Promise((res, rej) => {
    const req = http.request({ host: '127.0.0.1', port: PORT, path, method }, r => {
      let b = '';
      r.on('data', d => (b += d));
      r.on('end', () => { try { res(JSON.parse(b)); } catch (e) { res(b); } });
    });
    req.on('error', rej);
    req.end();
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const proc = spawn(EDGE, [
    '--headless=new', `--remote-debugging-port=${PORT}`,
    '--user-data-dir=' + require('os').tmpdir() + '/mba-cdp-test',
    '--no-first-run', '--disable-gpu', 'about:blank'
  ], { stdio: 'ignore' });

  let ver = null;
  for (let i = 0; i < 60; i++) {
    try { ver = await get('/json/version'); break; } catch (e) { await sleep(250); }
  }
  if (!ver) { console.log('浏览器没起来'); proc.kill(); process.exit(1); }

  const tab = await get('/json/new?' + encodeURIComponent(BASE + '/index.html#/exam'), 'PUT');
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text + ' ' + (m.params.exceptionDetails.exception || {}).description);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map(a => a.value).join(' '));
  };
  const send = (method, params = {}) => new Promise(res => {
    const mid = ++id;
    pending.set(mid, res);
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  const evalJS = async expr => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result && r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
    return r.result.result.value;
  };

  await new Promise(r => ws.onopen = r);
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await sleep(1200);

  // 1) 首页与刷题页能正常渲染
  const homeText = await evalJS("document.body.innerText.slice(0,120)");
  console.log('首页片段：', JSON.stringify(homeText.replace(/\n/g, ' | ')));

  await evalJS("location.hash='#/exam'");
  await sleep(800);
  const examText = await evalJS("document.querySelector('#page').innerText");
  const counts = await evalJS("[].map.call(document.querySelectorAll('#page .prac-meta, #page .sub-count, #page div'),function(){}).length");
  console.log('刷题页片段：', JSON.stringify(examText.replace(/\n/g, ' | ').slice(0, 220)));

  // 2) 取三科真实题号，逐题打开、点最后一个选项、核对反馈里的正确答案
  const bank = JSON.parse(fs.readFileSync('./data/qbank-math.js', 'utf8').replace(/^[\s\S]*?=\s*/, '').replace(/;\s*$/, ''));
  const logic = JSON.parse(fs.readFileSync('./data/qbank-logic.js', 'utf8').replace(/^[\s\S]*?=\s*/, '').replace(/;\s*$/, ''));
  const en = JSON.parse(fs.readFileSync('./data/qbank-english.js', 'utf8').replace(/^[\s\S]*?=\s*/, '').replace(/;\s*$/, ''));

  const cases = [
    ['math', 'qb-math-Q1', bank[0]],
    ['math', 'qb-math-Q245', bank[244]],
    ['math', 'qb-math-Q193', bank[192]],
    ['logic', 'qb-logic-Q1', logic[0]],
    ['logic', 'qb-logic-Q289', logic[288]],
    ['english', 'qb-english-Q1', en[0]],
    ['english', 'qb-english-Q235', en[234]]
  ];
  let ok = 0;
  for (const [sub, qid, item] of cases) {
    await evalJS(`location.hash='#/exam/${sub}/q/${qid}'`);
    await sleep(700);
    const dom = await evalJS(`(function(){
      var opts=[].map.call(document.querySelectorAll('.opt'),function(b){return b.innerText.replace(/^[A-E]\\s*/,'').trim();});
      return {n:opts.length, opts:opts, stem:(document.querySelector('.qstem')||document.body).innerText.slice(0,40)};
    })()`);
    if (!dom || dom.n !== 5) { console.log('✗', qid, '选项数异常', dom && dom.n); continue; }
    const wrongLetter = 'ABCDE'[[0, 1, 2, 3, 4].filter(i => i !== item.answer)[0]];
    await evalJS(`document.querySelectorAll('.opt')[${[0, 1, 2, 3, 4].filter(i => i !== item.answer)[0]}].click()`);
    await sleep(200);
    await evalJS("var b=document.querySelector('[data-excheck]'); if(b) b.click();");
    await sleep(400);
    const fb = await evalJS("(document.querySelector('#exFb')||document.body).innerText");
    const expect = '正确答案：' + 'ABCDE'[item.answer] + '. ' + item.options[item.answer];
    const hit = fb.replace(/\s+/g, '').indexOf(('正确答案：' + 'ABCDE'[item.answer] + '.').replace(/\s+/g, '')) >= 0;
    console.log(hit ? '✓' : '✗', sub, qid, '点', wrongLetter, '→', fb.split('\n')[0].slice(0, 60));
    if (hit) ok++;
  }
  console.log('打通', ok + '/' + cases.length);
  if (errors.length) console.log('控制台报错：', errors.slice(0, 5));
  else console.log('控制台无报错');

  ws.close();
  proc.kill();
  process.exit(0);
})();
