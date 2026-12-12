/* 数学题库审计 v2：按"="切段求值，逐段比对；结构、重复、浮点、单位 */
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'data', 'qbank-math.js'), 'utf8'), sandbox, { filename: 'qbank-math.js' });
var M = sandbox.window.QBANK_MATH;

/* ---------- 表达式求值 ---------- */
function tokenize(s){
  var t = [], i = 0;
  while (i < s.length){
    var c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)){
      var j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      var val = parseFloat(s.slice(i, j));
      /* 分数 a/b 视为一个数 */
      var k2 = j;
      while (k2 < s.length && s[k2] === ' ') k2++;
      if (s[k2] === '/'){
        var k3 = k2 + 1;
        while (k3 < s.length && s[k3] === ' ') k3++;
        var k4 = k3;
        while (k4 < s.length && /[0-9.]/.test(s[k4])) k4++;
        if (k4 > k3){ val = val / parseFloat(s.slice(k3, k4)); j = k4; }
      }
      t.push({ type: 'num', v: val }); i = j; continue;
    }
    if ('+-×÷*/^()'.indexOf(c) >= 0){
      var op = c === '*' ? '×' : (c === '/' ? '÷' : c);
      t.push({ type: 'op', v: op }); i++; continue;
    }
    if (c === 'x' || c === 'X'){ t.push({ type: 'op', v: '×' }); i++; continue; }
    return null;   /* 含无法识别的字符 → 放弃 */
  }
  return t;
}
function evaluate(tokens){
  var pos = 0;
  function peek(){ return tokens[pos]; }
  function parseExpr(){
    var v = parseTerm();
    while (peek() && peek().type === 'op' && (peek().v === '+' || peek().v === '-')){
      var op = tokens[pos++].v;
      var r = parseTerm();
      v = op === '+' ? v + r : v - r;
    }
    return v;
  }
  function parseTerm(){
    var v = parsePow();
    while (peek() && peek().type === 'op' && (peek().v === '×' || peek().v === '÷')){
      var op = tokens[pos++].v;
      var r = parsePow();
      v = op === '×' ? v * r : v / r;
    }
    return v;
  }
  function parsePow(){
    var v = parseAtom();
    if (peek() && peek().type === 'op' && peek().v === '^'){
      pos++;
      var r = parsePow();
      v = Math.pow(v, r);
    }
    return v;
  }
  function parseAtom(){
    var tk = peek();
    if (!tk) throw new Error('空');
    if (tk.type === 'num'){ pos++; return tk.v; }
    if (tk.v === '('){
      pos++;
      var v = parseExpr();
      if (!peek() || peek().v !== ')') throw new Error('括号不配对');
      pos++;
      return v;
    }
    if (tk.v === '-'){ pos++; return -parseAtom(); }
    throw new Error('意外符号 ' + tk.v);
  }
  var val = parseExpr();
  if (pos !== tokens.length) throw new Error('多余符号');
  return val;
}

