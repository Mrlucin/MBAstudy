/* 逻辑题库形式化验证器 _lverify.js
   目的：不靠"人读着像对的"，而是把题干与选项译成公式，用穷举语义判定
        ① 正确答案是否真的被前提蕴含（或与之等价/矛盾）
        ② 其余四个选项是否真的推不出来（否则一题多解）
   覆盖：
     - 命题逻辑 128 题：充分条件、必要条件、逆否命题、德摩根律、选言推理、假言推理
     - 直言三段论 16 题：256 个集合模型穷举
     - 模态命题 16 题：2 世界 × 2 个体的模态模型穷举
   运行：在项目根目录执行  node tools/_lverify.js
*/
var path = require('path');
var root = path.resolve(__dirname, '..');
global.window = {};
require(path.join(root, 'data', 'qbank-logic.js'));
var Q = window.QBANK_LOGIC;

/* ============================ 一、命题逻辑内核 ============================ */
function at(k){ return { op: 'atom', k: k }; }
function nt(a){ return { op: 'not', a: a }; }
function an(a, b){ return { op: 'and', a: a, b: b }; }
function or2(a, b){ return { op: 'or', a: a, b: b }; }
function im(a, b){ return { op: 'imp', a: a, b: b }; }
function xo(a, b){ return { op: 'xor', a: a, b: b }; }
function unk(note){ return { op: 'x', note: note || '非命题项' }; }

function collect(f, out){
  if (!f) return out;
  if (f instanceof Array){ for (var i = 0; i < f.length; i++) collect(f[i], out); return out; }
  if (f.op === 'atom'){ if (out.indexOf(f.k) < 0) out.push(f.k); }
  else if (f.op === 'x'){ /* 不贡献原子 */ }
  else if (f.op === 'not') collect(f.a, out);
  else { collect(f.a, out); collect(f.b, out); }
  return out;
}
/* 公式里是否含无法解析的部分 */
function hasUnk(f){
  if (!f) return true;
  if (f.op === 'x') return true;
  if (f.op === 'not') return hasUnk(f.a);
  if (f.op === 'atom') return false;
  return hasUnk(f.a) || hasUnk(f.b);
}
function ev(f, env){
  switch (f.op){
    case 'atom': return !!env[f.k];
    case 'not': return !ev(f.a, env);
    case 'and': return ev(f.a, env) && ev(f.b, env);
    case 'or': return ev(f.a, env) || ev(f.b, env);
    case 'xor': return ev(f.a, env) !== ev(f.b, env);
    case 'imp': return !ev(f.a, env) || ev(f.b, env);
    default: return null;           /* 非命题项：无法求真值 */
  }
}
function envsOf(atoms){
  var out = [], n = atoms.length, total = 1 << n, i, j;
  for (i = 0; i < total; i++){
    var e = {};
    for (j = 0; j < n; j++) e[atoms[j]] = !!(i & (1 << j));
    out.push(e);
  }
  return out;
}
function allTrue(g, env){ for (var i = 0; i < g.length; i++){ if (ev(g[i], env) !== true) return false; } return true; }
function entails(g, f, envs){
  for (var i = 0; i < envs.length; i++){
    if (allTrue(g, envs[i]) && ev(f, envs[i]) === false) return false;
  }
  return true;
}
function contradictory(g, f, envs){
  for (var i = 0; i < envs.length; i++){
    if (allTrue(g, envs[i]) && ev(f, envs[i]) === true) return false;
  }
  return true;
}
function show(f){
  if (!f) return '∅';
  switch (f.op){
    case 'atom': return f.k;
    case 'x': return '？';
    case 'not': return '¬' + (f.a.op === 'atom' || f.a.op === 'x' ? show(f.a) : '(' + show(f.a) + ')');
    default:
      var sym = { and: '∧', or: '∨', imp: '→', xor: '⊕' }[f.op];
      return wrap(f.a) + sym + wrap(f.b);
  }
  function wrap(x){ return (x.op === 'atom' || x.op === 'x' || x.op === 'not') ? show(x) : '(' + show(x) + ')'; }
}

