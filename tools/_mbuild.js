/* 构建数学题库：合并四段生成结果，写 data/qbank-math.js */
var fs = require('fs');
var path = require('path');

var arr = [];
['./_m1.js', './_m2.js', './_m3.js', './_m4.js'].forEach(function (f) {
  var part = require(f);
  arr = arr.concat(part);
});

function expectN(tag, n){
  var c = arr.filter(function (q) { return q.tag === tag; }).length;
  if (c !== n) throw new Error(tag + ' 题数 ' + c + '，应为 ' + n);
}

var TAGS = {
  '盈亏问题': 16, '百分比变化': 16, '利润折扣': 16, '比例分配': 16, '行程问题': 16,
  '工程问题': 16, '浓度问题': 16, '等差数列': 16, '等比数列': 16, '韦达定理': 16,
  '平均数': 16, '排列组合': 16, '概率': 16, '平面几何': 16, '解析几何': 16,
  '充分性判断': 16, '绝对值': 16, '整除余数': 16, '容斥原理': 16, '均值不等式': 16
};
Object.keys(TAGS).forEach(function (t) { expectN(t, TAGS[t]); });
if (arr.length !== 320) throw new Error('总数 ' + arr.length + '，应为 320');

/* 题干唯一 */
var seen = {};
arr.forEach(function (q) {
  var k = q.q.replace(/\s+/g, '');
  if (seen[k]) throw new Error('题干重复：' + q.q.slice(0, 40));
  seen[k] = 1;
});

/* 每个板块至少 4 种句式 */
Object.keys(TAGS).forEach(function (t) {
  var sk = {};
  arr.filter(function (q) { return q.tag === t; }).forEach(function (q) {
    var k = q.q.replace(/[0-9]+(\.[0-9]+)?/g, '#');
    sk[k] = 1;
  });
  var n = Object.keys(sk).length;
  if (n < 4) throw new Error(t + ' 句式只有 ' + n + ' 种，应为 4 种以上');
});

arr.forEach(function (q, i) { q.id = 'Q' + (i + 1); q.src = '大纲模拟题'; });

var body = JSON.stringify(arr.map(function (q) {
  return {
    id: q.id, tag: q.tag, src: q.src, q: q.q,
    options: q.options, answer: q.answer,
    steps: q.steps, point: q.point, why: q.why
  };
}));
var out = path.join(__dirname, '..', 'data', 'qbank-math.js');
fs.writeFileSync(out, '/* 数学题库 · 管理类联考(199)大纲考点 · 320 道 · 20 个板块 · 每板块 4 种题型结构 · 题干唯一 */\nwindow.QBANK_MATH = ' + body + ';\n');

var dist = { A: 0, B: 0, C: 0, D: 0, E: 0 };
arr.forEach(function (q) { dist['ABCDE'[q.answer]]++; });
console.log('数学题库已生成：320 题，答案分布', JSON.stringify(dist));
