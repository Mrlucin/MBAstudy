/* 数学题库 1/4：盈亏问题、百分比变化、利润折扣、比例分配、行程问题
   每个板块 4 种题型结构 × 4 道 = 16 道 */
var C = require('./_mcommon');
var START = C.OUT.length;
var mk = C.mk, fmt = C.fmt, assert = C.assert, pick4 = C.pick4;

function count(tag){
  return C.OUT.filter(function (q) { return q.tag === tag; }).length;
}
function gcd2(a,b){ return b ? gcd2(b, a % b) : a; }
function expect(tag, n){
  var arr = C.OUT.filter(function (q) { return q.tag === tag; });
  if (arr.length !== n){
    var g = {};
    arr.forEach(function (q) { var k = q.q.slice(0, 10); g[k] = (g[k] || 0) + 1; });
    throw new Error(tag + ' 题数 ' + arr.length + '/' + n + '，开头分布 ' + JSON.stringify(g));
  }
}

/* ===================== 1. 盈亏问题 ===================== */
(function () {
  var TAG = '盈亏问题';

  /* A. 两种分组，一问多出、一问最后一组不足，求组数 */
  (function () {
    var sets = [[5, 7], [6, 8], [7, 10], [8, 11], [5, 8], [9, 12]];
    /* 先收集全部可行组合，再挑组数各不相同的四组，避免四道题答案都是同一个数 */
    var cands = [];
    sets.forEach(function (s) {
      var a = s[0], b = s[1];
      for (var x = 3; x <= 14; x++) {
        for (var r2 = 1; r2 < b; r2++) {
          var r1 = (b - a) * x - (b - r2);
          if (r1 >= 1 && r1 < a) cands.push({ a: a, b: b, x: x, r1: r1, r2: r2 });
        }
      }
    });
    /* 先收集全部可行组合，按"组数不重复、分法不重复"挑四道，避免四题答案与问法雷同 */
    var rows = [], usedX = {}, usedP = {};
    function take(strict) {
      cands.forEach(function (c) {
        if (rows.length >= 4 || usedX[c.x]) return;
        var key = c.a + ':' + c.b;
        if (strict && usedP[key]) return;
        usedX[c.x] = 1;
        usedP[key] = 1;
        rows.push(c);
      });
    }
    take(true); take(false);
    assert(rows.length === 4, '候选不足 ' + rows.length);
    var ctxs = ['某班同学分组活动', '学校组织学生乘车', '幼儿园给小朋友分苹果', '社区给志愿者分发物资'];
    rows.slice(0, 4).forEach(function (p, i) {
      var N = p.a * p.x + p.r1;
      assert(N === p.b * (p.x - 1) + p.r2, '盈亏A验算失败');
      var q = ctxs[i] + '，若每组 ' + p.a + ' 人，则多出 ' + p.r1 + ' 人；若每组 ' + p.b +
              ' 人，则最后一组只有 ' + p.r2 + ' 人。问共有多少组？';
      var w = pick4(p.x + ' 组', [p.x - 1, p.x + 1, p.x + 2, p.x - 2, p.x + 3].map(function (v) {
        return { v: v + ' 组', why: '按 ' + v + ' 组算，第一种分法共 ' + (p.a * v + p.r1) + ' 人，第二种分法共 ' +
          (p.b * (v - 1) + p.r2) + ' 人，两个总数对不上。' };
      }));
      mk(TAG, q, p.x + ' 组', w.wrongs,
        ['设共有 x 组，两种分法的总人数相同，这是列等式的支点。',
         '每组 ' + p.a + ' 人多 ' + p.r1 + ' 人：总人数 = ' + p.a + 'x + ' + p.r1 + '。',
         '每组 ' + p.b + ' 人、最后一组 ' + p.r2 + ' 人：满员的有 (x−1) 组，总人数 = ' + p.b +
           '(x−1) + ' + p.r2 + ' = ' + p.b + 'x − ' + (p.b - p.r2) + '。',
         '两式相等：' + p.a + 'x + ' + p.r1 + ' = ' + p.b + 'x − ' + (p.b - p.r2) + '，移项得 ' +
           (p.b - p.a) + 'x = ' + (p.r1 + p.b - p.r2) + '，x = ' + p.x + '。',
         '验算：第一种分法 ' + p.a + '×' + p.x + ' = ' + (p.a * p.x) + '，' + (p.a * p.x) + ' + ' + p.r1 +
           ' = ' + N + ' 人；第二种分法 ' + p.b + '×' + (p.x - 1) + ' = ' + (p.b * (p.x - 1)) + '，' +
           (p.b * (p.x - 1)) + ' + ' + p.r2 + ' = ' + N + ' 人，两数相等 ✓。'],
        '两种分法总数不变：把"最后一组不足"写成"满组数×满员＋最后一组人数"，再与另一种分法联立。', w.whys);
    });
  })();

  /* B. 分物品，一种剩余、一种差几个，求人数 */
  (function () {
    var rows = [];
    [3, 4, 5, 6, 7].forEach(function (a) {
      [1, 2, 3].forEach(function (k) {
        [4, 5, 6].forEach(function (x) {
          [1, 2, 3].forEach(function (r1) {
            var d = k * x - r1;
            if (r1 < a && d > 0 && d < a + k && rows.length < 4) {
              rows.push({ a: a, b: a + k, x: x, r1: r1, d: d });
            }
          });
        });
      });
    });
    assert(rows.length === 4, "盈亏B候选不足 " + rows.length);
    var who = ['第一小组', '第二小组', '第三小组', '第四小组'];
    rows.slice(0, 4).forEach(function (p, i) {
      var N = p.a * p.x + p.r1;
      assert(N === p.b * p.x - p.d, '盈亏B验算失败');
      var q = '把一批练习本分给' + who[i] + '的同学。若每人分 ' + p.a + ' 本，则剩余 ' + p.r1 +
              ' 本；若每人分 ' + p.b + ' 本，则还差 ' + p.d + ' 本。问该组共有多少人？';
      var w = pick4(p.x + ' 人', [p.x + 1, p.x - 1, p.x + 2, p.x - 3, p.x + 4].map(function (v) {
        return { v: v + ' 人', why: '按 ' + v + ' 人算，第一种分法需 ' + (p.a * v + p.r1) + ' 本，第二种分法需 ' +
          (p.b * v - p.d) + ' 本，同一批本子不该有两个数。' };
      }));
      mk(TAG, q, p.x + ' 人', w.wrongs,
        ['设人数为 x，练习本总数不变。',
         '每人 ' + p.a + ' 本、剩 ' + p.r1 + ' 本：总数 = ' + p.a + 'x + ' + p.r1 + '。',
         '每人 ' + p.b + ' 本、差 ' + p.d + ' 本：总数 = ' + p.b + 'x − ' + p.d + '。',
         '两式相等：' + p.a + 'x + ' + p.r1 + ' = ' + p.b + 'x − ' + p.d + '，即 ' + (p.b - p.a) + 'x = ' +
           (p.r1 + p.d) + '，x = ' + p.x + '。',
         '验算：' + p.a + '×' + p.x + ' = ' + (p.a * p.x) + '，加上剩余的 ' + p.r1 + ' 本共 ' + N + ' 本；' +
           p.b + '×' + p.x + ' = ' + (p.b * p.x) + '，减去差的 ' + p.d + ' 本也是 ' + N + ' 本 ✓。'],
        '"多"与"少"是两个方向：剩余要加，不足要减，两者都等于物品总数。', w.whys);
    });
  })();

  /* C. 租船/租车，一种有人没座、一种最后一辆不满，求车辆数 */
  (function () {
    var sets = [[6, 9], [4, 6], [5, 7], [8, 10], [6, 10]];
    var cands = [];
    sets.forEach(function (s) {
      var a = s[0], b = s[1];
      for (var x = 4; x <= 16; x++) {
        for (var r2 = 1; r2 < b; r2++) {
          var r1 = (b - a) * x - (b - r2);
          if (r1 > 0 && r1 < a) cands.push({ a: a, b: b, x: x, r1: r1, r2: r2 });
        }
      }
    });
    /* 先收集全部可行组合，按"组数不重复、分法不重复"挑四道，避免四题答案与问法雷同 */
    var rows = [], usedX = {}, usedP = {};
    function take(strict) {
      cands.forEach(function (c) {
        if (rows.length >= 4 || usedX[c.x]) return;
        var key = c.a + ':' + c.b;
        if (strict && usedP[key]) return;
        usedX[c.x] = 1;
        usedP[key] = 1;
        rows.push(c);
      });
    }
    take(true); take(false);
    assert(rows.length === 4, '候选不足 ' + rows.length);
    rows.slice(0, 4).forEach(function (p, i) {
      var N = p.a * p.x + p.r1;
      assert(N === p.b * (p.x - 1) + p.r2, '盈亏C验算失败');
      var unit = i < 2 ? '条' : '辆';
      var verb = i < 2 ? '划船' : '租车郊游';
      var q = '一批同学去' + verb + '。若每' + unit + '坐 ' + p.a + ' 人，则有 ' + p.r1 + ' 人没有座位；若每' +
              unit + '坐 ' + p.b + ' 人，则最后一' + unit + '只坐 ' + p.r2 + ' 人。问共有多少' + unit + '？';
      var w = pick4(p.x + ' ' + unit, [p.x + 1, p.x - 1, p.x + 2, p.x - 2, p.x + 3].map(function (v) {
        return { v: v + ' ' + unit, why: '按 ' + v + ' ' + unit + '算，第一种坐法共 ' + (p.a * v + p.r1) +
          ' 人，第二种坐法共 ' + (p.b * (v - 1) + p.r2) + ' 人，人数不一致。' };
      }));
      mk(TAG, q, p.x + ' ' + unit, w.wrongs,
        ['设共有 x ' + unit + '，总人数不变。',
         '每' + unit + '坐 ' + p.a + ' 人、有 ' + p.r1 + ' 人没座：人数 = ' + p.a + 'x + ' + p.r1 + '。',
         '每' + unit + '坐 ' + p.b + ' 人、最后一' + unit + '坐 ' + p.r2 + ' 人：满员的是 (x−1) ' + unit +
           '，人数 = ' + p.b + '(x−1) + ' + p.r2 + ' = ' + p.b + 'x − ' + (p.b - p.r2) + '。',
         '两式相等：' + (p.b - p.a) + 'x = ' + (p.r1 + p.b - p.r2) + '，x = ' + p.x + '。',
         '验算：' + p.a + '×' + p.x + ' = ' + (p.a * p.x) + '，加没座的 ' + p.r1 + ' 人共 ' + N + ' 人；' +
           p.b + '×' + (p.x - 1) + ' = ' + (p.b * (p.x - 1)) + '，加最后一' + unit + '上的 ' + p.r2 +
           ' 人也是 ' + N + ' 人 ✓。'],
        '交通工具的"没座"和"最后一辆不满"都指向同一个总人数。', w.whys);
    });
  })();

  /* D. 两种分法都有剩余，求人数 */
  (function () {
    var cands = [], rows = [], usedX = {}, usedP = {};
    [3, 4, 5, 6, 7].forEach(function (x) {
      [8, 9, 10, 11, 12, 13, 14, 15, 16].forEach(function (a) {
        [2, 3, 4].forEach(function (k) {
          [1, 2, 3].forEach(function (r2) {
            var r1 = k * x + r2;
            if (r1 > r2 && r1 < a) cands.push({ a: a, b: a + k, x: x, r1: r1, r2: r2 });
          });
        });
      });
    });
    function take(strict) {
      cands.forEach(function (c) {
        if (rows.length >= 4 || usedX[c.x]) return;
        var key = c.a + ':' + c.b;
        if (strict && usedP[key]) return;
        usedX[c.x] = 1; usedP[key] = 1; rows.push(c);
      });
    }
    take(true); take(false);
    assert(rows.length === 4, '盈亏D候选不足 ' + rows.length);
    rows.forEach(function (p) {
      var N = p.a * p.x + p.r1;
      assert(N === p.b * p.x + p.r2, '盈亏D验算失败');
      var q = '把一箱橘子分给同学。若每人分 ' + p.a + ' 个，则剩余 ' + p.r1 + ' 个；若每人分 ' + p.b +
              ' 个，则剩余 ' + p.r2 + ' 个。问共有多少人？';
      var w = pick4(p.x + ' 人', [p.x + 1, p.x - 1, p.x + 2, p.x - 2, p.x + 3].map(function (v) {
        return { v: v + ' 人', why: '按 ' + v + ' 人算，第一种分法共 ' + (p.a * v + p.r1) + ' 个，第二种分法共 ' +
          (p.b * v + p.r2) + ' 个，橘子总数应当只有一个。' };
      }));
      mk(TAG, q, p.x + ' 人', w.wrongs,
        ['设人数为 x，橘子总数不变。',
         '每人 ' + p.a + ' 个、剩 ' + p.r1 + ' 个：总数 = ' + p.a + 'x + ' + p.r1 + '。',
         '每人 ' + p.b + ' 个、剩 ' + p.r2 + ' 个：总数 = ' + p.b + 'x + ' + p.r2 + '。',
         '两式相等：' + p.a + 'x + ' + p.r1 + ' = ' + p.b + 'x + ' + p.r2 + '，移项得 ' + (p.b - p.a) +
           'x = ' + (p.r1 - p.r2) + '，x = ' + p.x + '。',
         '验算：' + p.a + '×' + p.x + ' = ' + (p.a * p.x) + '，' + (p.a * p.x) + ' + ' + p.r1 + ' = ' + N +
           ' 个；' + p.b + '×' + p.x + ' = ' + (p.b * p.x) + '，' + (p.b * p.x) + ' + ' + p.r2 + ' = ' + N + ' 个 ✓。'],
        '两种分法都剩余时，把两个总数表达式相减，剩余之差就是每人多分出去的总量。', w.whys);
    });
  })();

  expect(TAG, 16);
})();