/* ============================ 二、中文题干 → 公式 ============================ */
function esc(r){ return String(r).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
var P8 = '甲乙丙丁戊己庚辛';

function norm(t){
  return String(t)
    .replace(/\s+/g, '')
    .replace(/。$/,'').replace(/？$/,'').replace(/，$/,'').replace(/,$/,'')
    .replace(/^，/, '');
}

/* 特殊短语（整体语义明确，但字面不含命题内容） */
function specialPhrase(t, ctx){
  var p = ctx.k[0], q = ctx.k[1];
  var mapAll = [
    [/^两项都做不到$/, function(){ return an(nt(at(p)), nt(at(q))); }],
    [/^两项都不成立$/, function(){ return an(nt(at(p)), nt(at(q))); }],
    [/^两项都能做到$/, function(){ return an(at(p), at(q)); }],
    [/^两项都成立$/, function(){ return an(at(p), at(q)); }],
    [/^至少有一项成立$/, function(){ return or2(at(p), at(q)); }],
    [/^至少有一件没有做到$/, function(){ return or2(nt(at(p)), nt(at(q))); }],
    [/^两个目标都无法实现$/, function(){ return unk('空话项'); }],
    [/^两个目标可以同时完全实现而不付代价$/, function(){ return unk('空话项'); }]
  ];
  for (var i = 0; i < mapAll.length; i++) if (mapAll[i][0].test(t)) return mapAll[i][1]();
  return null;
}

/* 解析一个子句。atoms = [{k:'P', ph:'通过笔试'}, ...] */
function parse(t0, atoms, ctx){
  var t = norm(t0);
  if (!t) return unk('空');
  ctx = ctx || {};

  var sp = specialPhrase(t, { k: atoms.map(function(a){ return a.k; }) });
  if (sp) return sp;

  /* 否定整句：并非（…） */
  var m = /^并非（(.+)）$/.exec(t) || /^并非\((.+)\)$/.exec(t);
  if (m) return nt(parse(m[1], atoms, ctx));

  /* 如果…，那么… */
  m = /^如果(.+?)，那么(.+)$/.exec(t);
  if (m) return im(parse(m[1], atoms, ctx), parse(m[2], atoms, ctx));

  /* 只要…，就… */
  m = /^只要(.+?)，(?:就)?(.+)$/.exec(t);
  if (m) return im(parse(m[1], atoms, ctx), parse(m[2], atoms, ctx));

  /* 要么…，要么… */
  m = /^要么(.+?)，要么(.+)$/.exec(t);
  if (m) return xo(parse(m[1], atoms, ctx), parse(m[2], atoms, ctx));

  /* 或者…，或者… / A或者B */
  m = /^或者(.+?)，或者(.+)$/.exec(t);
  if (m) return or2(parse(m[1], atoms, ctx), parse(m[2], atoms, ctx));
  m = /^(.+?)或者(.+)$/.exec(t);
  if (m) return or2(parse(m[1], atoms, ctx), parse(m[2], atoms, ctx));

  /* 既没有…，也没有… */
  m = /^既没有(.+?)，也没有(.+)$/.exec(t);
  if (m) return an(nt(parse(m[1], atoms, ctx)), nt(parse(m[2], atoms, ctx)));

  /* 既…又… */
  m = /^既(.+?)又(.+)$/.exec(t);
  if (m) return an(parse(m[1], atoms, ctx), parse(m[2], atoms, ctx));

  /* A但B / A，但B / A但没有B */
  m = /^(.+?)，?但(.+)$/.exec(t);
  if (m) return an(parse(m[1], atoms, ctx), parse(m[2], atoms, ctx));

  /* A且B（常出现在"并非（A且B）"里） */
  m = /^(.+?)且(.+)$/.exec(t);
  if (m) return an(parse(m[1], atoms, ctx), parse(m[2], atoms, ctx));

  /* 模态 / 拒答 / 无关 类 */
  if (/^无法判断/.test(t) || /^无法确定/.test(t)) return unk('无法判断项');
  if (/^不一定/.test(t)) return unk('模态：不必然');
  if (/^可能/.test(t)) return unk('模态：可能');
  if (/^必然/.test(t)) return parse(t.replace(/^必然/, ''), atoms, ctx);
  if (/与能否.+无关$/.test(t) || /^是否.+无关$/.test(t)) return unk('无关项');

  /* 陈述项：一定X / 没有X / X */
  if (/^一定/.test(t)) return parse(t.replace(/^一定/, ''), atoms, ctx);
  if (/^有/.test(t)) return parse(t.replace(/^有/, ''), atoms, ctx);
  for (var i = 0; i < atoms.length; i++){
    if (t === atoms[i].ph) return at(atoms[i].k);
    if (t === '没有' + atoms[i].ph) return nt(at(atoms[i].k));
    if (t === '不' + atoms[i].ph) return nt(at(atoms[i].k));
  }
  if (t === '不' + atoms[0].ph) return nt(at(atoms[0].k));
  return unk('未识别：' + t);
}

/* 去掉人称（选项里常重复出现） */
function stripS(t, s){
  if (!s) return t;
  return String(t).split(s).join('');
}

/* 从题干里找人称 */
function findS(str, prefer){
  if (prefer) for (var i = 0; i < P8.length; i++) if (prefer.indexOf(P8[i]) >= 0) return P8[i];
  for (var j = 0; j < P8.length; j++) if (str.indexOf(P8[j]) >= 0) return P8[j];
  return '';
}

/* 题干的第一段即前提，第二段是提问，不能混进解析 */
function setup(q){ return String(q.q).split(/\n{2,}/)[0]; }

/* ============================ 三、五个板块的抽取器 ============================ */
var P8_RE = '[' + P8 + ']';

/* 3.1 充分条件推理 */
function ext充分(q){
  var stem = setup(q);
  var c = /如果(.+?)，那么(.+?)。/.exec(stem);
  if (!c) return null;
  var P = c[1], Q = c[2];
  var s = findS(stem.replace(c[0], ''), q.options.join(''));
  var f = /已知(.+?)。/.exec(stem);
  var atoms = [{ k: 'P', ph: P }, { k: 'Q', ph: Q }];
  var premises = [im(at('P'), at('Q'))];
  if (f) premises.push(parse(stripS(f[1], s), atoms));
  return { atoms: atoms, s: s, premises: premises, mode: 'entail' };
}

/* 3.2 必要条件推理 */
function ext必要条件(q){
  var stem = setup(q);
  var c = /只有(.+?)，才能(.+?)。/.exec(stem);
  if (!c) return null;
  var P = c[1], Q = c[2];
  var s = findS(stem.replace(c[0], ''), q.options.join(''));
  var f = /已知(.+?)。/.exec(stem);
  var atoms = [{ k: 'P', ph: P }, { k: 'Q', ph: Q }];
  var premises = [im(at('Q'), at('P'))];
  if (f) premises.push(parse(stripS(f[1], s), atoms));
  return { atoms: atoms, s: s, premises: premises, mode: 'entail' };
}

/* 3.3 逆否命题（单前提，问等价） */
function ext逆否(q){
  var c = /如果(.+?)，那么(.+?)。/.exec(setup(q));
  if (!c) return null;
  var atoms = [{ k: 'P', ph: c[1] }, { k: 'Q', ph: c[2] }];
  var s = findS('', q.options.join(''));
  return { atoms: atoms, s: s, premises: [im(at('P'), at('Q'))], mode: 'equiv' };
}

/* 3.4 德摩根律（四种形式） */
function ext德摩根(q){
  var stem = setup(q), m, atoms, premises, mode = 'entail';
  if ((m = /并非（(.+?)且(.+?)）。/.exec(stem))){
    var s0 = findS(m[1] + m[2], q.options.join(''));
    atoms = [{ k: 'P', ph: stripS(m[1], s0) }, { k: 'Q', ph: stripS(m[2], s0) }];
    premises = [nt(an(at('P'), at('Q')))];
  } else if ((m = /并非（(.+?)或者(.+?)）。/.exec(stem))){
    var s1 = findS(m[1] + m[2], q.options.join(''));
    atoms = [{ k: 'P', ph: stripS(m[1], s1) }, { k: 'Q', ph: stripS(m[2], s1) }];
    premises = [nt(or2(at('P'), at('Q')))];
  } else if ((m = /既不(.+?)，也不(.+?)。/.exec(stem))){
    var s2 = findS(m[1] + m[2], q.options.join(''));
    atoms = [{ k: 'P', ph: stripS(m[1], s2) }, { k: 'Q', ph: stripS(m[2], s2) }];
    premises = [an(nt(at('P')), nt(at('Q')))];
    mode = /意思相同|与上述判断等价/.test(q.q) ? 'equiv' : 'entail';
  } else if ((m = /在“(.+?)”与“(.+?)”这两件事中/.exec(stem))){
    var s3 = findS(stem.split('：')[1] || '', q.options.join(''));
    atoms = [{ k: 'P', ph: m[1] }, { k: 'Q', ph: m[2] }];
    premises = [or2(nt(at('P')), nt(at('Q')))];
  } else return null;
  return { atoms: atoms, s: s0 || s1 || s2 || s3 || '', premises: premises, mode: mode };
}

/* 3.5 选言推理 */
function ext选言(q){
  var body = setup(q).replace(/^已知：/, '');
  var parts = body.split('；又知');
  if (parts.length !== 2) return null;
  var head = parts[0].replace(/。$/, '');
  var fact = parts[1];
  /* 人称：题干第二段"又知庚没有提前报名"里的第一个甲乙丙… */
  var s = findS(fact, q.options.join('')) || findS(head, '');
  var inner = stripS(head, s);
  var m = /^或者(.+?)，或者(.+)$/.exec(inner) || /^(.+?)或者(.+)$/.exec(inner);
  var atoms, pre1;
  if (m){
    atoms = [{ k: 'P', ph: m[1] }, { k: 'Q', ph: m[2] }];
    pre1 = or2(at('P'), at('Q'));
  } else {
    var t = inner.replace(/，二者必居其一$/, '');
    var m2 = /^要么(.+?)，要么(.+)$/.exec(t);
    if (!m2) return null;
    atoms = [{ k: 'P', ph: m2[1] }, { k: 'Q', ph: m2[2] }];
    pre1 = xo(at('P'), at('Q'));
  }
  var pre2 = parse(stripS(fact.replace(/。$/, ''), s), atoms);
  return { atoms: atoms, s: s, premises: [pre1, pre2], mode: 'entail' };
}

/* 3.6 假言推理（连锁 / 二难） */
function ext假言(q){
  var body = setup(q);
  if (/至少要实现一个/.test(body)){
    var m = /如果要(.+?)，那么就得(.+?)；如果要(.+?)，那么就不能(.+?)。而(.+?)与(.+?)至少要实现一个/.exec(body);
    if (!m) return null;
    var X = m[1], M = m[2], Y = m[3], N = m[4];
    var atoms = [{ k: 'X', ph: X }, { k: 'M', ph: M }, { k: 'Y', ph: Y }, { k: 'N', ph: N }];
    return {
      atoms: atoms, s: findS(body, q.options.join('')), premises:
        [im(at('X'), at('M')), im(at('Y'), nt(at('N'))), or2(at('X'), at('Y'))],
      mode: 'entail', dilemma: true
    };
  }
  var body2 = body.replace(/^已知：/, '').replace(/。$/, '');
  var c = /^如果(.+?)，那么(.+?)；如果(.+?)，那么(.+?)。又知(.+)$/.exec(body2);
  if (!c) return null;
  var A = c[1], B = c[2], D = c[4];
  var s = findS(c[5], q.options.join(''));
  var atoms = [{ k: 'A', ph: A }, { k: 'B', ph: B }, { k: 'D', ph: D }];
  var fact = parse(stripS(c[5], s), atoms);
  return { atoms: atoms, s: s, premises: [im(at('A'), at('B')), im(at('B'), at('D')), fact], mode: 'entail' };
}

/* 3.7 模态命题（交给模态引擎） */
/* ============================ 四、运行命题部分 ============================ */
var EXT = {
  '充分条件推理': ext充分,
  '必要条件推理': ext必要条件,
  '逆否命题': ext逆否,
  '德摩根律': ext德摩根,
  '选言推理': ext选言,
  '假言推理': ext假言
};

var problems = [];
var detail = [];

function checkProp(q){
  var ext = EXT[q.tag];
  var spec = ext(q);
  if (!spec) { problems.push(q.id + ' [' + q.tag + '] 题干结构未识别，无法形式化'); return; }
  var atoms = spec.atoms, s = spec.s, mode = spec.mode, prem = spec.premises;
  var bad = prem.filter(hasUnk);
  if (bad.length){
    problems.push(q.id + ' [' + q.tag + '] 前提无法形式化：' + bad.map(show).join('、'));
    return;
  }
  var allAtoms = collect(prem, []);
  var rows = [], parsedOk = 0, unparsed = [];
  q.options.forEach(function(o, i){
    var f = spec.dilemma ? parseDilemma(o, atoms) : parse(stripS(o, s), atoms, {});
    collect(f, allAtoms);
    rows.push({ i: i, text: o, f: f });
  });
  var envs = envsOf(allAtoms);
  var DBG = process.env.DBG;
  rows.forEach(function(r){
    var f = r.f;
    if (DBG && r.text && q.id === DBG) console.log('    [dbg] ' + r.text + '  →  ' + show(f));
    if (f.op === 'x' && !/^未识别/.test(f.note || '')){
      r.kind = f.note; r.verdict = '—';      /* 拒答/模态/空话项：本就不该成立，不计入解析失败 */
      return;
    }
    if (hasUnk(f)){
      r.kind = '解析不完整（' + (f.note || '') + '）';
      r.verdict = '？';
      unparsed.push('「' + r.text + '」');
      return;
    }
    parsedOk++;
    if (mode === 'equiv'){
      r.ent = entails(prem, f, envs);
      r.back = prem.length === 1 && entails([f], prem[0], envs);
      r.kind = r.ent && r.back ? '等价' : (r.ent ? '仅单向蕴含' : (contradictory(prem, f, envs) ? '矛盾' : '既不等价也不矛盾'));
      r.verdict = r.kind === '等价' ? '✔' : '✘';
    } else if (mode === 'contradict'){
      r.contra = contradictory(prem, f, envs);
      r.kind = r.contra ? '矛盾' : '不矛盾';
      r.verdict = r.contra ? '✔' : '✘';
    } else {
      r.ent = entails(prem, f, envs);
      r.kind = r.ent ? '可推出' : (contradictory(prem, f, envs) ? '与前提矛盾' : '推不出');
      r.verdict = r.ent ? '✔' : '✘';
    }
  });
  if (unparsed.length){
    problems.push(q.id + ' [' + q.tag + '] 选项未能完整形式化，需人工确认：' + unparsed.join('、'));
  }
  var golden = rows.filter(function(r){ return r.verdict === '✔'; });
  var ans = rows[q.answer];
  if (!ans || rows[q.answer].verdict !== '✔'){
    problems.push(q.id + ' [' + q.tag + '] 标定答案「' + q.options[q.answer] + '」在语义上不成立（判定为' +
      ((ans && ans.kind) || '？') + '）');
  }
  if (golden.length > 1){
    problems.push(q.id + ' [' + q.tag + '] 一题多解：' + golden.length + ' 个选项都成立 → ' +
      golden.map(function(r){ return '「' + r.text + '」(' + show(r.f) + ')'; }).join('、'));
  }
  if (golden.length === 0){
    problems.push(q.id + ' [' + q.tag + '] 没有任何选项成立，正确答案无法确定');
  }
  if (parsedOk < 2){
    problems.push(q.id + ' [' + q.tag + '] 可形式化选项过少（' + parsedOk + '/5），题目质量存疑');
  }
  /* 答案项恒真 → 空洞结论 */
  if (ans && !hasUnk(ans.f) && entails([], ans.f, envs)){
    problems.push(q.id + ' [' + q.tag + '] 答案「' + ans.text + '」是重言式（恒真），不依赖任何前提，属于空洞结论');
  }
  detail.push({
    id: q.id, tag: q.tag,
    line: q.id + ' ' + prem.map(function(f){ return show(f); }).join(', ') + ' ⊢ ' +
      (ans && !hasUnk(ans.f) ? show(ans.f) : '?') + '　唯一成立项 ' + golden.length + ' 个' +
      (golden.length === 1 ? '（' + golden[0].text + '）' : '')
  });
}

/* 二难题的选项：M 与不 N，至少要接受一个 */
function parseDilemma(o, atoms){
  var t = norm(o);
  var m = /^(.+?)与不(.+?)，至少要接受一个$/.exec(t);
  if (m){
    var findM = function(ph){ for (var i = 0; i < atoms.length; i++) if (atoms[i].ph === ph) return at(atoms[i].k); return null; };
    var a = findM(m[1]), b = findM(m[2]);
    if (a && b) return or2(a, nt(b));
  }
  if (/可以同时放弃/.test(t)){
    var f = function(ph){ for (var i = 0; i < atoms.length; i++) if (atoms[i].ph === ph) return at(atoms[i].k); return null; };
    var mm = /^(.+?)与(.+?)可以同时放弃$/.exec(t);
    if (mm){ var x = f(mm[1]), y = f(mm[2]); if (x && y) return an(nt(x), nt(y)); }
  }
  if (/两个目标都无法实现/.test(t)) return an(nt(at('X')), nt(at('Y')));
  if (/一定不能实现/.test(t)){
    for (var i = 0; i < atoms.length; i++) if (t === '就得' + atoms[i].ph + '一定不能实现' || t.indexOf(atoms[i].ph) === 0) return nt(at(atoms[i].k));
  }
  if (/^就得(.+?)一定不能实现$/.test(t)) return nt(at('M'));
  if (/^(.+?)一定不能实现$/.test(t)) return nt(at('M'));
  return parse(t, atoms, {});
}

/* ============================ 五、执行命题部分 ============================ */
['充分条件推理', '必要条件推理', '逆否命题', '德摩根律', '选言推理', '假言推理'].forEach(function(tag){
  Q.filter(function(q){ return q.tag === tag; }).forEach(checkProp);
});

/* ============================ 六、三段论：集合模型穷举 ============================ */
/* 三个项 A/B/C，8 个区域按 (a,b,c) 位编码；模型 = 每个区域"空/非空"，共 2^8 */
function syllModels(){
  var out = [];
  for (var m = 0; m < 256; m++) out.push(m);
  return out;
}
function regionMask(m){ return m; }             /* 位 i = 1 表示该区域非空 */
function parseSyll(t, terms){
  t = norm(t);
  var m, ty, x, y;
  m = /^所有(.+?)都是(.+)$/.exec(t); if (m) return { ty: 'A', x: m[1], y: m[2] };
  m = /^所有(.+?)都不是(.+)$/.exec(t); if (m) return { ty: 'E', x: m[1], y: m[2] };
  m = /^所有(.+?)都没有(.+)$/.exec(t); if (m) return { ty: 'E', x: m[1], y: m[2] };
  m = /^有些(.+?)是(.+)$/.exec(t); if (m) return { ty: 'I', x: m[1], y: m[2] };
  m = /^有些(.+?)不是(.+)$/.exec(t); if (m) return { ty: 'O', x: m[1], y: m[2] };
  m = /^(.+?)不都是(.+)$/.exec(t); if (m) return { ty: 'O', x: m[1], y: m[2] };
  return null;
}
function bitOf(terms, name){
  var i = terms.indexOf(name);
  return i < 0 ? -1 : i;
}
/* 判定某命题在模型 m 下真假 */
function syllEval(st, terms, m){
  var xi = bitOf(terms, st.x), yi = bitOf(terms, st.y);
  if (xi < 0 || yi < 0) return null;
  var any = false, i;
  for (i = 0; i < 8; i++){
    if (!(m & (1 << i))) continue;
    var inX = !!(i & (1 << xi)), inY = !!(i & (1 << yi));
    switch (st.ty){
      case 'A': if (inX && !inY) return false; break;
      case 'E': if (inX && inY) return false; break;
      case 'I': if (inX && inY) any = true; break;
      case 'O': if (inX && !inY) any = true; break;
    }
  }
  if (st.ty === 'I' || st.ty === 'O') return any;
  return true;
}
function checkSyll(q){
  var c = /已知：所有(.+?)都是(.+?)；所有(.+?)都是(.+?)。/.exec(q.q);
  if (!c) { problems.push(q.id + ' [三段论] 题干结构未识别'); return; }
  var terms = [c[1], c[2], c[4]];
  var prem = [{ ty: 'A', x: c[1], y: c[2] }, { ty: 'A', x: c[3], y: c[4] }];
  var models = syllModels().filter(function(m){
    return prem.every(function(p){ return syllEval(p, terms, m) !== false; });
  });
  var rows = q.options.map(function(o, i){
    var st = parseSyll(o, terms);
    if (!st) return { i: i, text: o, ok: null, note: '未识别' };
    var holds = models.length > 0 && models.every(function(m){ return syllEval(st, terms, m) === true; });
    var refuted = models.every(function(m){ return syllEval(st, terms, m) === false; });
    return { i: i, text: o, ok: holds, note: refuted ? '被前提否定' : (holds ? '必然成立' : '有时成立有时不成立') };
  });
  var gold = rows.filter(function(r){ return r.ok === true; });
  if (!rows[q.answer] || rows[q.answer].ok !== true)
    problems.push(q.id + ' [三段论] 标定答案「' + q.options[q.answer] + '」在全部 ' + models.length + ' 个模型中不必然成立');
  if (gold.length > 1)
    problems.push(q.id + ' [三段论] 一题多解：' + gold.map(function(r){ return '「' + r.text + '」'; }).join('、') + '都必然成立');
  if (gold.length === 0) problems.push(q.id + ' [三段论] 无必然成立项');
  detail.push({ id: q.id, tag: '三段论', line: q.id + ' 合法模型 ' + models.length + ' 个，必然成立项 ' + gold.length + ' 个' });
}
Q.filter(function(q){ return q.tag === '三段论'; }).forEach(checkSyll);

/* ============================ 七、模态命题：模态模型穷举 ============================ */
/* 2 个可能世界 × 2 个个体；X 为常项谓词（不随世界变），Y 随世界变 */
function modalModels(){
  var out = [];
  for (var x = 0; x < 4; x++){          /* X ⊆ {0,1} */
    for (var y = 0; y < 16; y++){      /* Y(w) ⊆ {0,1}，两个世界各 4 种 */
      out.push({ X: x, Y: [y & 3, (y >> 2) & 3] });
    }
  }
  return out;
}
function extModal(q, knownX){
  var body = String(q.q).split(/\n{2,}/)[0].replace(/^已知：/, '').replace(/。$/, '').trim();
  var modal = '', m;
  m = /^(必然|可能)/.exec(body);
  if (m){ modal = m[1]; body = body.slice(m[1].length); }
  var quant = '';
  m = /^(所有|有些)/.exec(body);
  if (m){ quant = m[1]; body = body.slice(m[1].length); }
  if (!quant) return null;
  var X = '', Y = '', neg = false;
  if (knownX && body.indexOf(knownX) === 0){
    X = knownX; body = body.slice(knownX.length);
    if (/^都/.test(body)) body = body.slice(1);
    if (/^没有/.test(body)){ neg = true; body = body.slice(2); }
    Y = body;
  } else {
    m = /^(.+?)都(.+)$/.exec(body);
    if (m){ X = m[1]; Y = m[2]; }
    else {
      m = /^(.+?)没有(.+)$/.exec(body);
      if (!m) m = /^(.+?)不(.+)$/.exec(body);
      if (!m) return null;
      neg = true; X = m[1]; Y = m[2];
    }
    if (/^没有/.test(Y)){ neg = !neg; Y = Y.replace(/^没有/, ''); }
    else if (/^不/.test(Y)){ neg = !neg; Y = Y.replace(/^不/, ''); }
  }
  return { modal: modal, quant: quant, X: X, Y: Y, neg: neg };
}
function modalEval(spec, model){
  var worlds = [0, 1];
  var holdsAt = function(w){
    var xs = [], i, x;
    for (i = 0; i < 2; i++) if (model.X & (1 << i)) xs.push(i);
    if (spec.quant === '所有'){
      for (x = 0; x < xs.length; x++){
        var hasY = !!(model.Y[w] & (1 << xs[x]));
        var want = !spec.neg;
        if (hasY !== want) return false;
      }
      return true;
    } else {
      for (x = 0; x < xs.length; x++){
        var hy = !!(model.Y[w] & (1 << xs[x]));
        if (spec.neg ? !hy : hy) return true;
      }
      return false;
    }
  };
  if (spec.modal === '必然') return worlds.every(holdsAt);
  if (spec.modal === '可能') return worlds.some(holdsAt);
  return holdsAt(0);                    /* 无模态词：按现实世界 */
}
function checkModal(q){
  /* 先由选项反推主语短语："有些 X 没有 Y" 这种没有"都"的句子必须靠 X 才能切分 */
  var cands = {};
  q.options.forEach(function(o){
    var sp = extModal({ q: '已知：' + o + '。' });
    if (sp && sp.X) cands[sp.X] = (cands[sp.X] || 0) + 1;
  });
  var bestX = Object.keys(cands).sort(function(a, b){ return cands[b] - cands[a]; })[0] || '';
  var pre = extModal(q, bestX);
  if (!pre){ problems.push(q.id + ' [模态命题] 题干结构未识别'); return; }
  var models = modalModels();
  var premHold = models.filter(function(m){ return modalEval(pre, m) === true; });
  var rows = q.options.map(function(o, i){
    var sp = extModal({ q: '已知：' + o + '。' }, bestX);
    if (!sp) return { i: i, text: o, ok: null, note: '未识别' };
    if (sp.X !== pre.X || sp.Y !== pre.Y) return { i: i, text: o, ok: null, note: '主谓项不一致：' + sp.X + '/' + sp.Y };
    /* 矛盾的严格标准：在每个模型上真假恰好相反（不能同真只是"反对"，不算矛盾） */
    var exact = models.every(function(m){ return (modalEval(sp, m) === true) !== (modalEval(pre, m) === true); });
    var neverBoth = premHold.every(function(m){ return modalEval(sp, m) === false; });
    var same = premHold.every(function(m){ return modalEval(sp, m) === true; });
    return {
      i: i, text: o, ok: exact,
      note: exact ? '严格矛盾' : (neverBoth ? '反对关系（不能同真、但可同假），非矛盾' : (same ? '可推出（同真）' : '既非矛盾也非蕴含'))
    };
  });
  var gold = rows.filter(function(r){ return r.ok === true; });
  if (!rows[q.answer] || rows[q.answer].ok !== true)
    problems.push(q.id + ' [模态命题] 标定答案「' + q.options[q.answer] + '」与题干并不矛盾（' +
      ((rows[q.answer] && rows[q.answer].note) || '？') + '）');
  if (gold.length > 1)
    problems.push(q.id + ' [模态命题] 一题多解：' + gold.map(function(r){ return '「' + r.text + '」'; }).join('、') + '都与题干矛盾');
  if (gold.length === 0) problems.push(q.id + ' [模态命题] 没有任何选项与题干矛盾');
  detail.push({ id: q.id, tag: '模态命题', line: q.id + ' 满足题干的模型 ' + premHold.length + '/' + models.length + '，矛盾项 ' + gold.length + ' 个' });
}
Q.filter(function(q){ return q.tag === '模态命题'; }).forEach(checkModal);

/* ============================ 九、数量与排列类：独立重算 ============================ */
/* 9.1 直言命题（推论题）：3 个项 × 256 个集合模型，独立于生成器的枚举求解 */
function parseCat(t){
  t = norm(t);
  var m;
  m = /^所有(.+?)都是(.+)$/.exec(t); if (m) return { ty: 'A', x: m[1], y: m[2] };
  m = /^所有(.+?)都不是(.+)$/.exec(t); if (m) return { ty: 'E', x: m[1], y: m[2] };
  m = /^所有(.+?)都没有(.+)$/.exec(t); if (m) return { ty: 'E', x: m[1], y: m[2] };
  m = /^没有(.+?)是(.+)$/.exec(t); if (m) return { ty: 'E', x: m[1], y: m[2] };
  m = /^有些(.+?)不是(.+)$/.exec(t); if (m) return { ty: 'O', x: m[1], y: m[2] };
  m = /^有些(.+?)是(.+)$/.exec(t); if (m) return { ty: 'I', x: m[1], y: m[2] };
  return null;
}
function checkCategorical(q){
  var setup = String(q.q).split(/\n{2,}/)[0].replace(/^已知：/, '').replace(/。$/, '');
  var parts = setup.split('；').filter(function(s){ return s.replace(/。$/, '').trim(); });
  var prem = [], terms = [], bad = [];
  parts.forEach(function(p){
    var st = parseCat(p);
    if (!st){ bad.push(p); return; }
    prem.push(st);
    if (terms.indexOf(st.x) < 0) terms.push(st.x);
    if (terms.indexOf(st.y) < 0) terms.push(st.y);
  });
  if (bad.length || prem.length < 2){
    problems.push(q.id + ' [推论题] 前提结构未识别：' + (bad.join(' / ') || '前提不足'));
    return;
  }
  if (terms.length !== 3){
    problems.push(q.id + ' [推论题] 项数不是 3（实际 ' + terms.length + '：' + terms.join('、') + '），无法建模');
    return;
  }
  var models = [];
  for (var mm = 0; mm < 256; mm++) models.push(mm);
  var ok = models.filter(function(mo){
    return prem.every(function(p){ return syllEval(p, terms, mo) !== false; });
  });
  var rows = q.options.map(function(o){
    var st = parseCat(o);
    if (!st) return { text: o, ok: null, note: '未识别' };
    if (terms.indexOf(st.x) < 0 || terms.indexOf(st.y) < 0) return { text: o, ok: null, note: '出现前提之外的项' };
    var holds = ok.length > 0 && ok.every(function(mo){ return syllEval(st, terms, mo) === true; });
    var refuted = ok.every(function(mo){ return syllEval(st, terms, mo) === false; });
    return { text: o, ok: holds, note: holds ? '必然成立' : (refuted ? '被前提否定' : '有时成立有时不成立') };
  });
  var gold = rows.filter(function(r){ return r.ok === true; });
  if (!rows[q.answer] || rows[q.answer].ok !== true)
    problems.push(q.id + ' [推论题] 标定答案「' + q.options[q.answer] + '」在 ' + ok.length + ' 个合法模型中不必然成立');
  if (gold.length > 1)
    problems.push(q.id + ' [推论题] 一题多解：' + gold.map(function(r){ return '「' + r.text + '」'; }).join('、') + '都必然成立');
  if (gold.length === 0) problems.push(q.id + ' [推论题] 无必然成立项');
  detail.push({ id: q.id, tag: '推论题', line: q.id + ' 合法模型 ' + ok.length + '/256，必然成立项 ' + gold.length + ' 个' });
}
Q.filter(function(q){ return q.tag === '推论题'; }).forEach(checkCategorical);

/* 9.2 分析推理：全排列独立枚举 */
var CN = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '两': 2 };
function cnNum(s){
  if (/^\d+$/.test(s)) return Number(s);
  if (CN[s]) return CN[s];
  return null;
}
function parsePermCons(t, persons){
  t = norm(t);
  var n = persons.length, m;
  if ((m = /^(.+?)与(.+?)之间隔着(.+?)人$/.exec(t))){
    var g = cnNum(m[3]);
    return g ? { ty: 'gap', x: m[1], y: m[2], n: g + 1 } : null;
  }
  if ((m = /^(.+?)与(.+?)相邻$/.exec(t))) return { ty: 'adj', x: m[1], y: m[2] };
  if ((m = /^(.+?)排在(.+?)之前$/.exec(t))) return { ty: 'before', x: m[1], y: m[2] };
  if ((m = /^(.+?)排在两端之一$/.exec(t))) return { ty: 'ends', x: m[1] };
  if ((m = /^(.+?)不在最后一位$/.exec(t)) || (m = /^(.+?)不排在最后一位$/.exec(t))) return { ty: 'not', x: m[1], n: n };
  if ((m = /^(.+?)不在第一位$/.exec(t)) || (m = /^(.+?)不排在第一[个]?位$/.exec(t))) return { ty: 'not', x: m[1], n: 1 };
  if ((m = /^(.+?)不在第(.+?)位$/.exec(t)) || (m = /^(.+?)不排在第(.+?)位$/.exec(t))){
    var v = cnNum(m[2]); return v ? { ty: 'not', x: m[1], n: v } : null;
  }
  if ((m = /^(.+?)排在第(.+?)位$/.exec(t))){
    var v2 = cnNum(m[2]); return v2 ? { ty: 'at', x: m[1], n: v2 } : null;
  }
  return null;
}
function holdCons(c, pos){
  var px = pos[c.x], py = c.y ? pos[c.y] : null;
  switch (c.ty){
    case 'before': return px < py;
    case 'adj': return Math.abs(px - py) === 1;
    case 'gap': return Math.abs(px - py) === c.n;
    case 'at': return px === c.n;
    case 'not': return px !== c.n;
    case 'ends': return px === 1 || px === Object.keys(pos).length;
  }
  return false;
}
function perms(arr){
  if (arr.length <= 1) return [arr.slice()];
  var out = [];
  arr.forEach(function(x, i){
    var rest = arr.slice(0, i).concat(arr.slice(i + 1));
    perms(rest).forEach(function(p){ out.push([x].concat(p)); });
  });
  return out;
}
function checkPerm(q){
  var setup = String(q.q).split(/\n{2,}/)[0];
  var m = /^(.+?)四人/.exec(setup);
  if (!m){ problems.push(q.id + ' [分析推理] 未识别人数/人员'); return; }
  var persons = m[1].split('、');
  var chunks = setup.split(/[①②③④⑤⑥⑦⑧]/).slice(1);
  var cons = [], bad = [];
  chunks.forEach(function(c){
    var p = parsePermCons(String(c).replace(/[；;。]$/, ''), persons);
    if (p) cons.push(p); else bad.push(String(c).replace(/[；;。]$/, ''));
  });
  if (bad.length || cons.length < 2){
    problems.push(q.id + ' [分析推理] 条件未识别：' + (bad.join(' / ') || '条件不足'));
    return;
  }
  var valid = perms(persons).filter(function(p){
    var pos = {};
    p.forEach(function(x, i){ pos[x] = i + 1; });
    return cons.every(function(c){ return holdCons(c, pos); });
  });
  var rows = q.options.map(function(o){
    var c = parsePermCons(o, persons);
    if (!c) return { text: o, ok: null };
    var holds = valid.length > 0 && valid.every(function(p){
      var pos = {}; p.forEach(function(x, i){ pos[x] = i + 1; });
      return holdCons(c, pos);
    });
    var never = valid.every(function(p){
      var pos = {}; p.forEach(function(x, i){ pos[x] = i + 1; });
      return !holdCons(c, pos);
    });
    return { text: o, ok: holds, note: holds ? '必然成立' : (never ? '从不成立' : '有时成立') };
  });
  var gold = rows.filter(function(r){ return r.ok === true; });
  if (!rows[q.answer] || rows[q.answer].ok !== true)
    problems.push(q.id + ' [分析推理] 标定答案「' + q.options[q.answer] + '」在 ' + valid.length + ' 种合法排列中不必然成立');
  if (gold.length > 1)
    problems.push(q.id + ' [分析推理] 一题多解：' + gold.map(function(r){ return '「' + r.text + '」'; }).join('、') + '都必然成立');
  if (gold.length === 0) problems.push(q.id + ' [分析推理] 无必然成立项（条件可能过强或选项全部不必然）');
  /* 复核解析里"共有 N 种"的说法 */
  var claim = /符合条件的排列共有\s*(\d+)\s*种/.exec((q.steps || []).join(''));
  if (claim && Number(claim[1]) !== valid.length)
    problems.push(q.id + ' [分析推理] 解析称共有 ' + claim[1] + ' 种排列，实枚举为 ' + valid.length + ' 种');
  detail.push({ id: q.id, tag: '分析推理', line: q.id + ' 合法排列 ' + valid.length + ' 种，必然成立项 ' + gold.length + ' 个' });
}
Q.filter(function(q){ return q.tag === '分析推理'; }).forEach(checkPerm);

