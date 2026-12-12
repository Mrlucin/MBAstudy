/* 深度审计：按 app.js 的真实合并顺序重建三科题库池，逐题过 12 类规则 */
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var ROOT = path.join(__dirname, '..');
var sandbox = { window: {}, console: console };
['qbank-math.js', 'qbank-logic.js', 'qbank-english.js', 'exam-bank.js',
 'math-1.js', 'math-2.js', 'logic-1.js', 'logic-2.js', 'english-1.js', 'english-2.js',
 'why-1.js', 'why-2.js', 'why-3.js', 'why-ex.js'].forEach(function (f) {
  var p = path.join(ROOT, 'data', f);
  if (!fs.existsSync(p)) return;
  vm.runInNewContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: f });
});
var W = sandbox.window;

/* ---------- 组装池（严格照 app.js 的 buildExamPools） ---------- */
function buildPools() {
  var pools = { math: [], logic: [], english: [] };
  var OW = W.OPTION_WHY || {};
  var QB = { math: W.QBANK_MATH, logic: W.QBANK_LOGIC, english: W.QBANK_ENGLISH };
  ['math', 'logic', 'english'].forEach(function (sub) {
    (QB[sub] || []).forEach(function (q) {
      pools[sub].push({ id: 'qb-' + sub + '-' + q.id, from: '大纲模拟题', tag: q.tag, q: q.q,
        options: q.options, answer: q.answer, steps: q.steps || [], point: q.point || '',
        why: q.why || [], src: q.src, strict: true });
    });
  });
  var EB = W.EXAM_BANK || {};
  ['math', 'logic', 'english'].forEach(function (sub) {
    var b = EB[sub];
    ((b && b.items) || []).forEach(function (q) {
      pools[sub].push({ id: 'bk-' + sub + '-' + q.id, from: '真题', tag: q.tag || '', q: q.q,
        options: q.options, answer: q.answer, steps: q.steps || [], point: q.point || '',
        why: q.why || [], src: q.src, strict: false });
    });
  });
  [['math', W.MATH_CHAPTERS], ['logic', W.LOGIC_CHAPTERS], ['english', W.ENGLISH_CHAPTERS]].forEach(function (g) {
    (g[1] || []).forEach(function (ch) {
      (ch.examples || []).forEach(function (q, i) {
        if (!q.options || q.options.length !== 5) return; /* 与 app.js 一致：四选项示例不进题池 */
        pools[g[0]].push({ id: 'ex-' + ch.id + '-' + i, from: '章节例题', tag: q.tag || ch.title, q: q.q,
          options: q.options, answer: q.answer, steps: q.steps || [], point: q.point || '',
          why: OW[ch.id + '-e' + i] || [], src: ch.title, strict: false, chapter: ch.id });
      });
      (ch.practices || []).forEach(function (q, i) {
        if (!q.options || q.options.length !== 5) return;
        pools[g[0]].push({ id: 'pr-' + ch.id + '-' + i, from: '章节练习', tag: '章节练习', q: q.q,
          options: q.options, answer: q.answer, steps: q.explain ? [q.explain] : [], point: '',
          why: OW[ch.id + '-p' + i] || [], src: ch.title, strict: false, chapter: ch.id });
      });
    });
  });
  return pools;
}

var pools = buildPools();
var all = [];
Object.keys(pools).forEach(function (sub) {
  pools[sub].forEach(function (q) { q.sub = sub; all.push(q); });
});

