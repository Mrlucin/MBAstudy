/* 骨架审计：把题干里的数字归一为 #，统计每个板块有多少种不同句式。
   同一句式换数字（"总数从 X 变为 Y"重复 16 次）属于不合格题库，门禁 >= 4。 */
var fs = require('fs');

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
var MIN = 4;
var bad = 0;

BANKS.forEach(function (b) {
  var arr = load(b.file, b.varName);
  var byTag = {};
  arr.forEach(function (q) {
    var sk = String(q.q)
      .replace(/[0-9]+(?:\.[0-9]+)?/g, '#')
      .replace(/\s+/g, '');
    (byTag[q.tag] = byTag[q.tag] || {})[sk] = 1;
  });
  var rows = Object.keys(byTag).map(function (t) {
    var st = byTag[t], n = Object.keys(st).length;
    var maxRep = 0;
    arr.forEach(function (q) {
      if (q.tag !== t) return;
      var sk = String(q.q).replace(/[0-9]+(?:\.[0-9]+)?/g, '#').replace(/\s+/g, '');
      var c = arr.filter(function (x) {
        return x.tag === t && String(x.q).replace(/[0-9]+(?:\.[0-9]+)?/g, '#').replace(/\s+/g, '') === sk;
      }).length;
      if (c > maxRep) maxRep = c;
    });
    return { tag: t, cnt: arr.filter(function (q) { return q.tag === t; }).length, sk: n, maxRep: maxRep };
  });
  rows.sort(function (a, c) { return a.sk - c.sk; });
  console.log('\n=== ' + b.name + ' 骨架统计（每题一句式才叫分散）===');
  rows.forEach(function (r) {
    var flag = r.sk < MIN ? '  ← 不合格' : '';
    if (r.sk < MIN) bad++;
    console.log('  ' + r.tag + '  ' + r.cnt + '题 / ' + r.sk + ' 种骨架 / 最大重复 ' + r.maxRep + flag);
  });
});

console.log('\n不合格板块 ' + bad + ' 个（门禁：每板块至少 ' + MIN + ' 种骨架）');
process.exit(bad ? 1 : 0);
