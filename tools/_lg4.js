/* 逻辑题库·第四部分：分析推理 / 集合计数 / 比例推理 / 推论题（64 题） */
var L = [];

function Q(tag, q, correct, w1, w2, w3, w4, steps, point, whys){
  L.push({
    tag: tag, q: q,
    options: [correct, w1, w2, w3, w4], answer: 0,
    steps: steps, point: point, why: [''].concat(whys)
  });
}

/* ===================== 17. 分析推理（16 题，枚举求解） ===================== */
function perms(a){
  if (a.length <= 1) return [a.slice()];
  var out = [];
  a.forEach(function (x, i) {
    var rest = a.slice(0, i).concat(a.slice(i + 1));
    perms(rest).forEach(function (p) { out.push([x].concat(p)); });
  });
  return out;
}
function posOf(arr, x){ return arr.indexOf(x); }
function ok(arr, c){
  var t = c[0];
  if (t === 'before') return posOf(arr, c[1]) < posOf(arr, c[2]);
  if (t === 'adj') return Math.abs(posOf(arr, c[1]) - posOf(arr, c[2])) === 1;
  if (t === 'notfirst') return posOf(arr, c[1]) !== 0;
  if (t === 'notlast') return posOf(arr, c[1]) !== 3;
  if (t === 'pos') return posOf(arr, c[1]) === c[2];
  if (t === 'notpos') return posOf(arr, c[1]) !== c[2];
  if (t === 'gap') return Math.abs(posOf(arr, c[1]) - posOf(arr, c[2])) === c[3] + 1;
  return false;
}
function cText(c){
  var t = c[0];
  if (t === 'before') return c[1] + '排在' + c[2] + '之前';
  if (t === 'adj') return c[1] + '与' + c[2] + '相邻';
  if (t === 'notfirst') return c[1] + '不在第一位';
  if (t === 'notlast') return c[1] + '不在最后一位';
  if (t === 'pos') return c[1] + '排在第' + (c[2] + 1) + '位';
  if (t === 'notpos') return c[1] + '不排在第' + (c[2] + 1) + '位';
  if (t === 'gap') return c[1] + '与' + c[2] + '之间隔着' + c[3] + '人';
  return '';
}
function sHold(arr, s){
  var t = s[0];
  if (t === 'before') return posOf(arr, s[1]) < posOf(arr, s[2]);
  if (t === 'adj') return Math.abs(posOf(arr, s[1]) - posOf(arr, s[2])) === 1;
  if (t === 'pos') return posOf(arr, s[1]) === s[2];
  if (t === 'end') return posOf(arr, s[1]) === 0 || posOf(arr, s[1]) === 3;
  return false;
}
function sText(s){
  var t = s[0];
  if (t === 'before') return s[1] + '排在' + s[2] + '之前';
  if (t === 'adj') return s[1] + '与' + s[2] + '相邻';
  if (t === 'pos') return s[1] + '排在第' + (s[2] + 1) + '位';
  if (t === 'end') return s[1] + '排在两端之一';
  return '';
}
var N4 = ['甲', '乙', '丙', '丁'];
var SCENE = [
  ['排队打饭', [['before', '甲', '乙'], ['adj', '丙', '丁'], ['notfirst', '丁']]],
  ['按身高从低到高站成一排', [['before', '丙', '甲'], ['notlast', '乙'], ['gap', '甲', '丁', 1]]],
  ['上车次序', [['before', '乙', '丁'], ['adj', '甲', '丙'], ['notpos', '甲', 0]]],
  ['赛跑的名次（1 为最快）', [['before', '丁', '丙'], ['pos', '甲', 3], ['notpos', '乙', 0]]],
  ['值日顺序', [['before', '甲', '丁'], ['adj', '乙', '丙'], ['notfirst', '乙']]],
  ['四个座位从左到右', [['pos', '丙', 1], ['before', '甲', '乙'], ['notlast', '丁']]],
  ['住在四层楼里（1 层最低）', [['before', '乙', '丙'], ['gap', '甲', '丁', 1], ['notfirst', '甲']]],
  ['发言的先后顺序', [['before', '丁', '甲'], ['adj', '乙', '甲'], ['notlast', '乙']]],
  ['上场顺序', [['notfirst', '甲'], ['notfirst', '乙'], ['adj', '丙', '丁']]],
  ['取号的先后', [['before', '丙', '乙'], ['notpos', '丁', 3], ['adj', '甲', '乙']]],
  ['按成绩排名（1 为最好）', [['pos', '乙', 1], ['before', '丁', '甲'], ['notlast', '丙']]],
  ['岗位轮值顺序', [['before', '甲', '丙'], ['before', '丙', '丁'], ['notfirst', '乙']]],
  ['面试次序', [['adj', '丁', '乙'], ['notpos', '甲', 0], ['notpos', '丙', 3]]],
  ['车辆进入车库的先后', [['before', '乙', '甲'], ['adj', '丙', '甲'], ['notlast', '丁']]],
  ['搬家批次（1 为先）', [['notfirst', '丙'], ['notlast', '丙'], ['before', '甲', '丁']]],
  ['登台顺序', [['before', '丁', '乙'], ['pos', '丙', 0], ['notpos', '甲', 3]]]
];
var ALLST = [];
N4.forEach(function (x) {
  ALLST.push(['end', x]);
  [0, 1, 2, 3].forEach(function (k) { ALLST.push(['pos', x, k]); });
  N4.forEach(function (y) { if (x !== y) ALLST.push(['before', x, y]); });
});
N4.forEach(function (x, i) {
  N4.forEach(function (y, j) { if (j > i) ALLST.push(['adj', x, y]); });
});
var EXTRA = [];
N4.forEach(function (x) {
  [0, 1, 2, 3].forEach(function (k) { EXTRA.push(['pos', x, k]); });
  N4.forEach(function (y) { if (x !== y) EXTRA.push(['before', x, y]); });
});
var SCENE_OUT = [];
SCENE.forEach(function (sc, scIdx) {
  var scene = sc[0], base = sc[1];
  var cons = base.slice();
  var sols = perms(N4).filter(function (p) { return cons.every(function (c) { return ok(p, c); }); });
  function pick(){
    var prem = cons.map(cText);
    var fixed = {};
    cons.forEach(function (c) { if (c[0] === 'pos' && (c[2] === 0 || c[2] === 3)) fixed[c[1]] = true; });
    var univ = ALLST.filter(function (s) {
      var txt = sText(s);
      if (prem.indexOf(txt) >= 0) return false;
      if (s[0] === 'end' && fixed[s[1]]) return false;
      if (s[0] === 'before' && fixed[s[1]]) return false;
      return sols.every(function (p) { return sHold(p, s); });
    });
    var nonUniv = ALLST.filter(function (s) {
      var txt = sText(s);
      if (prem.indexOf(txt) >= 0) return false;
      return sols.some(function (p) { return !sHold(p, s); });
    });
    return { u: univ, n: nonUniv };
  }
  var r = pick();
  if (!r.u.length || r.n.length < 4 || sols.length < 3) {
    EXTRA.some(function (e) {
      if (cons.map(cText).indexOf(cText(e)) >= 0) return false;
      var trial = cons.concat([e]);
      var ts = perms(N4).filter(function (p) { return trial.every(function (c) { return ok(p, c); }); });
      if (ts.length < 3 || ts.length > 8) return false;
      var bakC = cons, bakS = sols;
      cons = trial; sols = ts;
      var rr = pick();
      if (rr.u.length && rr.n.length >= 4) { r = rr; return true; }
      cons = bakC; sols = bakS;
      return false;
    });
  }
  if (!r.u.length || r.n.length < 4) { console.log('仍无解', scene); return; }
  var RANK = { pos: 0, before: 1, adj: 2, end: 3 };
  var sortedU = r.u.slice().sort(function (a, b) { return (RANK[a[0]] || 9) - (RANK[b[0]] || 9); });
  var ans = sortedU[scIdx % sortedU.length];
  var picks = r.n.filter(function (s) { return sText(s) !== sText(ans); }).slice(0, 4);
  var condText = cons.map(function (c, i) { return '①②③④⑤'[i] + cText(c); }).join('；');
  SCENE_OUT.push({ scene: scene, cond: condText, ans: ans, picks: picks, n: sols.length });
});
SCENE_OUT.forEach(function (o) {
  Q('分析推理',
    N4.join('、') + '四人' + o.scene + '。已知：' + o.cond + '。\n\n根据以上条件，下列哪项一定为真？',
    sText(o.ans), sText(o.picks[0]), sText(o.picks[1]), sText(o.picks[2]), sText(o.picks[3]),
    ['把条件逐条代入，符合条件的排列共有 ' + o.n + ' 种。',
     '在这 ' + o.n + ' 种排列中，"' + sText(o.ans) + '"每一种都成立，因此它一定为真。'],
    '分析推理的通用做法：先按条件排出所有可能，再看哪个判断在所有可能里都成立。',
    ['此项在部分符合条件的排列中不成立，不是"一定为真"。',
     '此项只在一部分排列中成立，不能确定为真。',
     '此项可以被符合条件的排列推翻。',
     '此项同样只在个别排列中成立。']);
});

