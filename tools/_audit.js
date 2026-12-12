/* 全库审计：数学 / 逻辑 / 英语，问题清零才算通过 */
var fs = require('fs');
var path = require('path');

function load(file, varName){
  var src = fs.readFileSync(file, 'utf8');
  var w = {};
  eval(src.replace('window.' + varName, 'w.' + varName));
  return w[varName];
}

var BANKS = [
  { name: '数学', file: './data/qbank-math.js', varName: 'QBANK_MATH' },
  { name: '逻辑', file: './data/qbank-logic.js', varName: 'QBANK_LOGIC' },
  { name: '英语', file: './data/qbank-english.js', varName: 'QBANK_ENGLISH' }
];

var totalIssues = 0;
BANKS.forEach(function (b) {
  var arr = load(b.file, b.varName);
  var issues = [];
  var stems = {};
  var ids = {};
  var tagCount = {};
  var dist = { A: 0, B: 0, C: 0, D: 0, E: 0 };

  arr.forEach(function (q, i) {
    var no = '#' + (i + 1);
    if (!q.id) issues.push(no + ' 缺 id');
    else if (ids[q.id]) issues.push(no + ' id 重复 ' + q.id);
    else ids[q.id] = 1;
    if (!q.tag) issues.push(no + ' 缺 tag');
    tagCount[q.tag] = (tagCount[q.tag] || 0) + 1;

    if (typeof q.q !== 'string' || q.q.trim().length < 8) issues.push(no + ' 题干过短');
    if (stems[q.q]) issues.push(no + ' 题干重复（与 ' + stems[q.q] + '）');
    else stems[q.q] = no;
    if (/^( |\t)|( |\t)$/.test(q.q)) issues.push(no + ' 题干首尾有空白');

    if (!Array.isArray(q.options) || q.options.length !== 5) issues.push(no + ' 选项数 ' + (q.options || []).length);
    else {
      if (new Set(q.options).size !== 5) issues.push(no + ' 选项有重复');
      q.options.forEach(function (o, k) {
        if (typeof o !== 'string' || !o.trim()) issues.push(no + ' 选项' + k + ' 为空');
        if (/undefined|NaN|\[object Object\]/.test(String(o))) issues.push(no + ' 选项' + k + ' 含异常文本');
      });
    }
    if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 4) issues.push(no + ' answer 非法');

    if (!Array.isArray(q.steps) || q.steps.length < 2) issues.push(no + ' 解析不足两步');
    else q.steps.forEach(function (s, k) {
      if (typeof s !== 'string' || !s.trim()) issues.push(no + ' 第' + (k + 1) + '步解析为空');
      if (/undefined|NaN|\[object Object\]/.test(s)) issues.push(no + ' 解析含异常文本');
    });
    if (typeof q.point !== 'string' || !q.point.trim()) issues.push(no + ' 考点为空');

    if (!Array.isArray(q.why) || q.why.length !== 5) issues.push(no + ' 错因数 ' + (q.why || []).length);
    else {
      if (q.why[q.answer] !== '') issues.push(no + ' 正确项错因未留空');
      q.why.forEach(function (w, k) {
        if (k !== q.answer && (typeof w !== 'string' || !w.trim())) issues.push(no + ' 选项' + k + ' 缺错因');
      });
    }
    if ('ABCDE'[q.answer]) dist['ABCDE'[q.answer]]++;

    /* 数学专项：解析里的选项字母与答案一致 */
    if (b.name === '数学') {
      var joined = (q.steps || []).join('');
      var m = joined.match(/选\s*([A-E])/g);
      if (m) m.forEach(function (mm) {
        var L = mm.replace(/[^A-E]/g, '');
        if (L !== 'ABCDE'[q.answer]) issues.push(no + ' 解析写"选' + L + '"，实际答案是 ' + 'ABCDE'[q.answer]);
      });
      (q.options || []).forEach(function (o, k) {
        var f = String(o).match(/\d+\.\d{3,}/);
        if (f) issues.push(no + ' 选项' + k + ' 出现未约小数 ' + f[0]);
      });
      var blob2 = q.q + ' ' + (q.steps || []).join(' ');
      if (/[−-]\s*-/.test(blob2)) issues.push(no + ' 出现减负数的写法');
      var POSU = /(天|小时|分钟|秒|克|千克|米|厘米|千米|元|万元|人|名|个|本|件|台|升|页|岁|平方米|平方厘米|立方米|%)/;
      var corr = String((q.options || [])[q.answer] || '');
      if (POSU.test(corr)) (q.options || []).forEach(function (o, k) {
        if (k === q.answer) return;
        var m2 = String(o).match(/^(-?\d+(?:\.\d+)?)/);
        if (m2 && Number(m2[1]) <= 0) issues.push(no + ' 正数量词题出现非正干扰项 ' + o);
      });
    }
    /* 通用文案残留检查 */
    var all = q.q + ' ' + (q.options || []).join(' ') + ' ' + (q.steps || []).join(' ') + ' ' + (q.why || []).join(' ');
    if (/四人四人|第0位|SKIP|TODO|XXX/.test(all)) issues.push(no + ' 文案残留异常');
  });

  console.log('\n=== ' + b.name + ' ===');
  console.log('题数 ' + arr.length + '，板块 ' + Object.keys(tagCount).length + '，题干去重 ' + Object.keys(stems).length);
  console.log('答案分布 ' + JSON.stringify(dist));

  /* 骨架门禁：同一板块内，题干数字归一后至少要有 4 种不同句式 */
  var skByTag = {};
  arr.forEach(function (q) {
    var sk = String(q.q).replace(/[0-9]+(?:\.[0-9]+)?/g, '#').replace(/\s+/g, '');
    (skByTag[q.tag] = skByTag[q.tag] || {})[sk] = 1;
  });
  Object.keys(skByTag).forEach(function (t) {
    var n = Object.keys(skByTag[t]).length;
    if (n < 4) issues.push('板块「' + t + '」只有 ' + n + ' 种句式，同一句式换数字不合格（需 ≥4）');
  });

  if (issues.length) {
    console.log('问题 ' + issues.length + ' 条：');
    issues.slice(0, 40).forEach(function (x) { console.log('  ' + x); });
    totalIssues += issues.length;
  } else {
    console.log('问题 0 条');
  }
});

console.log('\n合计问题 ' + totalIssues + ' 条');
process.exit(totalIssues ? 1 : 0);