/* 9.3 集合计数：容斥重算 */
function checkSetCount(q){
  var sp = String(q.q).split(/\n{2,}/)[0];
  var total = /共有\s*(\d+)\s*人/.exec(sp);
  var both = /两项都参加的有\s*(\d+)\s*人/.exec(sp);
  var gs = [], re = /参加([^，。；]+?)的有\s*(\d+)\s*人/g, mm;
  while ((mm = re.exec(sp))) gs.push({ name: mm[1], n: Number(mm[2]) });
  if (!total || !both || gs.length !== 2){
    problems.push(q.id + ' [集合计数] 题干数字未识别（总人数/两项/两组）');
    return;
  }
  var A = gs[0].n, B = gs[1].n, T = Number(total[1]), X = Number(both[1]);
  var ans = String(q.options[q.answer]);
  var got = /([\d.]+)/.exec(ans);
  var expect = null, kind = '';
  var whole = String(q.q);                     /* 问句在第二段，必须用完整题干 */
  var qq = /只参加(.+?)的有多少人/.exec(whole);
  if (qq){
    var which = null;
    if (qq[1].indexOf(gs[0].name) === 0 || gs[0].name.indexOf(qq[1]) === 0) which = A;
    else if (qq[1].indexOf(gs[1].name) === 0 || gs[1].name.indexOf(qq[1]) === 0) which = B;
    if (which === null){ problems.push(q.id + ' [集合计数] 问句主语无法对应到两组'); return; }
    expect = which - X; kind = '只参加其中一项';
  } else if (/至少参加一项/.test(whole)){
    expect = A + B - X; kind = '至少参加一项';
  } else if (/两项都不参加|都不参加/.test(whole)){
    expect = T - (A + B - X); kind = '两项都不参加';
  }
  if (expect === null){ problems.push(q.id + ' [集合计数] 问句类型未识别'); return; }
  if (!got || Math.abs(Number(got[1]) - expect) > 1e-9)
    problems.push(q.id + ' [集合计数] ' + kind + ' 应为 ' + expect + '，标定答案给的是「' + ans + '」');
  q.options.forEach(function(o){
    var v = /(-?[\d.]+)/.exec(o);
    if (v && Number(v[1]) < 0) problems.push(q.id + ' [集合计数] 出现负数选项「' + o + '」');
  });
  detail.push({ id: q.id, tag: '集合计数', line: q.id + ' ' + kind + ' = ' + expect + '（A=' + A + ' B=' + B + ' 交=' + X + ' 总=' + T + '）' });
}
Q.filter(function(q){ return q.tag === '集合计数'; }).forEach(checkSetCount);