/* ===================== 2. 百分比变化 ===================== */
(function () {
  var TAG = '百分比变化';
  var goods = ['某商品', '某款手机', '某品牌家电', '某楼盘均价', '某型号汽车', '某款手表'];

  /* A. 连续两次调价，问现价是原价的百分之几 */
  var seqs = [
    [10, 20], [20, -20], [-20, 15], [-30, 10], [15, -10], [-25, 40],
    [10, 10], [-10, 20], [30, -15], [-40, 50], [20, 5], [-15, 25]
  ];
  seqs.forEach(function (s, i) {
    var a = s[0], b = s[1];
    var pct = Math.round((1 + a / 100) * (1 + b / 100) * 10000) / 100;
    var q = goods[i % goods.length] + '先' + (a > 0 ? '涨价 ' : '降价 ') + Math.abs(a) + '%、再' +
            (b > 0 ? '涨价 ' : '降价 ') + Math.abs(b) + '%。现价是原价的百分之几？';
    var w = pick4(pct + '%', [
      { v: (100 + a + b) + '%', why: '把两次调价的百分点直接相加了，百分比不能这样叠加。' },
      { v: Math.round(100 * (1 + a / 100)) + '%', why: '只算了第一次调价，漏掉第二次。' },
      { v: Math.round(100 * (1 + b / 100)) + '%', why: '只按第二次的幅度算，没有乘上第一次调价后的基数。' },
      { v: (pct + 2) + '%', why: '在正确结果上加了 2 个百分点，代回连乘算不出这个数。' },
      { v: (pct - 2) + '%', why: '在正确结果上减了 2 个百分点，代回连乘算不出这个数。' },
      { v: (pct + 5) + '%', why: '在正确结果上加了 5 个百分点，没有依据。' }
    ]);
    mk(TAG, q, pct + '%', w.wrongs,
      ['把原价设为 100 元，两次调价都在上一次的价格上做乘法。',
       '第一次：100 × (1 ' + (a > 0 ? '+' : '−') + ' ' + Math.abs(a) / 100 + ') = ' +
         fmt(100 * (1 + a / 100)) + ' 元。',
       '第二次：' + fmt(100 * (1 + a / 100)) + ' × (1 ' + (b > 0 ? '+' : '−') + ' ' + Math.abs(b) / 100 +
         ') = ' + fmt(100 * (1 + a / 100) * (1 + b / 100)) + ' 元。',
       '现价 ' + fmt(100 * (1 + a / 100) * (1 + b / 100)) + ' 元，是原价 100 元的 ' + pct + '%。',
       '两次调价的幅度不能直接相加：第二次的基数已经变了。'],
      '连续调价用连乘：现价 = 原价 × (1 ± a%) × (1 ± b%)，不能把两个百分数相加。', w.whys);
  });

  /* B. 涨价后要恢复原价，需降价百分之几 */
  (function () {
    [[25, 20], [100, 50], [150, 60], [300, 75]].forEach(function (p) {
      var a = p[0], back = p[1];
      assert(Math.abs(100 * a / (100 + a) - back) < 1e-9, '百分比B反算失败');
      var q = '某商品先涨价 ' + a + '%，若要回到原价，应在现价基础上降价百分之几？';
      var w = pick4(back + '%', [
        { v: a + '%', why: '涨多少就降多少是错的：降价的基数已经是涨价后的价格。' },
        { v: (a / 2) + '%', why: '把涨价幅度除以 2 了，恢复原价要用 1 − 1/(1+a%) 反算。' },
        { v: (back / 2) + '%', why: '在正确答案上折半，缺乏依据。' },
        { v: (back + 5) + '%', why: '在正确答案上加了 5 个百分点，代回现价算不出原价。' },
        { v: (back - 5) + '%', why: '在正确答案上减了 5 个百分点，代回现价高于原价。' }
      ]);
      mk(TAG, q, back + '%', w.wrongs,
        ['设原价为 100 元。',
         '涨价 ' + a + '% 后：100 × (1 + ' + a / 100 + ') = ' + fmt(100 * (1 + a / 100)) + ' 元。',
         '要回到 100 元，需降 ' + fmt(100 * (1 + a / 100) - 100) + ' 元，降幅 = ' +
           fmt(100 * (1 + a / 100) - 100) + ' ÷ ' + fmt(100 * (1 + a / 100)) + ' = ' + (back / 100) + '。',
         '即需降价 ' + back + '%。'],
        '恢复原价的降幅是 1 − 1/(1+a%)，与涨价幅度不相等，因为基数变了。', w.whys);
    });
  })();

  expect(TAG, 16);
})();

