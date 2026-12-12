/* 构建：合并逻辑/英语题库，打乱选项与错因，写入 data/qbank-*.js */
var fs = require('fs');

/* 固定种子伪随机，保证每次构建结果一致 */
function rng(seed){
  var s = seed >>> 0;
  return function(){
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function shuffleQ(q, rand){
  var idx = [0, 1, 2, 3, 4];
  for (var i = 4; i > 0; i--){
    var j = Math.floor(rand() * (i + 1));
    var t = idx[i]; idx[i] = idx[j]; idx[j] = t;
  }
  var opts = idx.map(function (k) { return q.options[k]; });
  var why = idx.map(function (k) { return q.why[k]; });
  var ans = idx.indexOf(q.answer);
  return {
    tag: q.tag, q: q.q, options: opts, answer: ans,
    steps: q.steps, point: q.point, why: why
  };
}

function build(srcFiles, outFile, header, seed){
  var arr = [];
  srcFiles.forEach(function (f) { arr = arr.concat(require(f)); });
  var rand = rng(seed);
  var out = arr.map(function (q) { return shuffleQ(q, rand); });
  out.forEach(function (q, i) { q.id = 'Q' + (i + 1); q.src = '大纲模拟题'; });
  var body = JSON.stringify(out.map(function (q) {
    return {
      id: q.id, tag: q.tag, src: q.src, q: q.q,
      options: q.options, answer: q.answer,
      steps: q.steps, point: q.point, why: q.why
    };
  }));
  fs.writeFileSync(outFile, '/* ' + header + ' */\nwindow.' + (outFile.indexOf('logic') >= 0 ? 'QBANK_LOGIC' : 'QBANK_ENGLISH') + ' = ' + body + ';\n');
  var dist = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  out.forEach(function (q) { dist['ABCDE'[q.answer]]++; });
  console.log(outFile.split('/').pop(), '题数', out.length, '答案分布', JSON.stringify(dist));
  return out;
}

build(['./_lg1.js', './_lg2.js', './_lg3.js', './_lg4.js'], './data/qbank-logic.js',
  '逻辑题库 · 管理类联考(199)大纲考点 · 320 道 · 20 个板块 · 题干唯一 · 结论由推理结构确定', 19970413);

build(['./_en1.js', './_en2.js'], './data/qbank-english.js',
  '英语二题库 · 18 个板块 · 324 道 · 题干唯一 · 选项与逐项错因一一对应', 20490607);