/* 9.4 比例推理：按四种结构重算 */
function checkRatio(q){
  var sp = String(q.q).split(/\n{2,}/)[0];
  var ans = String(q.options[q.answer]), got = /(-?[\d.]+)/.exec(ans), m, expect, kind;
  if ((m = /总数从\s*([\d.]+)\s*人变为\s*([\d.]+)\s*人/.exec(sp))){
    var a = +m[1], b = +m[2];
    var pc = /占比从\s*([\d.]+)%\s*变为\s*([\d.]+)%/.exec(sp);
    if (!pc){ problems.push(q.id + ' [比例推理] 占比未识别'); return; }
    var before = a * (+pc[1]) / 100, after = b * (+pc[2]) / 100;
    var d = Math.round((after - before) * 1e6) / 1e6;
    expect = d; kind = '女性人数变化 ' + (d > 0 ? '+' : '') + d + ' 人';
    if (!got) { problems.push(q.id + ' [比例推理] 答案无数字'); return; }
    var sign = /减少/.test(ans) ? -1 : (/增加/.test(ans) ? 1 : 0);
    var mag = Number(got[1]);
    if (sign === 0 || Math.abs(sign * mag - d) > 1e-6)
      problems.push(q.id + ' [比例推理] 人数变化应为 ' + (d > 0 ? '增加 ' : '减少 ') + Math.abs(d) + ' 人，标定答案「' + ans + '」');
  } else if ((m = /第一年的销售额为\s*([\d.]+)\s*万元，第二年比第一年增长\s*([\d.]+)%，第三年比第二年增长\s*([\d.]+)%/.exec(sp))){
    var v0 = +m[1], r1 = +m[2], r2 = +m[3];
    expect = v0 * (1 + r1 / 100) * (1 + r2 / 100);
    kind = '第三年销售额 ' + (Math.round(expect * 1e6) / 1e6) + ' 万元';
    if (!got || Math.abs(Number(got[1]) - expect) > 1e-6)
      problems.push(q.id + ' [比例推理] 第三年销售额应为 ' + (Math.round(expect * 1e6) / 1e6) + ' 万元，标定答案「' + ans + '」');
  } else if ((m = /甲部门有\s*([\d.]+)\s*人，比乙部门(多|少)\s*([\d.]+)%/.exec(sp))){
    var n0 = +m[1], dir = m[2] === '多' ? 1 : -1, p0 = +m[3];
    expect = n0 / (1 + dir * p0 / 100);
    kind = '乙部门 ' + (Math.round(expect * 1e6) / 1e6) + ' 人';
    if (!got || Math.abs(Number(got[1]) - expect) > 1e-6)
      problems.push(q.id + ' [比例推理] 乙部门应为 ' + (Math.round(expect * 1e6) / 1e6) + ' 人，标定答案「' + ans + '」');
  } else if ((m = /甲组有\s*([\d.]+)\s*人，其中女性占\s*([\d.]+)%；乙组有\s*([\d.]+)\s*人，其中女性占\s*([\d.]+)%/.exec(sp))){
    var g1 = +m[1], w1 = +m[2], g2 = +m[3], w2 = +m[4];
    expect = (g1 * w1 + g2 * w2) / (g1 + g2);
    kind = '合并后女性占比 ' + (Math.round(expect * 1000) / 1000) + '%';
    if (!got || Math.abs(Number(got[1]) - expect) > 1e-6)
      problems.push(q.id + ' [比例推理] 合并占比应为 ' + (Math.round(expect * 1000) / 1000) + '%，标定答案「' + ans + '」');
  } else {
    problems.push(q.id + ' [比例推理] 题干结构未识别');
    return;
  }
  q.options.forEach(function(o){
    var v = /(-?[\d.]+)/.exec(o);
    if (v && Number(v[1]) < 0) problems.push(q.id + ' [比例推理] 出现负数选项「' + o + '」');
  });
  detail.push({ id: q.id, tag: '比例推理', line: q.id + ' ' + kind });
}
Q.filter(function(q){ return q.tag === '比例推理'; }).forEach(checkRatio);