/* ===================== 18. 集合计数（16 题，程序计算） ===================== */
var SET = [
  ['甲项活动', '乙项活动', 120, 90, 40],
  ['春季培训', '秋季培训', 160, 115, 50],
  ['线上课程', '线下课程', 240, 150, 60],
  ['数学兴趣班', '英语兴趣班', 180, 145, 70],
  ['主论坛', '分论坛', 200, 130, 80],
  ['上午场', '下午场', 210, 170, 90],
  ['集体项目', '个人项目', 300, 220, 120],
  ['岗前培训', '在岗培训', 150, 100, 45],
  ['初赛', '复赛', 260, 180, 95],
  ['第一场讲座', '第二场讲座', 400, 360, 340],
  ['志愿服务', '社区调研', 130, 70, 30],
  ['理论课', '实操课', 190, 140, 65],
  ['半程项目', '全程项目', 220, 80, 30],
  ['技术分会', '市场分会', 280, 160, 85],
  ['校内选拔', '市级选拔', 340, 120, 110],
  ['公开课', '工作坊', 170, 120, 55]
];
SET.forEach(function (s) {
  var A = s[0], B = s[1], a = s[2], b = s[3], both = s[4];
  var uni = a + b - both, onlyA = a - both, onlyB = b - both;
  Q('集合计数',
    '某单位共有 ' + uni + ' 人，其中参加' + A + '的有 ' + a + ' 人，参加' + B + '的有 ' + b + ' 人，两项都参加的有 ' + both + ' 人。\n\n只参加' + A + '的有多少人？',
    String(onlyA),
    String(onlyB),
    String(both),
    String(uni),
    String(a),
    ['两项合计 ' + a + ' + ' + b + ' = ' + (a + b) + '，其中两项都参加的 ' + both + ' 人被重复计算了一次。',
     '只参加' + A + '的 = ' + a + ' − ' + both + ' = ' + onlyA + ' 人；只参加' + B + '的 = ' + b + ' − ' + both + ' = ' + onlyB + ' 人。'],
    '容斥公式：总数 = 甲 + 乙 − 交集；只算一项 = 该项人数 − 交集。',
    ['这是只参加' + B + '的人数 ' + b + ' − ' + both + ' = ' + onlyB + '。',
     '这是两项都参加的人数，不是只参加一项的。',
     '这是两项合并去重后的总人数 ' + uni + '。',
     '这是参加' + A + '的总人数，里面还包含重复计算的 ' + both + ' 人。']);
});