/* ===================== 3. 利润折扣 ===================== */
(function () {
  var TAG = '利润折扣';

  /* A. 进价 + 标价利润率 + 折扣 → 实际利润率 */
  (function () {
    [[100, 50, 8], [200, 40, 9], [300, 60, 7], [400, 40, 8]].forEach(function (p) {
      var cost = p[0], mark = p[1], disc = p[2];
      var list = cost * (1 + mark / 100);
      var sale = list * disc / 10;
      var rate = (sale - cost) / cost * 100;
      assert(Number.isInteger(sale) && Number.isInteger(rate), '利润A数据非整数');
      var q = '某商品进价 ' + cost + ' 元，按 ' + mark + '% 的利润率标价，后按标价的 ' + disc +
              ' 折出售。实际利润率是多少？';
      var w = pick4(rate + '%', [
        { v: (mark * disc / 10) + '%', why: '把"利润率×折扣"直接相乘了，折扣打的是标价，不是利润。' },
        { v: mark + '%', why: '这是标价时的利润率，打完折利润已经变薄。' },
        { v: (mark - (10 - disc) * 5) + '%', why: '把折扣的百分点直接当利润率扣减，算法不对。' },
        { v: (rate + 5) + '%', why: '在正确结果上加了 5 个百分点，代回售价算不出这个利润。' },
        { v: (rate - 5) + '%', why: '在正确结果上减了 5 个百分点，代回售价算不出这个利润。' }
      ]);
      mk(TAG, q, rate + '%', w.wrongs,
        ['标价 = 进价 × (1 + 利润率) = ' + cost + ' × ' + fmt(1 + mark / 100) + ' = ' + fmt(list) + ' 元。',
         '售价 = 标价 × 折扣 = ' + fmt(list) + ' × ' + (disc / 10) + ' = ' + fmt(sale) + ' 元。',
         '利润 = ' + fmt(sale) + ' − ' + cost + ' = ' + fmt(sale - cost) + ' 元。',
         '实际利润率 = ' + fmt(sale - cost) + ' ÷ ' + cost + ' = ' + fmt(rate / 100) + '，即 ' + rate + '%。'],
        '利润率 = 利润 ÷ 进价；折扣打在标价上，所以要先把标价算出来再乘折扣。', w.whys);
    });
  })();

  /* B. 已知进价与售价，求利润率 */
  (function () {
    [[80, 100], [120, 150], [250, 300], [400, 460]].forEach(function (p) {
      var cost = p[0], sale = p[1];
      var rate = (sale - cost) / cost * 100;
      assert(Number.isInteger(rate), '利润B利润率非整数');
      var q = '某商品进价 ' + cost + ' 元，售价 ' + sale + ' 元。它的利润率是多少？';
      var w = pick4(rate + '%', [
        { v: fmt((sale - cost) / sale * 100) + '%', why: '分母用了售价，利润率的分母是进价。' },
        { v: fmt(sale / cost * 100) + '%', why: '这是"售价是进价的百分之几"，包含成本本身，不是利润率。' },
        { v: (rate + 3) + '%', why: '在正确结果上加了 3 个百分点，代入数据算不出这个数。' },
        { v: (rate - 4) + '%', why: '在正确结果上减了 4 个百分点，代入数据算不出这个数。' },
        { v: (rate * 2) + '%', why: '把利润率放大了一倍，没有依据。' }
      ]);
      mk(TAG, q, rate + '%', w.wrongs,
        ['利润 = 售价 − 进价 = ' + sale + ' − ' + cost + ' = ' + (sale - cost) + ' 元。',
         '利润率 = 利润 ÷ 进价 = ' + (sale - cost) + ' ÷ ' + cost + ' = ' + fmt(rate / 100) + '。',
         '换成百分数是 ' + rate + '%。'],
        '利润率的固定分母是进价，不是售价。', w.whys);
    });
  })();

  /* C. 已知标价、折扣、利润率，求进价 */
  (function () {
    [[360, 9, 20], [480, 8, 20], [700, 7, 40], [540, 6, 20]].forEach(function (p) {
      var list = p[0], disc = p[1], rate = p[2];
      var sale = list * disc / 10;
      var cost = sale / (1 + rate / 100);
      assert(Number.isInteger(cost), '利润C进价非整数');
      var q = '某商品标价 ' + list + ' 元，按标价 ' + disc + ' 折出售，此时利润率恰好是 ' + rate +
              '%。这件商品的进价是多少元？';
      var w = pick4(cost + ' 元', [
        { v: fmt(list * (1 - disc / 10)) + ' 元', why: '这是打掉的折扣金额，不是进价。' },
        { v: sale + ' 元', why: '这是售价，售价里还含着利润。' },
        { v: fmt(sale * (1 - rate / 100)) + ' 元', why: '用售价乘 (1−利润率) 是错的，利润率的分母是进价，应该用除法。' },
        { v: (cost + 40) + ' 元', why: '在正确进价上加了 40 元，代回去利润率就不是 ' + rate + '%。' },
        { v: (cost - 30) + ' 元', why: '在正确进价上减了 30 元，代回去利润率偏高。' }
      ]);
      mk(TAG, q, cost + ' 元', w.wrongs,
        ['售价 = 标价 × 折扣 = ' + list + ' × ' + (disc / 10) + ' = ' + fmt(sale) + ' 元。',
         '售价 = 进价 × (1 + 利润率)，所以进价 = 售价 ÷ (1 + ' + rate / 100 + ')。',
         '进价 = ' + fmt(sale) + ' ÷ ' + fmt(1 + rate / 100) + ' = ' + cost + ' 元。',
         '验算：' + cost + ' × ' + fmt(1 + rate / 100) + ' = ' + fmt(cost * (1 + rate / 100)) +
           ' 元，正是售价 ' + fmt(sale) + ' 元 ✓。'],
        '已知售价和利润率求进价用除法：进价 = 售价 ÷ (1 + 利润率)。', w.whys);
    });
  })();

  /* D. 要保证不低于某利润率，最低打几折 */
  (function () {
    [[200, 280, 20], [300, 450, 20], [500, 700, 12], [160, 240, 25]].forEach(function (p) {
      var cost = p[0], list = p[1], need = p[2];
      var sale = cost * (1 + need / 100);
      var raw = sale / list * 10;
      var ans = Math.ceil(raw * 10 - 1e-9) / 10;
      assert(ans > 1 && ans <= 10, '利润D折扣越界');
      var q = '某商品进价 ' + cost + ' 元，标价 ' + list + ' 元。商家要求利润率不低于 ' + need +
              '%，最低可以打几折？';
      var w = pick4(ans + ' 折', [
        { v: (ans - 0.5) + ' 折', why: '再低半折，售价就低于保本线，利润率达不到 ' + need + '%。' },
        { v: (ans + 0.5) + ' 折', why: '比最低折扣高半折，这不是"最低"，是更保守的定价。' },
        { v: (ans + 1) + ' 折', why: '比最低折扣高一折，商家能多赚，但题目问的是最低。' },
        { v: (ans - 1) + ' 折', why: '低了一折，售价明显低于保本线，利润率是负的。' },
        { v: (ans + 2) + ' 折', why: '高了两折，利润远超要求，不符合"最低"。' }
      ]);
      mk(TAG, q, ans + ' 折', w.wrongs,
        ['利润率不低于 ' + need + '%，售价至少要达到 ' + cost + ' × (1 + ' + need / 100 + ') = ' + fmt(sale) + ' 元。',
         '折扣 = 售价 ÷ 标价 × 10 = ' + fmt(sale) + ' ÷ ' + list + ' × 10 = ' + fmt(raw) + '。',
         '折扣可以报到 0.1 折，且必须保证利润，所以向上取整到 ' + ans + ' 折。',
         '验算：' + list + ' × ' + fmt(ans / 10) + ' = ' + fmt(list * ans / 10) + ' 元，利润率 = (' +
           fmt(list * ans / 10) + ' − ' + cost + ') ÷ ' + cost + ' = ' +
           fmt((list * ans / 10 - cost) / cost * 100) + '%。'],
        '保利润折价是"先算保本售价、再除以标价"，结果要向上取整到 0.1 折。', w.whys);
    });
  })();

  expect(TAG, 16);
})();

