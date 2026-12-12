/* 数学题库公共工具：出题、选项、校验 */
var OUT = [];

function fmt(n){
  if (typeof n !== 'number') return n;
  if (Number.isInteger(n)) return String(n);
  var r = Math.round(n * 100) / 100;
  return String(r);
}
function num(n){ return Number(fmt(n)); }

/* 打乱 */
var seed = 20261212;
function rand(){
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

/* mkQ: 正确项 + 4 个错误项 + 4 条错因（与错误项同序） */
function mk(tag, q, correct, wrongs, steps, point, whyWrongs){
  if (!q || typeof q !== 'string' || q.length < 8) throw new Error('题干异常: ' + q);
  if (typeof correct !== 'string' || !correct) throw new Error('正确项异常: ' + correct);
  if (!Array.isArray(wrongs) || wrongs.length !== 4) throw new Error('错误项必须 4 个: ' + q.slice(0, 30));
  if (!Array.isArray(whyWrongs) || whyWrongs.length !== 4) throw new Error('错因必须 4 条: ' + q.slice(0, 30));
  if (whyWrongs.some(function (w) { return typeof w !== 'string' || !w.trim(); })) {
    throw new Error('错因为空: ' + q.slice(0, 30));
  }
  var all = [correct].concat(wrongs);
  if (new Set(all).size !== 5) throw new Error('选项重复: ' + JSON.stringify(all));
  if (!Array.isArray(steps) || steps.length < 2) throw new Error('解析不足2步: ' + q.slice(0, 30));
  if (!point || !String(point).trim()) throw new Error('考点为空: ' + q.slice(0, 30));

  /* 打乱 */
  var idx = [0, 1, 2, 3, 4];
  for (var i = 4; i > 0; i--){
    var j = Math.floor(rand() * (i + 1));
    var t = idx[i]; idx[i] = idx[j]; idx[j] = t;
  }
  var opts = idx.map(function (k) { return all[k]; });
  var why = idx.map(function (k) {
    if (k === 0) return '';
    return whyWrongs[k - 1];
  });
  var ans = idx.indexOf(0);
  OUT.push({ tag: tag, q: q, options: opts, answer: ans, steps: steps, point: point, why: why });
}

/* 校验算术：所有 "a × b = c"、"a + b = c"、"a − b = c"、"a ÷ b = c" 都要成立 */
function checkArith(str){
  var s = String(str).replace(/<[^>]+>/g, '');
  var bad = [];
  var m;
  var reMul = /(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/g;
  while ((m = reMul.exec(s))){
    if (Math.abs(Number(m[1]) * Number(m[2]) - Number(m[3])) > 1e-9) bad.push(m[0]);
  }
  var reAdd = /(\d+(?:\.\d+)?)\s*[+＋]\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/g;
  while ((m = reAdd.exec(s))){
    if (Math.abs(Number(m[1]) + Number(m[2]) - Number(m[3])) > 1e-9) bad.push(m[0]);
  }
  var reSub = /(\d+(?:\.\d+)?)\s*[−-]\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/g;
  while ((m = reSub.exec(s))){
    if (Math.abs(Number(m[1]) - Number(m[2]) - Number(m[3])) > 1e-9) bad.push(m[0]);
  }
  var reDiv = /(\d+(?:\.\d+)?)\s*[÷\/]\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/g;
  while ((m = reDiv.exec(s))){
    if (Math.abs(Number(m[1]) / Number(m[2]) - Number(m[3])) > 1e-9) bad.push(m[0]);
  }
  return bad;
}

/* 固定选项顺序出题（充分性判断这类选项有固定格式的题用） */
function mkFixed(tag, q, options, answer, steps, point, why){
  if (!Array.isArray(options) || options.length !== 5) throw new Error('固定选项必须是5个');
  if (typeof answer !== 'number' || answer < 0 || answer > 4) throw new Error('答案下标非法');
  if (!Array.isArray(why) || why.length !== 5) throw new Error('错因必须5条');
  if (why[answer] !== '') throw new Error('正确项错因必须为空');
  why.forEach(function (w, i) { if (i !== answer && (!w || !String(w).trim())) throw new Error('第' + i + '项缺错因'); });
  if (!Array.isArray(steps) || steps.length < 2) throw new Error('解析不足2步');
  if (!point) throw new Error('考点为空');
  OUT.push({ tag: tag, q: q, options: options.slice(), answer: answer, steps: steps, point: point, why: why.slice() });
}

function assert(cond, msg){ if (!cond) throw new Error(msg); }

/* 减法写法：减数是负数时写成加法，避免出现 "6 − -6" 这种式子 */
function subx(x, y){ return y < 0 ? x + ' + ' + (-y) : x + ' − ' + y; }

/* |x − a| 的规范写法：a 为负时写成 |x + 3|，a 为 0 时写成 |x| */
function absx(a){
  if (a === 0) return '|x|';
  return '|x ' + (a > 0 ? '− ' + a : '+ ' + (-a)) + '|';
}

/* 只可能取正值的量词：出现这些单位时，负数选项一律不要 */
var POS_UNIT = /(天|小时|分钟|秒|克|千克|米|厘米|千米|元|万元|人|名|个|本|件|台|升|页|岁|平方米|平方厘米|立方米|%)/;
/* 取值是"数"，允许负数（韦达、数列、斜率、坐标这类） */
function leadNum(t){
  var m = String(t).match(/^(-?\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
}
function badDistractor(correct, t){
  var cn = leadNum(correct), tn = leadNum(t);
  if (tn === null || cn === null) return false;
  /* 正数量词题里，负数或 0 都不是人话 */
  if (POS_UNIT.test(String(correct)) && cn > 0 && tn <= 0) return true;
  /* 两位以上小数的干扰项看着就不像答案（正确答案本身是这种精度时除外） */
  if (/\.\d{2}/.test(String(t)) && !/\.\d{2}/.test(String(correct))) return true;
  return false;
}

/* 从候选里挑 4 个与正确答案不同的干扰项，返回 {wrongs, whys} */
function pick4(correct, cands){
  var wrongs = [], whys = [], seen = { };
  seen[correct] = 1;
  cands.forEach(function (c) {
    var t = typeof c.v === 'number' ? fmt(c.v) : String(c.v);
    if (seen[t]) return;
    if (badDistractor(correct, t)) return;
    if (!c.why || !String(c.why).trim()) throw new Error('候选缺错因: ' + t);
    seen[t] = 1;
    wrongs.push(t); whys.push(c.why);
  });
  if (wrongs.length < 4){
    /* 兜底：按正确答案的数值上下偏移，保证四个干扰项 */
    var mm = String(correct).match(/^(-?\d+(?:\.\d+)?)(.*)$/);
    if (mm){
      var base = Number(mm[1]), suffix = mm[2];
      [1, 2, 3, 5, 4, 6, 8, 10].forEach(function (off) {
        [base + off, base - off].forEach(function (v2) {
          if (wrongs.length >= 4) return;
          var t2 = fmt(v2) + suffix;
          if (seen[t2]) return;
          if (badDistractor(correct, t2)) return;
          seen[t2] = 1;
          wrongs.push(t2);
          whys.push('比正确答案' + (v2 > base ? '多' : '少') + Math.abs(off) + '，代回题目条件不成立。');
        });
      });
    }
  }
  if (wrongs.length < 4) throw new Error('干扰项不足4个: ' + correct + ' 仅有 ' + wrongs.length);
  return { wrongs: wrongs.slice(0, 4), whys: whys.slice(0, 4) };
}

module.exports = {
  OUT: OUT, fmt: fmt, num: num, mk: mk, mkFixed: mkFixed, checkArith: checkArith,
  assert: assert, rand: rand, pick4: pick4, absx: absx, subx: subx
};