/* ===================== 19. 比例推理（16 题，程序计算） ===================== */
var RATIO = [
  [1000, 800, 40, 50],
  [1200, 900, 25, 40],
  [500, 600, 60, 45],
  [800, 1000, 35, 28],
  [2000, 1500, 45, 66],
  [400, 500, 50, 32],
  [1500, 1200, 30, 40],
  [600, 750, 20, 24],
  [2500, 2000, 60, 72],
  [900, 1200, 40, 33],
  [300, 400, 25, 15],
  [1800, 1350, 55, 60],
  [700, 800, 30, 30],
  [2400, 1800, 20, 25],
  [320, 400, 45, 40],
  [1600, 2000, 35, 30]
];
RATIO.forEach(function (r) {
  var t0 = r[0], t1 = r[1], p0 = r[2], p1 = r[3];
  var c0 = t0 * p0 / 100, c1 = t1 * p1 / 100;
  var d = c1 - c0;
  var truth = d === 0 ? '不变' : (d > 0 ? '增加' : '减少');
  var ansText = truth === '不变'
    ? '女性员工人数没有变化，只是占比变了'
    : '女性员工人数' + truth + '了 ' + Math.abs(d) + ' 人';
  var d1 = p1 > p0
    ? '占比上升，女性员工人数一定随之增加'
    : '占比下降，女性员工人数一定随之减少';
  var d2 = t1 > t0
    ? '员工总数增加，女性员工人数一定按相同比例增加'
    : '员工总数减少，女性员工人数一定按相同比例减少';
  Q('比例推理',
    '某公司员工总数从 ' + t0 + ' 人变为 ' + t1 + ' 人，同期女性员工占比从 ' + p0 + '% 变为 ' + p1 + '%。\n\n根据以上数据，下列哪项一定为真？',
    ansText,
    d1,
    d2,
    '男性员工人数也按相同幅度变化',
    '女性员工人数的变化无法由给出的数据确定',
    ['占比是派生指标，人数要自己算：女性人数 = 员工总数 × 占比。',
     '期初 ' + t0 + ' × ' + p0 + '% = ' + c0 + ' 人，期末 ' + t1 + ' × ' + p1 + '% = ' + c1 + ' 人，变化 ' + (d > 0 ? '+' : '') + d + ' 人。'],
    '占比上升不等于人数上升，分母变化时必须把人数算出来再比。',
    ['占比只是一个比值，分母同时变化时人数可能反而减少或没变。',
     '总数与女性人数之间没有"同比例"的关系，占比并非固定。',
     '数据只涉及女性占比，男性人数需另行计算，不能直接套用变化幅度。',
     '人数可以用总数乘占比算出来，并非无法确定。']);
});