/* ===================== 4. 比例分配 ===================== */
(function () {
  var TAG = '比例分配';

  /* A. 按 a:b 分成两份，问较多的一份 */
  (function () {
    [[42, 4, 2], [96, 7, 5], [170, 9, 8], [135, 2, 3]].forEach(function (p, i) {
      var T = p[0], a = p[1], b = p[2];
      var unit = T / (a + b);
      assert(Number.isInteger(unit), '比例A不整除');
      var big = Math.max(a, b) * unit, small = Math.min(a, b) * unit;
      var nouns = ['奖金', '图书', '物资', '捐款'];
      var unitName = ['元', '本', '件', '元'][i];
      var q = '把 ' + T + ' ' + unitName + '的' + nouns[i] + '按 ' + a + '∶' + b +
              ' 分成两份，其中较多的一份是多少' + unitName + '？';
      var w = pick4(big + ' ' + unitName, [
        { v: small + ' ' + unitName, why: '这是较少的那一份，题目问的是较多的一份。' },
        { v: unit + ' ' + unitName, why: '这是一份（比例中的 1 份）的值，不是较多的一份。' },
        { v: T + ' ' + unitName, why: '这是全部分配金额，没有按比例拆分。' },
        { v: (big + unit) + ' ' + unitName, why: '在正确结果上多加了一份，比例就不对了。' },
        { v: (big - unit) + ' ' + unitName, why: '在正确结果上少算了一份。' }
      ]);
      mk(TAG, q, big + ' ' + unitName, w.wrongs,
        ['总份数 = ' + a + ' + ' + b + ' = ' + (a + b) + ' 份。',
         '每份 = ' + T + ' ÷ ' + (a + b) + ' = ' + unit + ' ' + unitName + '。',
         '较多的一份是 ' + Math.max(a, b) + ' 份：' + Math.max(a, b) + ' × ' + unit + ' = ' + big + ' ' + unitName + '。',
         '验算：' + big + ' + ' + small + ' = ' + (big + small) + ' ' + unitName + '，正好是总数 ' + T + ' ' + unitName + ' ✓。'],
        '按比例分配先求"一份"的值，再乘各自的份数。', w.whys);
    });
  })();

  /* B. 三人按 a:b:c 分配，问其中一人所得 */
  (function () {
    [[360, 2, 3, 4, 1], [540, 4, 3, 2, 0], [720, 3, 4, 5, 2], [480, 5, 3, 4, 1]].forEach(function (p) {
      var T = p[0], a = p[1], b = p[2], c = p[3], idx = p[4];
      var sum = a + b + c;
      var unit = T / sum;
      assert(Number.isInteger(unit), '比例B不整除');
      var parts = [a * unit, b * unit, c * unit];
      var names = ['甲', '乙', '丙'];
      var q = '一笔 ' + T + ' 元的资金按 ' + a + '∶' + b + '∶' + c + ' 分给甲、乙、丙三人。' +
              names[idx] + '分得多少元？';
      var cands = [];
      parts.forEach(function (v, k) {
        if (k !== idx) cands.push({ v: v + ' 元', why: '这是' + names[k] + '所得的 ' + v + ' 元，题目问的是' + names[idx] + '。' });
      });
      cands.push({ v: unit + ' 元', why: '这是"一份"的值，还要乘上本人的份数。' });
      cands.push({ v: T + ' 元', why: '这是资金总额，没有按比例拆分。' });
      cands.push({ v: (parts[idx] + unit) + ' 元', why: '在本人所得上多加了一份。' });
      var w = pick4(parts[idx] + ' 元', cands);
      mk(TAG, q, parts[idx] + ' 元', w.wrongs,
        ['总份数 = ' + a + ' + ' + b + ' + ' + c + ' = ' + sum + ' 份。',
         '每份 = ' + T + ' ÷ ' + sum + ' = ' + unit + ' 元。',
         names[idx] + '占 ' + (parts[idx] / unit) + ' 份：' + (parts[idx] / unit) + ' × ' + unit + ' = ' + parts[idx] + ' 元。',
         '验算：' + parts.join(' + ') + ' = ' + (parts[0] + parts[1] + parts[2]) + ' 元，等于资金总额 ✓。'],
        '多人按比例分配，同样先算一份，再乘各自的份数。', w.whys);
    });
  })();

  /* C. 已知其中一份的值，求总量 */
  (function () {
    [[5, 3, 9, '较少'], [7, 2, 14, '较多'], [4, 5, 8, '较少'], [9, 4, 18, '较多']].forEach(function (p) {
      var a = p[0], b = p[1], known = p[2], which = p[3];
      var knownParts = which === '较少' ? Math.min(a, b) : Math.max(a, b);
      var unit = known / knownParts;
      assert(Number.isInteger(unit), '比例C不整除');
      var T = (a + b) * unit;
      var q = '甲、乙两笔款项之比为 ' + a + '∶' + b + '，已知其中' + which + '的一份是 ' + known +
              ' 万元。两笔款项合计多少万元？';
      var w = pick4(T + ' 万元', [
        { v: (known * 2) + ' 万元', why: '把两份当成一样大直接翻倍，忽略了比例。' },
        { v: (T - known) + ' 万元', why: '这是另一份的金额，题目问的是合计。' },
        { v: ((a + b) * known) + ' 万元', why: '把"份数"和"一份的值"直接相乘，多乘了一次。' },
        { v: (T + unit) + ' 万元', why: '在合计上多加了一份，比例就对不上了。' },
        { v: (T - unit) + ' 万元', why: '在合计上少算了一份。' }
      ]);
      mk(TAG, q, T + ' 万元', w.wrongs,
        [which + '的一份占 ' + knownParts + ' 份，所以每份 = ' + known + ' ÷ ' + knownParts + ' = ' + unit + ' 万元。',
         '总份数 = ' + a + ' + ' + b + ' = ' + (a + b) + ' 份。',
         '合计 = ' + (a + b) + ' × ' + unit + ' = ' + T + ' 万元。',
         '验算：两份分别是 ' + (a * unit) + ' 万元和 ' + (b * unit) + ' 万元，比值为 ' + a + '∶' + b + ' ✓。'],
        '已知一份求总量：先用"这一份的值 ÷ 它的份数"求出一份，再乘总份数。', w.whys);
    });
  })();

  /* D. 比例变化：各加同一个数后比例改变 */
  (function () {
    [[3, 2, 4, 3, 5], [5, 3, 3, 2, 4], [7, 4, 5, 3, 2], [2, 1, 3, 2, 4]].forEach(function (p) {
      var a = p[0], b = p[1], c = p[2], d = p[3], k = p[4];
      var denom = d * a - c * b;
      assert(denom !== 0, '比例D分母为0');
      var x = k * (c - d) / denom;
      assert(Number.isInteger(x) && x > 0, '比例D无整数解');
      var A = a * x, B = b * x;
      assert((A + k) * d === (B + k) * c, '比例D验算失败');
      var q = '甲、乙两个仓库的存量之比为 ' + a + '∶' + b + '。各调入 ' + k + ' 吨后，存量之比变为 ' +
              c + '∶' + d + '。甲仓库原有存量多少吨？';
      var w = pick4(A + ' 吨', [
        { v: B + ' 吨', why: '这是乙仓库原有的存量，题目问的是甲。' },
        { v: (A + k) + ' 吨', why: '这是调入后的存量，题目问原有。' },
        { v: (A + a) + ' 吨', why: '在原有存量上多加了一个比例的基数，没有依据。' },
        { v: (A - b) + ' 吨', why: '在原有存量上减了一个比例的基数，代回比例不成立。' },
        { v: (A + k * 2) + ' 吨', why: '把调入量算了两遍。' }
      ]);
      mk(TAG, q, A + ' 吨', w.wrongs,
        ['设甲原有 ' + a + 'x 吨、乙原有 ' + b + 'x 吨。',
         '各调入 ' + k + ' 吨后：(' + a + 'x + ' + k + ')∶(' + b + 'x + ' + k + ') = ' + c + '∶' + d + '。',
         '交叉相乘：' + d + '(' + a + 'x + ' + k + ') = ' + c + '(' + b + 'x + ' + k + ')，展开得 ' +
           (d * a) + 'x + ' + (d * k) + ' = ' + (c * b) + 'x + ' + (c * k) + '。',
         '移项：' + denom + 'x = ' + (k * (c - d)) + '，x = ' + x + '。',
         '甲原有 ' + a + ' × ' + x + ' = ' + A + ' 吨；验算：(' + A + ' + ' + k + ')∶(' + B + ' + ' + k + ') = ' +
           (A + k) + '∶' + (B + k) + ' = ' + c + '∶' + d + ' ✓。'],
        '比例变化题设"比例系数 x"，把两个量和变化量都用 x 表示，再交叉相乘。', w.whys);
    });
  })();

  expect(TAG, 16);
})();