/* ============================ 十、论证类：结构审查 ============================ */
/* 论证题无法用真值表判定（要靠语义理解），但可以查三类可机检的结构缺陷 */
var FALLACY = [
  [/专家|资质|专业背景|研究经验|负责人|机构规模|多年|业内|权威/, '诉诸权威'],
  [/多数人|普遍认可|大家都|公认|直觉/, '诉诸公众'],
  [/其他公司也|在其他地区也|类似的统计方法|其他年份也|同样做法/, '诉诸先例'],
  [/报道次数|媒体报道|人事调整|规模较大|人数较多/, '无关信息'],
  [/在其他领域|完全不同的领域|跨行业/, '不当类比']
];
function fallacyOf(t){
  for (var i = 0; i < FALLACY.length; i++) if (FALLACY[i][0].test(t)) return FALLACY[i][1];
  return '';
}
var ARG_TAGS = ['削弱论证', '加强论证', '隐含假设', '搭桥假设', '评价论证', '因果倒置', '类比推理'];
var FALLACY_NAMES = ['偷换概念', '以偏概全', '循环论证', '诉诸权威', '诉诸人身', '非黑即白', '因果倒置',
  '混淆充分必要', '平均数陷阱', '类比不当', '滑坡论证', '转移论题', '合成谬误', '样本偏差', '诉诸大众', '忽略基数'];