/* ---------- 工具 ---------- */
function txt(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, ''); }
var problems = [];
function bad(q, rule, detail) {
  problems.push({ sub: q.sub, id: q.id, from: q.from, tag: q.tag, rule: rule, detail: detail,
    q: String(q.q).slice(0, 60) });
}
var PLACEHOLDER = /\bundefined\b|\bNaN\b|\bnull\b|\[object |%s|%d|Infinity|\{0\}/;

/* ---------- 规则 ---------- */
all.forEach(function (q) {
  var stem = txt(q.q);
  // ① 题干
  if (!stem || stem.length < 8) bad(q, '题干为空或过短', JSON.stringify(stem.slice(0, 20)));
  // ② 选项数量与内容
  if (!Array.isArray(q.options) || q.options.length !== 5) {
    bad(q, '选项数不为5', '实际 ' + (q.options || []).length);
  } else {
    var opts = q.options.map(txt);
    if (opts.some(function (o) { return !o.trim(); })) bad(q, '存在空选项', JSON.stringify(opts));
    if (new Set(opts).size !== opts.length) bad(q, '选项重复', JSON.stringify(opts));
    var lc = opts.map(function (o) { return o.trim().toLowerCase(); });
    if (new Set(lc).size !== lc.length) bad(q, '选项重复(忽略大小写/空格)', JSON.stringify(opts));
  }
  // ③ 答案下标
  if (typeof q.answer !== 'number' || q.answer % 1 !== 0 || q.answer < 0 || q.answer > 4) {
    bad(q, '答案下标非法', String(q.answer));
  }
  // ④ 解析
  if (!Array.isArray(q.steps) || q.steps.length === 0) bad(q, '无解析', '');
  else if (q.strict && q.steps.length < 2) bad(q, '解析不足2步', q.steps.length);
  else if (q.steps.some(function (s) { return typeof s !== 'string' || !txt(s).trim(); })) {
    bad(q, '解析含空步', JSON.stringify(q.steps).slice(0, 60));
  }
  // ⑤ 考点（新库必须）
  if (q.strict && (!q.point || !txt(q.point).trim())) bad(q, '考点为空', '');
  // ⑥ 错因对齐
  if (Array.isArray(q.why) && q.why.length) {
    if (q.why.length !== 5) bad(q, '错因数不为5', q.why.length);
    else {
      if (q.why[q.answer] !== '') bad(q, '正确项错因非空', JSON.stringify(q.why[q.answer]));
      q.why.forEach(function (w, i) {
        if (i !== q.answer && (!w || !String(w).trim())) bad(q, '干扰项缺错因', '第' + i + '项 ' + txt(q.options[i]));
        if (i !== q.answer && String(w).trim() === txt(q.options[i]).trim()) bad(q, '错因只是复述选项', '第' + i + '项');
      });
    }
  } else if (q.strict) bad(q, '错因整体缺失', '');
  // ⑦ 占位符与未替换
  var blob = [q.q].concat(q.options || [], q.steps || [], [q.point || ''], q.why || []).map(txt).join('\u0001');
  if (PLACEHOLDER.test(blob)) bad(q, '含占位符/异常值', (blob.match(PLACEHOLDER) || [''])[0]);
  if (/。{2,}|，，|、、|的的|了了|是是/.test(blob)) bad(q, '标点或叠字异常', (blob.match(/。{2,}|，，|、、|的的|了了|是是/) || [''])[0]);
  // ⑧ 解析里"选X"与答案一致性
  (q.steps || []).forEach(function (s) {
    var m = String(s).match(/(?<!不)选\s*([A-E])\b/);
    if (m && 'ABCDE'.indexOf(m[1]) !== q.answer) bad(q, '解析写选'+m[1]+'与答案不符', '答案' + 'ABCDE'[q.answer]);
    var m2 = String(s).match(/正确答案\s*[是为:：]?\s*([A-E])\b/);
    if (m2 && 'ABCDE'.indexOf(m2[1]) !== q.answer) bad(q, '解析写正确答案'+m2[1]+'与答案不符', '答案' + 'ABCDE'[q.answer]);
  });
  // ⑨ 浮点裸露
  if (/\d\.\d{3,}/.test(blob)) bad(q, '出现三位以上小数', (blob.match(/\d\.\d{3,}/) || [''])[0]);
  // ⑩ 选项过长/过短极端
  if (Array.isArray(q.options) && q.options.length === 5) {
    var L = q.options.map(function (o) { return txt(o).length; });
    var cap = q.sub === 'english' ? 150 : 60; /* 英语阅读/翻译选项本身就是句子 */
    if (Math.max.apply(null, L) > cap) bad(q, '选项过长(>' + cap + '字)', '最长' + Math.max.apply(null, L));
  }
});

/* ⑪ 题干重复（池内 + 跨科） */
Object.keys(pools).forEach(function (sub) {
  var seen = {};
  pools[sub].forEach(function (q) {
    var k = txt(q.q).replace(/\s+/g, '');
    if (seen[k]) bad(q, '题干重复', '与 ' + seen[k] + ' 相同');
    else seen[k] = q.id;
  });
});

/* ⑫ 单位一致性：题干问什么，选项该带对应量词 */
var UNIT_RULES = [
  { ask: /多少(组|队)/, unit: /组|队/ },
  { ask: /多少(条|艘)/, unit: /条|艘/ },
  { ask: /多少(人|名)/, unit: /人|名/ },
  { ask: /多少(小时|分钟)/, unit: /小时|分钟/ },
  { ask: /(多少|几)(种|个)/, unit: /种|个/ },
  { ask: /多少元|几元/, unit: /元/ },
  { ask: /百分之几|占比|百分比|比率|概率是/, unit: /%|／|/ }
];
pools.math.forEach(function (q) {
  var stem = txt(q.q);
  if (!Array.isArray(q.options) || q.options.length !== 5) return;
  UNIT_RULES.forEach(function (r) {
    if (!r.ask.test(stem)) return;
    var hit = q.options.filter(function (o) { return r.unit.test(txt(o)); }).length;
    if (hit === 0) bad(q, '选项缺题干要求的量词', stem.match(r.ask)[0] + ' → 选项 ' + JSON.stringify(q.options.map(txt)));
    else if (hit < 5 && hit > 0) bad(q, '选项量词不一致', stem.match(r.ask)[0] + ' → ' + JSON.stringify(q.options.map(txt)));
  });
});

/* ---------- 输出 ---------- */
var byRule = {};
problems.forEach(function (p) { byRule[p.rule] = (byRule[p.rule] || 0) + 1; });
console.log('池规模：数学 ' + pools.math.length + ' / 逻辑 ' + pools.logic.length + ' / 英语 ' + pools.english.length);
console.log('规则命中统计：');
Object.keys(byRule).forEach(function (k) { console.log('  ' + k + ' × ' + byRule[k]); });
console.log('总问题 ' + problems.length);
var shown = 0;
problems.forEach(function (p) {
  if (shown >= 40) return;
  shown++;
  console.log('[' + p.sub + '][' + p.from + '][' + p.rule + '] ' + p.id + ' | ' + p.detail + ' | ' + p.q);
});
if (problems.length > 40) console.log('…… 其余 ' + (problems.length - 40) + ' 条省略');