/* ===================== 5. 行程问题 ===================== */
(function () {
  var TAG = '行程问题';

  /* A. 相向相遇 */
  (function () {
    [[600, 80, 70], [480, 90, 30], [360, 70, 50], [520, 80, 50]].forEach(function (p) {
      var D = p[0], v1 = p[1], v2 = p[2];
      var t = D / (v1 + v2);
      assert(Number.isInteger(t), '行程A不整除');
      var q = '甲、乙两地相距 ' + D + ' 千米，两车同时从两地相向而行，速度分别为 ' + v1 +
              ' 千米/时和 ' + v2 + ' 千米/时。几小时后相遇？';
      var w = pick4(t + ' 小时', [
        { v: fmt(D / v1) + ' 小时', why: '这是只用甲车速度走完全程的时间，忘记了乙车也在走。' },
        { v: fmt(D / v2) + ' 小时', why: '这是只用乙车速度走完全程的时间。' },
        { v: (t * 2) + ' 小时', why: '把相遇时间放大了一倍，两车对向靠近，时间应当更短。' },
        { v: (t + 1) + ' 小时', why: '在正确时间上加 1 小时，代入路程之和超过 ' + D + ' 千米。' },
        { v: (t - 1) + ' 小时', why: '在正确时间上减 1 小时，此时还没有相遇。' }
      ]);
      mk(TAG, q, t + ' 小时', w.wrongs,
        ['相遇问题看速度和：两车每小时合计靠近 ' + v1 + ' + ' + v2 + ' = ' + (v1 + v2) + ' 千米。',
         '相遇时间 = 总距离 ÷ 速度和 = ' + D + ' ÷ ' + (v1 + v2) + ' = ' + t + ' 小时。',
         '验算：甲车走 ' + v1 + ' × ' + t + ' = ' + (v1 * t) + ' 千米，乙车走 ' + v2 + ' × ' + t + ' = ' +
           (v2 * t) + ' 千米，' + (v1 * t) + ' + ' + (v2 * t) + ' = ' + D + ' 千米 ✓。'],
        '相向而行用速度和，追及用速度差，这是行程题的两条主线。', w.whys);
    });
  })();

  /* B. 同向追及 */
  (function () {
    [[240, 60, 100], [200, 40, 90], [300, 80, 140], [150, 50, 100]].forEach(function (p) {
      var G = p[0], v1 = p[1], v2 = p[2];
      var t = G / (v2 - v1);
      assert(Number.isInteger(t), '行程B不整除');
      assert(t > 0 && v2 > v1, '行程B追及必须乙车更快、时间取正');
      var q = '甲车在前以 ' + v1 + ' 千米/时的速度行驶，乙车在后以 ' + v2 +
              ' 千米/时的速度同向追赶，出发时两车相距 ' + G + ' 千米。乙车几小时后追上甲车？';
      var w = pick4(t + ' 小时', [
        { v: fmt(G / (v1 + v2)) + ' 小时', why: '用了速度和，但两车同向，应该用速度差。' },
        { v: fmt(G / v2) + ' 小时', why: '只按乙车速度算，没有减去甲车也在前进。' },
        { v: (t + 2) + ' 小时', why: '在正确时间上加 2 小时，代入后乙车已超过甲车。' },
        { v: (t - 1) + ' 小时', why: '在正确时间上减 1 小时，此时两车还没有追上。' },
        { v: (t * 2) + ' 小时', why: '把追及时间放大了一倍。' }
      ]);
      mk(TAG, q, t + ' 小时', w.wrongs,
        ['追及问题看速度差：乙车每小时比甲车多走 ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' 千米。',
         '追及时间 = 距离差 ÷ 速度差 = ' + G + ' ÷ ' + (v2 - v1) + ' = ' + t + ' 小时。',
         '验算：' + t + ' 小时内甲车走 ' + v1 + ' × ' + t + ' = ' + (v1 * t) + ' 千米，乙车走 ' + v2 + ' × ' +
           t + ' = ' + (v2 * t) + ' 千米，两者相差 ' + (v2 * t) + ' − ' + (v1 * t) + ' = ' + G + ' 千米 ✓。'],
        '同向追及用速度差，追上时快车比慢车多走的正是初始距离。', w.whys);
    });
  })();

  /* C. 等距离往返的平均速度 */
  (function () {
    [[60, 40, 48], [60, 30, 40], [80, 20, 32], [90, 60, 72]].forEach(function (p) {
      var v1 = p[0], v2 = p[1], avg = p[2];
      assert(Math.abs(2 * v1 * v2 / (v1 + v2) - avg) < 1e-9, '行程C平均速度算错');
      var S0 = v1 * v2 / gcd2(v1, v2);
      var q = '某人开车从 A 地去 B 地，去时速度 ' + v1 + ' 千米/时，返回时速度 ' + v2 +
              ' 千米/时，往返路程相同。往返全程的平均速度是多少？';
      var w = pick4(avg + ' 千米/时', [
        { v: ((v1 + v2) / 2) + ' 千米/时', why: '平均速度不能对速度取算术平均，因为两段的时间不同。' },
        { v: v1 + ' 千米/时', why: '这是去时的速度，返程更慢，平均速度必然低于它。' },
        { v: v2 + ' 千米/时', why: '这是返程的速度，去程更快，平均速度高于它。' },
        { v: (avg + 4) + ' 千米/时', why: '在正确结果上加 4，代回总路程与总时间算不出这个值。' },
        { v: (avg - 4) + ' 千米/时', why: '在正确结果上减 4，代回总路程与总时间算不出这个值。' }
      ]);
      mk(TAG, q, avg + ' 千米/时', w.wrongs,
        ['设单程为 S 千米，则总路程是 2S。',
         '去时用时 S ÷ ' + v1 + '，返回用时 S ÷ ' + v2 + '，总时间 = S/' + v1 + ' + S/' + v2 + '。',
         '平均速度 = 总路程 ÷ 总时间 = 2S ÷ (S/' + v1 + ' + S/' + v2 + ') = 2 × ' + v1 + ' × ' + v2 +
           ' ÷ (' + v1 + ' + ' + v2 + ')。',
         '计算得 ' + avg + ' 千米/时。取 S = ' + S0 + ' 千米验算：去时 ' + (S0 / v1) + ' 小时、返回 ' +
           (S0 / v2) + ' 小时，' + (2 * S0) + ' ÷ ' + (S0 / v1 + S0 / v2) + ' = ' + avg + ' 千米/时 ✓。'],
        '等距离往返的平均速度是调和平均：2v₁v₂/(v₁+v₂)，不是两个速度的算术平均。', w.whys);
    });
  })();

  /* D. 火车过桥 */
  (function () {
    [[200, 400, 20], [150, 450, 20], [180, 620, 20], [120, 480, 15]].forEach(function (p) {
      var L = p[0], B = p[1], v = p[2];
      var t = (L + B) / v;
      assert(Number.isInteger(t), '行程D不整除');
      var q = '一列长 ' + L + ' 米的火车以 ' + v + ' 米/秒的速度通过一座长 ' + B +
              ' 米的桥。从车头上桥到车尾离桥需要多少秒？';
      var w = pick4(t + ' 秒', [
        { v: fmt(B / v) + ' 秒', why: '只算了桥长，没有加上火车自身长度。' },
        { v: fmt(L / v) + ' 秒', why: '只算了车长，通过桥还要走完桥的长度。' },
        { v: (t + 5) + ' 秒', why: '在正确时间上加 5 秒，代入走过的距离超过桥长加车长。' },
        { v: (t - 5) + ' 秒', why: '在正确时间上减 5 秒，车尾还没有离桥。' },
        { v: (t * 2) + ' 秒', why: '把时间放大了一倍，路程并没有那么长。' }
      ]);
      mk(TAG, q, t + ' 秒', w.wrongs,
        ['"车头上桥到车尾离桥"，火车实际走过的路程是桥长加车长。',
         '总路程 = ' + B + ' + ' + L + ' = ' + (B + L) + ' 米。',
         '时间 = 路程 ÷ 速度 = ' + (B + L) + ' ÷ ' + v + ' = ' + t + ' 秒。',
         '验算：' + v + ' × ' + t + ' = ' + (v * t) + ' 米，正好等于桥长 ' + B + ' 米加车长 ' + L + ' 米 ✓。'],
        '火车过桥的总路程是"桥长 + 车长"，这是这类题唯一容易漏的一步。', w.whys);
    });
  })();

  expect(TAG, 16);
})();

module.exports = C.OUT.slice(START);