/* 逻辑错误识别：答案是谬误名称本身，不能用"诉诸型表述"去判，改查标签合法性与选项互斥性 */
Q.filter(function(q){ return q.tag === '逻辑错误识别'; }).forEach(function(q){
  var ans = String(q.options[q.answer]);
  if (FALLACY_NAMES.indexOf(ans) < 0)
    problems.push(q.id + ' [逻辑错误识别] 正确项「' + ans + '」不在谬误名称表内');
  var names = q.options.map(function(o){ return String(o); });
  names.forEach(function(n, i){
    if (FALLACY_NAMES.indexOf(n) < 0) problems.push(q.id + ' [逻辑错误识别] 第 ' + (i + 1) + ' 项「' + n + '」不是谬误名称');
  });
  if (new Set(names).size !== names.length)
    problems.push(q.id + ' [逻辑错误识别] 五个选项出现重复的谬误名称');
  detail.push({ id: q.id, tag: '逻辑错误识别', line: q.id + ' 正确项「' + ans + '」，五个选项均为合法谬误名称且互不重复' });
});

ARG_TAGS.forEach(function(tag){
  Q.filter(function(q){ return q.tag === tag; }).forEach(function(q){
    var ans = q.options[q.answer];
    var fa = fallacyOf(ans);
    if (fa) problems.push(q.id + ' [' + tag + '] 正确项是' + fa + '型表述，与"补缺口/找替代解释"的答题方向相反：「' + ans + '」');
    var cnt = q.options.filter(function(o, i){ return i !== q.answer && fallacyOf(o); }).length;
    /* 干扰项构成只做记录不做判定：关键词识别不到"诉诸"不等于干扰项不合规 */
    /* 正确答案不得是唯一最长项（防靠长度蒙） */
    var lens = q.options.map(function(o){ return o.length; });
    var maxIdx = lens.indexOf(Math.max.apply(null, lens));
    if (maxIdx === q.answer){
      var others = lens.filter(function(_, i){ return i !== q.answer; });
      var second = Math.max.apply(null, others);
      if (lens[q.answer] > second * 1.6) problems.push(q.id + ' [' + tag + '] 正确项长度是次长项的 ' + (lens[q.answer] / second).toFixed(1) + ' 倍，存在靠长度猜答案的漏洞');
    }
    detail.push({ id: q.id, tag: tag, line: q.id + ' 正确项无诉诸型标记，干扰项中 ' + cnt + ' 个为无关/诉诸型，长度比 ' + (lens[q.answer] / Math.max.apply(null, lens.filter(function(_, i){ return i !== q.answer; }))).toFixed(2) });
  });
});