/* ===================== 20. 推论题（16 题，直言推理变式） ===================== */
var INF = [
  ['参加本次培训的学员', '通过结业考核的人', '来自分公司的人'],
  ['该批送检的样品', '符合国家标准的产品', '用进口原料制成的产品'],
  ['报名志愿者的人员', '完成岗前培训的人', '在校大学生'],
  ['本季度新上的项目', '通过预算评审的项目', '跨部门协作的项目']
];
INF.forEach(function (row) {
  var A = row[0], B = row[1], C = row[2];

  Q('推论题', '已知：所有' + A + '都是' + B + '；有些' + A + '是' + C + '。\n\n由此可以推出：',
    '有些' + C + '是' + B,
    '所有' + C + '都是' + B,
    '没有' + C + '是' + B,
    '所有' + B + '都是' + A,
    '有些' + B + '不是' + C,
    ['两个前提要合起来看：既属于' + A + '、又属于' + C + '的那一部分，同时也属于' + B + '。',
     '所以能确定的是：有些' + C + '是' + B + '。'],
    '特称命题只推特称：从"有些"出发，结论也只能是"有些"。',
    ['前提只保证"有些' + A + '是' + C + '"，推不出所有' + C + '都属于' + B + '。',
     '此项与推出的结论正好相反。',
     '这是把全称命题倒过来用：' + A + '都在' + B + '里，不等于' + B + '都在' + A + '里。',
     '前提没有交代' + B + '中不属于' + A + '的那一部分，此项无据。']);

  Q('推论题', '已知：所有' + A + '都是' + B + '；没有' + B + '是' + C + '。\n\n由此可以推出：',
    '没有' + A + '是' + C,
    '有些' + A + '是' + C,
    '所有' + C + '都是' + A,
    '有些' + B + '是' + A,
    '有些' + A + '不是' + B,
    ['第一层：' + A + '全部落在' + B + '的范围之内。第二层：' + B + '与' + C + '完全没有交集。',
     '两层一叠，' + A + '与' + C + '也就没有交集，即没有' + A + '是' + C + '。'],
    '全称否定可以传递：小项在大项里、大项与第三项不相交，则小项与第三项不相交。',
    ['此项与两个前提都冲突：' + A + '在' + B + '里，' + B + '又不与' + C + '相交。',
     '方向反了：' + C + '里有没有' + A + '，前提并没有交代。',
     '全称命题不能简单换位，' + B + '里可能有大量不属于' + A + '的成员。',
     '前提已断定' + A + '全在' + B + '里，不可能有些' + A + '不在' + B + '里。']);

  Q('推论题', '已知：有些' + A + '是' + B + '；所有' + B + '都是' + C + '。\n\n由此可以推出：',
    '有些' + A + '是' + C,
    '所有' + A + '都是' + C,
    '有些' + C + '不是' + B,
    '所有' + C + '都是' + A,
    '没有' + A + '是' + C,
    ['那部分既属于' + A + '、又属于' + B + '的成员，同时也落在' + C + '里。',
     '所以至少可以确定：有些' + A + '是' + C + '。'],
    '特称前提推不出全称结论，这是直言推理必须守住的边界。',
    ['前提只涉及"有些"，推不出所有' + A + '都在' + C + '里。',
     B + '全在' + C + '里，不能由此断定有些' + C + '不在' + B + '里。',
     '包含关系不能倒过来用。',
     '此项与推出的结论直接矛盾。']);

  Q('推论题', '已知：所有' + A + '都是' + B + '；有些' + C + '不是' + B + '。\n\n由此可以推出：',
    '有些' + C + '不是' + A,
    '所有' + C + '都不是' + A,
    '有些' + A + '是' + C,
    '所有' + B + '都是' + A,
    '没有' + C + '是' + A,
    ['那些不在' + B + '里的' + C + '，也不可能是' + A + '，因为' + A + '全部在' + B + '里。',
     '所以可以推出：有些' + C + '不是' + A + '。'],
    '否定后件的直言版本：不在大项里的东西，不可能落在小项里。',
    ['只能推出"有些"，扩成"所有"就过头了。',
     '此项说的是有些' + A + '是' + C + '，前提既推不出也否不掉，属于可能为真的干扰项。',
     '全称命题不能简单换位。',
     '只能确定"有些' + C + '不是' + A + '"，说成"没有' + C + '是' + A + '"过强。']);
});

module.exports = L;