/* 从片段中截取可计算的算术表达式；不可算返回 null */
function arithOf(seg){
  var s = String(seg).trim();
  /* 去掉开头的中文/变量标签，直到遇到数字或括号 */
  var start = s.search(/[0-9(]/);
  if (start < 0) return null;
  /* 若数字前是负号且再往前是空白/开头，把负号算进表达式 */
  while (start > 0 && s[start - 1] === ' ' && s[start - 2] === '-') start -= 2;
  if (start === 1 && s[0] === '-') start = 0;
  var sub = s.slice(start);
  /* 去掉结尾除数字、括号、单位外的内容：只保留到最后一个数字或右括号 */
  var end = Math.max(sub.lastIndexOf(')'), sub.lastIndexOf(']'));
  var m = sub.match(/[0-9](?=[^0-9]*$)/);
  if (m) end = Math.max(end, sub.lastIndexOf(m[0]));
  sub = sub.slice(0, end + 1);
  var tokens = tokenize(sub);
  if (!tokens || !tokens.length) return null;
  try { return evaluate(tokens); } catch (e) { return null; }
}

var problems = [];
function bad(q, rule, detail){ problems.push({ id: q.id, tag: q.tag, rule: rule, detail: detail, q: String(q.q).slice(0, 44) }); }

/* ---------- 逐题检查 ---------- */
var seen = {};
M.forEach(function (q) {
  if (!q.q || q.q.length < 8) bad(q, '题干过短', '');
  if (!Array.isArray(q.options) || q.options.length !== 5) bad(q, '选项数≠5', String((q.options || []).length));
  else if (new Set(q.options).size !== 5) bad(q, '选项重复', JSON.stringify(q.options));
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 4) bad(q, '答案下标非法', String(q.answer));
  if (!Array.isArray(q.steps) || q.steps.length < 2) bad(q, '解析不足2步', '');
  if (!q.point) bad(q, '考点为空', '');
  if (!Array.isArray(q.why) || q.why.length !== 5) bad(q, '错因数≠5', String((q.why || []).length));
  else {
    if (q.why[q.answer] !== '') bad(q, '正确项有错因', JSON.stringify(q.why[q.answer]));
    q.why.forEach(function (w, i) { if (i !== q.answer && !w) bad(q, '干扰项缺错因', String(i)); });
  }

  var k = q.q.replace(/\s+/g, '');
  if (seen[k]) bad(q, '题干重复', '与 ' + seen[k] + ' 相同');
  else seen[k] = q.id;

  /* 逐句核对等号两边 */
  q.steps.concat([q.point]).forEach(function (line) {
    String(line).split(/[。；;，、！？]/).forEach(function (clause) {
      var c = clause.trim();
      if (c.indexOf('=') < 0) return;
      /* 去掉开头的纯文字标签或标识符标签 */
      var mm = c.match(/^([^=]*)=\s*/);
      if (mm) {
        var label = mm[1];
        if (!/[0-9]/.test(label) || /^\s*[A-Za-z]+\d*\s*$/.test(label)) c = c.slice(mm[0].length);
      }
      /* 百分数转小数；根号句放弃 */
      c = c.replace(/(\d+(?:\.\d+)?)%/g, function (m0, n0) { return ' ' + (Number(n0) / 100) + ' '; });
      if (c.indexOf('√') >= 0) return;
      /* 去掉单位词 */
      c = c.replace(/平方厘米|平方米|千米\/时|千米|厘米|小时|分钟|万元|米\/秒|米|元|人|天|秒|个|本|件|克|分|折|组|条|辆|种|份|✓/g, ' ');
      if (/[A-Za-z\u4e00-\u9fa5]/.test(c)) return;   /* 还含字母或中文，放弃 */
      var segs = c.split('=');
      var vals = [];
      for (var i = 0; i < segs.length; i++){
        var v = arithOf(segs[i]);
        if (v === null) return;
        vals.push(v);
      }
      for (var j = 1; j < vals.length; j++){
        if (Math.abs(vals[j] - vals[0]) > 1e-6){
          bad(q, '等式不成立', clause.trim().slice(0, 46));
          break;
        }
      }
    });
  });
  var blob = [q.q].concat(q.options, q.steps, [q.point], q.why).join(' ');
  var fm = blob.match(/\d\.\d{3,}/);
  if (fm) bad(q, '裸露三位以上小数', fm[0]);
  var pm = blob.match(/undefined|NaN|null|\[object|%s/);
  if (pm) bad(q, '占位符', pm[0]);
  q.steps.forEach(function (s) {
    var m1 = String(s).match(/(?<!不)选\s*([A-E])\b/);
    if (m1 && 'ABCDE'.indexOf(m1[1]) !== q.answer) bad(q, '解析写选' + m1[1] + '与答案不符', '答案' + 'ABCDE'[q.answer]);
  });
});

/* ---------- 量词 ---------- */
M.forEach(function (q) {
  [
    { re: /多少组/, unit: /组/ },
    { re: /多少(条|辆)/, unit: /条|辆/ },
    { re: /多少人/, unit: /人/ },
    { re: /多少天/, unit: /天/ },
    { re: /多少小时/, unit: /小时/ },
    { re: /多少秒/, unit: /秒/ },
    { re: /多少(平方厘米|平方米)/, unit: /平方厘米|平方米/ },
    { re: /多少(厘米|米)/, unit: /厘米|米/ },
    { re: /百分之几/, unit: /%/ }
  ].forEach(function (r) {
    if (!r.re.test(q.q)) return;
    var hit = q.options.filter(function (o) { return r.unit.test(o); }).length;
    if (hit !== 5) bad(q, '选项量词不一致', q.q.match(r.re)[0] + ' → ' + JSON.stringify(q.options));
  });
});

var byRule = {};
problems.forEach(function (p) { byRule[p.rule] = (byRule[p.rule] || 0) + 1; });
console.log('数学题数', M.length);
Object.keys(byRule).forEach(function (k) { console.log('  ' + k + ' × ' + byRule[k]); });
console.log('问题合计', problems.length);
problems.slice(0, 30).forEach(function (p) {
  console.log('[' + p.tag + '][' + p.rule + '] ' + p.id + ' ' + p.detail + ' | ' + p.q);
});