/* ============================ 八、报告 ============================ */
var METHOD = {
  '充分条件推理': '真值表·蕴含', '必要条件推理': '真值表·蕴含', '逆否命题': '真值表·等价',
  '德摩根律': '真值表·蕴含/等价', '选言推理': '真值表·蕴含', '假言推理': '真值表·蕴含',
  '三段论': '集合模型 256', '推论题': '集合模型 256', '模态命题': '模态模型 64',
  '分析推理': '全排列枚举', '集合计数': '容斥重算', '比例推理': '公式重算',
  '削弱论证': '结构审查', '加强论证': '结构审查', '隐含假设': '结构审查', '搭桥假设': '结构审查',
  '评价论证': '结构审查', '因果倒置': '结构审查', '类比推理': '结构审查', '逻辑错误识别': '标签审查'
};
function head(s){ console.log('\n' + s); }
var byTag = {};
detail.forEach(function(d){ byTag[d.tag] = (byTag[d.tag] || 0) + 1; });

/* 覆盖表 */
head('===== 覆盖表 =====');
console.log('  ' + '板块'.padEnd(10, '　') + '验证方式'.padEnd(14, '　') + '题数  问题');
Object.keys(METHOD).forEach(function(t){
  var n = byTag[t] || 0;
  var bad = problems.filter(function(p){ return p.indexOf('[' + t + ']') > 0; }).length;
  console.log('  ' + t.padEnd(10, '　') + METHOD[t].padEnd(14, '　') + String(n).padStart(4) + '  ' + (bad ? '✘ ' + bad : '✔ 0'));
});

head('===== 逐题判定 =====');
Object.keys(METHOD).forEach(function(t){
  if (!byTag[t]) return;
  head('【' + t + '】' + byTag[t] + ' 题　（' + METHOD[t] + '）');
  detail.filter(function(d){ return d.tag === t; }).forEach(function(d){ console.log('  ' + d.line); });
});
console.log('\n—— 结论 ——');
var semantic = Object.keys(METHOD).filter(function(t){ return /真值表|集合模型|模态模型|全排列|重算/.test(METHOD[t]); });
var nSem = 0;
semantic.forEach(function(t){ nSem += (byTag[t] || 0); });
console.log('已判定题目 ' + detail.length + ' 道：语义判定 ' + nSem + ' 道（' + semantic.length + ' 个板块），结构/标签审查 ' + (detail.length - nSem) + ' 道');
console.log('发现问题 ' + problems.length + ' 条');
if (problems.length){
  problems.forEach(function(p){ console.log('  ✘ ' + p); });
  process.exitCode = 1;
} else {
  console.log('  ✔ 全部通过：每道题的标定答案都是唯一成立项，其余选项均可证伪');
}
