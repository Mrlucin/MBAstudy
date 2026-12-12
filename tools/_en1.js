/* 英语二题库·全量重写（每题题干唯一、语法正确、逐项错因） */
var EN = [];
/* 支持三种写法：①已按选项位置对齐的 5 项 ②首项占位的 5 项 ③仅 4 条错因 */
function Q(t, q, o, a, s, p, w){
  var why = [], k = 0;
  if (w.length === 5 && w[a] === ''){
    why = w.slice();
  } else if (w.length === 5 && w[0] === '' && a !== 0){
    var rest = w.slice(1);
    o.forEach(function(_, i){ why.push(i === a ? '' : (rest[k++] || '')); });
  } else {
    o.forEach(function(_, i){ why.push(i === a ? '' : (w[k++] || '')); });
  }
  EN.push({ tag: t, q: q, options: o, answer: a, steps: s, point: p, why: why });
}

/* ===================== 1. 动词时态（18 题） ===================== */
Q('动词时态', 'She ___ to Paris last summer and stayed there for a month.',
  ['has gone', 'went', 'goes', 'will go', 'had gone'], 1,
  ['时间状语 last summer 指向明确的过去时间点，谓语用一般过去时 went。',
   '现在完成时 has gone 不能与 last summer 这种明确的过去时间连用。'],
  '看到 last/ago/in 1990 这类明确的过去时间，直接用一般过去时，不要用现在完成时。',
  ['', '现在完成时不能搭配明确的过去时间状语 last summer。', '一般现在时表示习惯或事实，与去年发生的事不符。', '将来时与 last summer 的过去时间矛盾。', '过去完成时要求有"过去的过去"作为参照，这里没有。']);

Q('动词时态', 'I ___ him since we graduated from college.',
  ['didn\'t see', 'haven\'t seen', 'don\'t see', 'hadn\'t seen', 'am not seeing'], 1,
  ['since 引导的时间从句表示"从那时到现在"，主句用现在完成时。',
   'haven\'t seen 表示从毕业到现在一直没见到，与 since 完全匹配。'],
  'since + 过去时间点，主句用现在完成时：表示从那时持续到现在的状态。',
  ['', '一般过去时只说他当时没见，不能表达"至今没见"。', '一般现在时表习惯，无法表达持续时间。', '过去完成时需要另一个过去时间点作参照，此处没有。', '现在进行时不能这样表达长期未见的持续状态。']);

Q('动词时态', 'By the time the police arrived, the thief ___.',
  ['escaped', 'has escaped', 'had escaped', 'was escaping', 'escapes'], 2,
  ['By the time + 一般过去时，主句表示更早发生的动作，用过去完成时。',
   '小偷逃跑发生在警察到达之前，即"过去的过去"，用 had escaped。'],
  'By the time 句型里，先发生的动作用过去完成时，后发生的用一般过去时。',
  ['', '一般过去时无法体现逃跑发生在到达之前。', '现在完成时以现在为参照，与全句过去语境冲突。', '过去进行时强调当时正在逃，与"已经逃走了"的语义不符。', '一般现在时与过去语境矛盾。']);

Q('动词时态', 'Look! The baby ___ soundly in the cradle.',
  ['sleeps', 'is sleeping', 'slept', 'has slept', 'will sleep'], 1,
  ['Look! 提示此刻正在发生，用现在进行时。',
   'is sleeping 表示说话时宝宝正在熟睡。'],
  'Look! / Listen! / now 这类提示词出现，基本就是现在进行时的信号。',
  ['', '一般现在时表习惯，不能表达"此刻正在"。', '一般过去时与 Look! 的当下语境矛盾。', '现在完成时强调已完成，与"正在睡"不符。', '将来时与此刻的观察矛盾。']);

Q('动词时态', 'Water ___ at 100 degrees Celsius under standard pressure.',
  ['is boiling', 'boils', 'boiled', 'has boiled', 'will boil'], 1,
  ['客观真理、自然规律用一般现在时。',
   'boils 表示水在标准气压下的固定沸点这一事实。'],
  '客观真理、科学事实一律用一般现在时，不受句子时间影响。',
  ['', '现在进行时表示正在沸腾的某一刻，不能表达普遍规律。', '一般过去时会让人误以为只在过去成立。', '现在完成时强调已完成，与恒常规律不符。', '将来时把规律说成了将来的事。']);

Q('动词时态', 'This time next week, we ___ on the beach in Sanya.',
  ['lie', 'will lie', 'will be lying', 'are lying', 'have lain'], 2,
  ['This time next week 指将来某一时刻，强调那时正在进行，用将来进行时。',
   'will be lying 表示下周此刻正躺在沙滩上。'],
  '将来某一时刻"正在做某事"，用将来进行时 will be doing。',
  ['', '一般现在时无法指向将来的具体时刻。', '一般将来时只说会发生，没有"那一刻正在"的含义。', '现在进行时不能用于下周的时间点。', '现在完成时与将来时间状语冲突。']);

Q('动词时态', 'He ___ in this company for ten years by the end of last month.',
  ['worked', 'has worked', 'had worked', 'was working', 'works'], 2,
  ['by the end of last month 是过去的时间点，动作在那之前已完成，用过去完成时。',
   'had worked 表示到去年月底为止已工作了十年。'],
  'by the end of + 过去时间，主句用过去完成时；by the end of + 将来时间则用将来完成时。',
  ['', '一般过去时不能表达"到某过去时点为止已完成"。', '现在完成时以现在为参照，与去年月底冲突。', '过去进行时强调当时正在工作，不符合"累计十年"的语义。', '一般现在时与过去时间状语矛盾。']);

Q('动词时态', 'While I ___ the dishes, the telephone rang.',
  ['washed', 'was washing', 'am washing', 'have washed', 'wash'], 1,
  ['While 引导的从句表示过去某段时间正在进行的动作，用过去进行时。',
   'was washing 与主句 rang 形成"正在洗碗时电话响了"的典型搭配。'],
  'while 强调"在……的过程中"，从句用进行时；when 可接短暂动作。',
  ['', '一般过去时表示洗完了，无法体现"正在洗"的背景。', '现在进行时与过去的主句 rang 时态不一致。', '现在完成时与过去语境冲突。', '一般现在时不能描述过去正在进行的动作。']);

Q('动词时态', 'She ___ three novels since she moved to London.',
  ['wrote', 'has written', 'writes', 'had written', 'is writing'], 1,
  ['since 引导过去时间点，主句用现在完成时，表示从那时到现在的累计。',
   'has written 表示搬去伦敦后至今已写了三部小说。'],
  'since + 过去时间/从句，主句固定用现在完成时。',
  ['', '一般过去时无法表达"至今已写出三部"的持续结果。', '一般现在时表习惯，不符合累计语义。', '过去完成时需要另一个过去参照点。', '现在进行时表示正在写，与"已完成三部"矛盾。']);

Q('动词时态', 'Don\'t worry. I ___ you as soon as I get the result.',
  ['call', 'am calling', 'will call', 'called', 'have called'], 2,
  ['as soon as 引导时间状语从句，从句用一般现在时表将来，主句用一般将来时。',
   'will call 表示拿到结果后就给你打电话。'],
  '时间/条件状语从句中"主将从现"：从句一般现在时，主句将来时。',
  ['', '从句用现在时，主句若也用现在时就没有将来含义了。', '现在进行时表正在打，与"拿到结果后"的未来安排不符。', '一般过去时与 Don\'t worry 的将来语境矛盾。', '现在完成时不能表达将来才发生的动作。']);

Q('动词时态', 'It ___ for three days before it finally stopped.',
  ['rained', 'has rained', 'had been raining', 'was raining', 'rains'], 2,
  ['before it finally stopped 给出过去参照点，此前持续三天的动作，用过去完成进行时。',
   'had been raining 强调在停下来之前一直下了三天。'],
  '过去完成进行时 had been doing：表示到某个过去时间点为止一直在做的事。',
  ['', '一般过去时无法体现"持续三天"的过程。', '现在完成时以现在为参照，与 stopped 冲突。', '过去进行时只说当时正在下，没有"累计三天"的含义。', '一般现在时与过去语境矛盾。']);

Q('动词时态', 'The meeting ___ at nine o\'clock tomorrow, so please be on time.',
  ['begin', 'begins', 'began', 'has begun', 'is begun'], 1,
  ['按日程表、时刻表安排的将来事件，用一般现在时表示。',
   'begins 与 tomorrow 搭配，表示"明天九点开始"这一既定安排。'],
  '日程表式的将来（会议、列车、航班）常用一般现在时，比 will 更正式。',
  ['', '主语 The meeting 是第三人称单数，动词不能省 -s。', '一般过去时与 tomorrow 矛盾。', '现在完成时不能用于明天的安排。', 'begin 是不及物动词，会议"开始"不用被动。']);

Q('动词时态', 'I ___ to the science museum twice this month.',
  ['went', 'have been', 'go', 'had been', 'am going'], 1,
  ['this month 尚未结束，表示到目前为止的累计次数，用现在完成时。',
   'have been 表示这个月内去过两次。'],
  'this week/month/year 这类"尚未结束的时间段"配现在完成时，表示累计。',
  ['', '一般过去时把 this month 当成了已结束的时间。', '一般现在时无法表达"已经去过两次"。', '过去完成时需要过去参照点，此处没有。', '现在进行时表示正在去，与"去过两次"不符。']);

Q('动词时态', 'When I entered the room, he ___ a letter at his desk.',
  ['writes', 'wrote', 'was writing', 'has written', 'had written'], 2,
  ['entered 是过去瞬间动作，其时正在进行的动作用过去进行时。',
   'was writing 与 entered 构成"我进屋时他正在写信"的典型结构。'],
  '过去瞬间动作打断/伴随的背景动作，用过去进行时 was doing。',
  ['', '一般现在时与过去语境矛盾。', '一般过去时表示写完，失去了"正在写"的背景感。', '现在完成时与过去时态不搭。', '过去完成时表示更早完成，与"正在写"的语义不符。']);

Q('动词时态', 'By next December, they ___ married for twenty years.',
  ['are', 'have been', 'will have been', 'will be', 'had been'], 2,
  ['by next December 是将来时间点，到那时为止已持续二十年，用将来完成时。',
   'will have been 表示到明年十二月就结婚满二十年了。'],
  'by + 将来时间 → 将来完成时 will have done；by + 过去时间 → 过去完成时。',
  ['', '一般现在时无法指向将来。', '现在完成时以现在为参照，与明年十二月冲突。', '一般将来时只说将来已婚，没有"到那时累计二十年"的含义。', '过去完成时与将来时间状语矛盾。']);

Q('动词时态', 'He ___ his homework before his mother came home.',
  ['finished', 'has finished', 'had finished', 'was finishing', 'finishes'], 2,
  ['came home 是过去动作，作业在那之前已完成，用过去完成时。',
   'had finished 表示妈妈回家前他就写完了。'],
  '两个过去动作有先后：先发生的用过去完成时，后发生的用一般过去时。',
  ['', '一般过去时无法体现先后顺序。', '现在完成时与过去语境冲突。', '过去进行时表示正在写，与"已写完"矛盾。', '一般现在时与过去语境矛盾。']);

Q('动词时态', '— Have you ever been to Japan? — Yes, I ___ there three years ago.',
  ['have gone', 'went', 'have been', 'go', 'had gone'], 1,
  ['问句用现在完成时问经历，答句有明确的过去时间 three years ago，用一般过去时。',
   'went 与 three years ago 精确对应。'],
  '有具体的过去时间状语时，只能用一般过去时，即使问句用的是现在完成时。',
  ['', 'have gone 表示"去了还没回来"，且不能与 three years ago 连用。', '现在完成时与 three years ago 明确冲突。', '一般现在时与过去时间矛盾。', '过去完成时缺少过去参照点。']);

Q('动词时态', 'She ___ as a teacher since 2015.',
  ['works', 'worked', 'has worked', 'had worked', 'is working'], 2,
  ['since 2015 表示从那时延续到现在，主句用现在完成时。',
   'has worked 表示 2015 年至今一直当老师。'],
  'since + 具体年份，主句用现在完成时，表示持续到现在的职业或状态。',
  ['', '一般现在时只能说她现在当老师，不能表达从 2015 年延续至今。', '一般过去时暗示已不当了，与 since 冲突。', '过去完成时需要过去的参照点。', '现在进行时暗示临时状态，与长期职业不符。']);

/* ===================== 2. 定语从句（18 题） ===================== */
Q('定语从句', 'The book ___ I bought yesterday is very interesting.',
  ['who', 'which', 'whose', 'where', 'when'], 1,
  ['先行词 the book 指物，在从句中作 bought 的宾语，用 which 或 that。',
   '本句用 which 引导，指代 the book。'],
  '定语从句选关系词：先看先行词指人还是指物，再看它在从句里作什么成分。',
  ['先行词是物，不能用 who。', '', 'whose 表示所属关系，这里不涉及"谁的书"。', 'where 在从句中作地点状语，本句缺宾语。', 'when 作时间状语，本句缺宾语。']);

Q('定语从句', 'The man ___ is standing at the door is our new teacher.',
  ['which', 'who', 'whose', 'whom', 'where'], 1,
  ['先行词 the man 指人，在从句中作主语，用 who（或 that）。',
   'who is standing 是"正站在门口的那个人"。'],
  '关系代词作主语时不能省略，指人用 who/that。',
  ['指人不能用 which。', '', 'whose 后要接名词表示所属，此处直接接动词。', 'whom 只能作宾语，不能作主语。', 'where 不能指人。']);

Q('定语从句', 'This is the house ___ we lived in last year.',
  ['where', 'which', 'when', 'who', 'whose'], 1,
  ['从句 we lived in ___ 缺介词 in 的宾语，先行词指物，用 which。',
   'which 指代 the house，作 in 的宾语。'],
  '注意 in 后面必须有宾语：有介词时要用 which/whom，不能用 where。',
  ['从句已有介词 in，不缺状语，where 会造成重复。', '', 'when 指时间，先行词是房子。', '指物不能用 who。', 'whose 表所属，此处不适用。']);

Q('定语从句', 'I still remember the day ___ we first met in Beijing.',
  ['which', 'when', 'that', 'where', 'who'], 1,
  ['先行词 the day 表时间，在从句中作时间状语，用 when。',
   'when we first met 相当于 on which we first met。'],
  '先行词是 time/day/year/moment，且从句不缺主宾时，用关系副词 when。',
  ['which 作宾语，但从句 we met 不缺宾语。', '', 'that 不能单独充当时间状语。', 'where 指地点，先行词是时间。', '指人不能用 who。']);

Q('定语从句', 'This is the reason ___ he was late for the meeting.',
  ['which', 'why', 'when', 'where', 'who'], 1,
  ['先行词 the reason 表原因，在从句中作原因状语，用 why。',
   'why he was late 相当于 for which he was late。'],
  'reason 后面的定语从句用 why 引导，相当于 for which。',
  ['which 前需要介词 for 才能表原因。', '', 'when 指时间，不表原因。', 'where 指地点。', 'who 指人。']);

Q('定语从句', 'The girl ___ father is a famous doctor studies very hard.',
  ['who', 'whose', 'whom', 'which', 'that'], 1,
  ['从句缺"她的"这一所属关系，先行词指人，用 whose。',
   'whose father 表示"那个女孩的父亲"。'],
  '表示"……的"这一所属关系时用 whose，后面直接跟名词。',
  ['who 后面不能直接接名词 father。', '', 'whom 作宾语，不能表所属。', '先行词指人，不用 which。', 'that 不能表所属关系。']);

Q('定语从句', 'He is the only person ___ can solve this difficult problem.',
  ['which', 'who', 'that', 'whose', 'whom'], 2,
  ['先行词被 the only 修饰时，关系代词习惯用 that。',
   'that can solve 指"唯一能解决这个问题的人"。'],
  '先行词被 the only / the very / 最高级 / 序数词修饰时，关系代词用 that。',
  ['指人不能用 which。', 'who 在语法上可接受，但 the only 修饰时习惯用 that，考试按此判分。', '', 'whose 不能作主语。', 'whom 只能作宾语。']);

Q('定语从句', 'This is the best film ___ I have ever seen.',
  ['which', 'who', 'that', 'what', 'whose'], 2,
  ['先行词被最高级 the best 修饰，关系代词用 that。',
   'that I have ever seen 修饰 the best film。'],
  '最高级、序数词、the only 修饰先行词时，关系代词一律优先用 that。',
  ['最高级修饰先行词时习惯用 that。', '先行词是物，不用 who。', '', 'what 不能引导定语从句。', 'whose 表所属，不适用。']);

Q('定语从句', 'All ___ glitters is not gold.',
  ['which', 'that', 'what', 'who', 'whose'], 1,
  ['先行词 all 是不定代词，关系代词用 that。',
   'that glitters 修饰 all，是谚语"闪光的不都是金子"。'],
  '先行词是 all / everything / nothing / anything 等不定代词时，用 that。',
  ['不定代词作先行词时不用 which。', '', 'what 本身就包含先行词，不能再有 all。', 'all 指物，不用 who。', 'whose 不适用。']);

Q('定语从句', 'Do you know the man ___ we met at the railway station?',
  ['which', 'whom', 'whose', 'what', 'when'], 1,
  ['先行词 the man 指人，在从句中作 met 的宾语，用 whom（或 who/that）。',
   'whom we met 是"我们在车站遇到的那个人"。'],
  '关系代词作宾语、先行词指人时用 whom，口语中也可用 who/that。',
  ['指人不能用 which。', '', 'whose 表所属，此处不缺名词。', 'what 不能引导定语从句。', 'when 指时间。']);

Q('定语从句', 'The city ___ I visited last year has changed a lot.',
  ['where', 'which', 'when', 'who', 'whose'], 1,
  ['从句 visited 缺宾语，先行词 the city 指物，用 which。',
   'which I visited 中 which 作 visited 的宾语。'],
  '判断用 which 还是 where：从句缺宾语用 which，缺地点状语才用 where。',
  ['从句缺宾语，不缺少地点状语，用 where 会没有宾语。', '', 'when 指时间。', '指物不能用 who。', 'whose 不适用。']);

Q('定语从句', 'Beijing, ___ is the capital of China, has a long history.',
  ['that', 'which', 'where', 'who', 'whose'], 1,
  ['逗号隔开的是非限制性定语从句，不能用 that，指物用 which。',
   'which 指代 Beijing，补充说明它是首都。'],
  '非限制性定语从句（有逗号）不能用 that，指物只能用 which。',
  ['非限制性定语从句中 that 不能使用。', '', '从句缺主语，where 不能作主语。', '先行词是城市，不用 who。', 'whose 后要接名词。']);

Q('定语从句', 'He has two sons, both of ___ are doctors.',
  ['them', 'whom', 'which', 'who', 'that'], 1,
  ['"both of + 关系代词"引导非限制性定语从句，指人用 whom。',
   'both of whom are doctors 补充说明两个儿子都是医生。'],
  '介词 + 关系代词结构中，指人用 whom，指物用 which。',
  ['them 是代词，不能引导从句，会造成两个独立句子缺连接。', '', '先行词是两个儿子，指人不用 which。', 'of 后面要用宾格 whom，不能用主格 who。', 'that 不能紧跟在介词后。']);

Q('定语从句', 'The room ___ window faces south is bright and warm.',
  ['which', 'whose', 'that', 'where', 'who'], 1,
  ['从句缺"房间的"这一所属关系，用 whose 修饰 window。',
   'whose window faces south 表示"窗户朝南的那个房间"。'],
  'whose 在定语从句中作定语，后面直接跟名词，可指人也可指物。',
  ['which 后面不能直接接名词 window。', '', 'that 不能表所属。', 'where 后不能接名词。', '先行词是房间，不用 who。']);

Q('定语从句', 'There is nothing ___ can stop him from achieving his goal.',
  ['which', 'that', 'what', 'who', 'whose'], 1,
  ['先行词 nothing 是不定代词，关系代词用 that。',
   'that can stop him 修饰 nothing。'],
  '不定代词（nothing/anything/everything）作先行词，关系代词用 that。',
  ['不定代词作先行词时不用 which。', '', 'what 不能引导定语从句。', 'nothing 指物，不用 who。', 'whose 不适用。']);

Q('定语从句', 'The days ___ we spent together in the countryside were unforgettable.',
  ['when', 'which', 'where', 'who', 'why'], 1,
  ['从句 spent 缺宾语，先行词 the days 指物，用 which（或 that）。',
   'which we spent 中 which 作 spent 的宾语。'],
  '先行词虽是时间名词，但从句缺宾语时仍要用 which/that，不能用 when。',
  ['从句缺宾语，when 只能作时间状语。', '', 'where 指地点。', '先行词是日子，不用 who。', 'why 表原因。']);

Q('定语从句', 'I will never forget the moment ___ I received the admission letter.',
  ['which', 'when', 'that', 'where', 'who'], 1,
  ['先行词 the moment 表时间，从句 I received 不缺主宾，用 when。',
   'when I received 相当于 at which I received。'],
  '先行词是时间名词且从句成分完整时，用关系副词 when。',
  ['从句不缺宾语，which 无处安放。', '', 'that 不能单独作时间状语。', 'where 指地点。', 'who 指人。']);

Q('定语从句', 'She showed me the photos ___ she took during her trip to Tibet.',
  ['where', 'which', 'when', 'who', 'whose'], 1,
  ['从句 took 缺宾语，先行词 the photos 指物，用 which（或 that）。',
   'which she took 中 which 作 took 的宾语。'],
  '从句缺宾语就用 which/that；只有缺状语时才考虑 where/when。',
  ['从句缺宾语，where 不能充当宾语。', '', 'when 指时间。', '先行词是照片，不用 who。', 'whose 后要接名词。']);

/* ===================== 3. 名词性从句（18 题） ===================== */
Q('名词性从句', '___ he will come to the party is still unknown.',
  ['If', 'Whether', 'That', 'What', 'Which'], 1,
  ['主语从句位于句首时，不能用 if，要用 whether。',
   'Whether he will come 作整个句子的主语。'],
  '主语从句、表语从句、同位语从句表"是否"时用 whether，只有宾语从句可用 if。',
  ['句首主语从句不能用 if。', '', 'that 表示陈述事实，与"是否"的疑问含义不符。', 'what 需要在从句中作成分，本句成分完整。', 'which 表示"哪一个"，语义不符。']);

Q('名词性从句', 'I don\'t know ___ he has finished the report or not.',
  ['that', 'whether', 'what', 'which', 'if'], 1,
  ['后面有 or not 时只能用 whether，不能用 if。',
   'whether ... or not 是固定搭配。'],
  '与 or not 直接连用时只能用 whether，if 不能接 or not。',
  ['that 不能表达"是否"。', '', 'what 需要在从句中作宾语，本句成分完整。', 'which 语义不符。', 'if 不能与 or not 直接连用。']);

Q('名词性从句', 'The question is ___ we can finish the task on time.',
  ['that', 'whether', 'what', 'which', 'if'], 1,
  ['表语从句表示"是否"，用 whether，不用 if。',
   'whether we can finish 作 is 的表语。'],
  '表语从句表"是否"只能用 whether；if 只能用于宾语从句。',
  ['that 表示确定的事实，与"能否完成"的不确定语义不符。', '', 'what 需要在从句中作成分。', 'which 语义不符。', '表语从句不能用 if。']);

Q('名词性从句', '___ he said at the meeting surprised all the people present.',
  ['That', 'What', 'Whether', 'Which', 'If'], 1,
  ['从句 said 缺宾语，需要一个既引导从句又作宾语的词，用 what。',
   'What he said 意为"他所说的话"。'],
  'what = the thing(s) that，既引导从句又在从句中作主语或宾语。',
  ['that 只引导从句，不能作 said 的宾语。', '', 'whether 表"是否"，与句意不符。', 'which 需有选择范围。', 'if 不能引导主语从句。']);

Q('名词性从句', 'It is said ___ he has gone abroad for further study.',
  ['what', 'that', 'whether', 'which', 'if'], 1,
  ['It is said 后接 that 引导的主语从句，it 是形式主语。',
   'that he has gone abroad 是真正的主语内容。'],
  'It is said/reported/believed + that 从句，是固定句型。',
  ['said 后不缺宾语，不能用 what。', '', '句意是陈述事实，不是"是否"。', 'which 语义不符。', '该句型固定用 that，不用 if。']);

Q('名词性从句', 'The reason why he was absent is ___ he was seriously ill.',
  ['because', 'that', 'why', 'what', 'whether'], 1,
  ['The reason is that ... 是固定搭配，表语从句用 that。',
   'that he was seriously ill 说明原因的具体内容。'],
  'The reason is that ...：表语从句用 that，不用 because（避免与前面的 why 重复）。',
  ['The reason is because 被认为重复累赘，标准答案用 that。', '', 'why 与前面的 The reason why 重复。', 'what 需要在从句中作成分。', 'whether 表"是否"，语义不符。']);

Q('名词性从句', 'I have no idea ___ he will arrive at the airport.',
  ['that', 'when', 'whether', 'what', 'which'], 1,
  ['同位语从句说明 idea 的具体内容，问"什么时候"，用 when。',
   'when he will arrive 解释"不知道何时到达"。'],
  'idea / news / fact / doubt 后的同位语从句按句意选引导词。',
  ['that 只陈述事实，无法表达"何时"的疑问。', '', 'whether 表"是否"，与"何时"不符。', 'what 需要在从句中作成分。', 'which 需有选择范围。']);

Q('名词性从句', '___ we need most right now is a good plan.',
  ['That', 'What', 'Which', 'Whether', 'It'], 1,
  ['从句 need 缺宾语，用 what 既引导从句又作宾语。',
   'What we need most 意为"我们最需要的东西"。'],
  '主语从句缺宾语时用 what；that 只引导不作成分。',
  ['that 不能作 need 的宾语。', '', 'which 需有明确的选择范围。', 'whether 表"是否"。', 'It 会使句子缺少引导词，结构不完整。']);

Q('名词性从句', 'Do you know ___ he is waiting for at the gate?',
  ['that', 'who', 'whether', 'what', 'if'], 1,
  ['for 后面缺宾语且指人，用 who（宾格 whom 也可）。',
   'who he is waiting for 意为"他在等谁"。'],
  '宾语从句中缺介词宾语且指人时用 who/whom。',
  ['that 不能作 for 的宾语。', '', 'whether 表"是否"，与"等谁"不符。', 'what 指物，句中问的是人。', 'if 表"是否"。']);

Q('名词性从句', 'It doesn\'t matter ___ you go there by train or by plane.',
  ['that', 'whether', 'what', 'which', 'if'], 1,
  ['与 or 连用表示两种情况，用 whether。',
   'whether ... or ... 表示"是……还是……"。'],
  'whether ... or ... 是固定结构，不能用 if 替换。',
  ['that 不能表达两种选择的含义。', '', 'what 需要作成分。', 'which 需有范围限定。', 'if 不能与 or 搭配表示选择。']);

Q('名词性从句', '___ makes him happy is listening to music after work.',
  ['That', 'What', 'Which', 'Whether', 'Who'], 1,
  ['从句 makes 缺主语，用 what 既引导从句又作主语。',
   'What makes him happy 意为"让他快乐的事情"。'],
  '主语从句缺主语时用 what，不能用 that。',
  ['that 不能作 makes 的主语。', '', 'which 需有选择范围。', 'whether 表"是否"。', 'who 指人，此处指"事情"。']);

Q('名词性从句', 'The fact ___ he had lied to us made everyone angry.',
  ['which', 'that', 'what', 'whether', 'why'], 1,
  ['同位语从句说明 fact 的具体内容，内容为确定事实，用 that。',
   'that he had lied 解释"他撒谎"这一事实。'],
  'fact / news / truth 后的同位语从句用 that，且 that 不作成分。',
  ['which 引导定语从句，不能说明 fact 的内容。', '', 'what 不能在同位语从句中作成分且句意不需要。', 'whether 表"是否"，与确定事实不符。', 'why 与句意不符。']);

Q('名词性从句', 'I doubt ___ he can pass the final examination.',
  ['that', 'whether', 'what', 'which', 'if'], 1,
  ['doubt 用于肯定句时，宾语从句用 whether 表示怀疑。',
   'whether he can pass 意为"他能否通过"。'],
  'doubt 肯定句用 whether，否定句（don\'t doubt）才用 that。',
  ['doubt 肯定句用 that 会变成"确信"，语义反了。', '', 'what 需要在从句中作成分。', 'which 语义不符。', 'doubt 后习惯用 whether，if 在此不如 whether 规范。']);

Q('名词性从句', 'That is ___ I want to tell you about.',
  ['that', 'what', 'which', 'whether', 'how'], 1,
  ['tell you about 缺宾语，用 what 引导表语从句并作宾语。',
   'what I want to tell you about 意为"我想告诉你的事"。'],
  '表语从句缺宾语时用 what，that 不能作成分。',
  ['that 不能作 about 的宾语。', '', 'which 需有范围。', 'whether 表"是否"。', 'how 作方式状语，不能作宾语。']);

Q('名词性从句', '___ he is an honest man is known to all.',
  ['What', 'That', 'Whether', 'Which', 'If'], 1,
  ['从句 he is an honest man 成分完整，是确定事实，用 that。',
   'That he is an honest man 作主语。'],
  '从句成分完整、内容是事实时用 that；句首不用 if。',
  ['what 需要在从句中作成分，本句完整。', '', 'whether 表"是否"，与确定事实不符。', 'which 需有范围。', '句首主语从句不能用 if。']);

Q('名词性从句', 'She asked me ___ I had seen her keys anywhere.',
  ['that', 'whether', 'what', 'which', 'how'], 1,
  ['asked 后是疑问内容"是否见过"，宾语从句用 whether（或 if）。',
   'whether I had seen 意为"我是否见过"。'],
  '表示"是否"的宾语从句用 whether 或 if，此处 whether 更正式。',
  ['that 不能表达疑问。', '', 'what 需要在从句中作成分。', 'which 语义不符。', 'how 作方式状语，与"是否"不符。']);

Q('名词性从句', '___ breaks the traffic rule will be punished severely.',
  ['Who', 'Whoever', 'Whichever', 'Whatever', 'That'], 1,
  ['主语从句表示"无论谁"，用 whoever 引导并作从句主语。',
   'Whoever breaks the rule 意为"任何违反规则的人"。'],
  'whoever = anyone who，既引导从句又作主语，比 who 更适合表"无论谁"。',
  ['who 引导主语从句时不能这样表示"无论谁"。', '', 'whichever 需有选择范围。', 'whatever 指物，这里指人。', 'that 不能作 breaks 的主语。']);

Q('名词性从句', 'The question is ___ the meeting will be held next week.',
  ['that', 'where', 'whether', 'what', 'which'], 1,
  ['表语从句问"在哪里"，用 where。',
   'where the meeting will be held 说明会议地点。'],
  '表语从句按句意选引导词：问地点用 where，问是否用 whether。',
  ['that 无法表达地点的疑问。', '', 'whether 表"是否"，与"在哪里"不符。', 'what 需要在从句中作成分。', 'which 需有范围。']);

/* ===================== 4. 状语从句（18 题） ===================== */
Q('状语从句', '___ it rains tomorrow, we will stay at home.',
  ['Although', 'If', 'Because', 'Unless', 'However'], 1,
  ['条件状语从句表"如果"，用 if。',
   'If it rains tomorrow 意为"如果明天下雨"。'],
  '条件从句用 if（如果）或 unless（除非），注意区分正反。',
  ['although 表让步，与"stay at home"的结果不搭。', '', 'because 表原因，但这里是假设而非已知原因。', 'unless 意为"除非"，逻辑正好相反。', 'however 引导让步状语，不能直接接句子。']);

Q('状语从句', 'He was so tired ___ he fell asleep at once.',
  ['as', 'that', 'which', 'what', 'when'], 1,
  ['so + 形容词 + that 引导结果状语从句。',
   'so tired that he fell asleep 意为"累得立刻就睡着了"。'],
  'so...that（如此……以至于）引导结果状语从句，是固定搭配。',
  ['so...as 用于同级比较，不能引导结果从句。', '', 'which 不能引导结果状语从句。', 'what 不能用于此结构。', 'when 表时间，不表结果。']);

Q('状语从句', '___ hard he tried, he could not solve the problem.',
  ['Whatever', 'However', 'Whenever', 'Wherever', 'Whoever'], 1,
  ['however + 形容词/副词 + 主语 + 谓语，表示"无论多么"。',
   'However hard he tried 意为"无论他多努力"。'],
  'however + adj./adv. 引导让步状语从句；whatever 后接名词。',
  ['whatever 后接名词或独立作成分，不能修饰 hard。', '', 'whenever 表"无论何时"。', 'wherever 表"无论何地"。', 'whoever 表"无论谁"。']);

Q('状语从句', '___ you are free, please come to my office.',
  ['Whatever', 'Whenever', 'However', 'Wherever', 'Whoever'], 1,
  ['表示"无论什么时候"，用 whenever。',
   'Whenever you are free 意为"你有空的时候随时"。'],
  'whenever 引导时间状语从句，表示"无论何时"。',
  ['whatever 指事物。', '', 'however 修饰形容词或副词。', 'wherever 指地点。', 'whoever 指人。']);

Q('状语从句', 'I will wait here ___ he comes back from work.',
  ['since', 'until', 'while', 'as', 'when'], 1,
  ['表示"直到……为止"，用 until。',
   'wait until he comes back 意为"一直等到他下班回来"。'],
  'until 表示持续到某个时间点，常与 wait / stay 等延续性动词连用。',
  ['since 表示"自从"，与 wait 的持续到未来不符。', '', 'while 表示"在……期间"，不能表示"直到"。', 'as 表"当……时"，不表"直到"。', 'when 表"当……时"，不能表达等待的终点。']);

Q('状语从句', '___ he is very young, he knows a great deal about computers.',
  ['Because', 'Although', 'Since', 'If', 'Unless'], 1,
  ['前后是让步关系"虽然年轻但懂得多"，用 although。',
   'Although he is young 意为"尽管他很年轻"。'],
  '前后语义相反、表"虽然……但是"，用 although / though。',
  ['because 表因果，与句意逻辑不符。', '', 'since 表原因或"自从"。', 'if 表条件，不符合语义。', 'unless 表"除非"，逻辑相反。']);

Q('状语从句', 'We stayed at home ___ it was raining heavily outside.',
  ['although', 'because', 'unless', 'so that', 'even if'], 1,
  ['后半句是待在家里的原因，用 because。',
   'because it was raining 说明不出门的原因。'],
  '因果状语从句用 because（因为）；so that 引导目的。',
  ['although 表让步，与"因此待在家"的逻辑相反。', '', 'unless 表"除非"，不符合。', 'so that 表目的，此处是原因。', 'even if 表让步"即使"，逻辑不符。']);

Q('状语从句', 'She spoke more slowly ___ everyone could understand her.',
  ['because', 'so that', 'although', 'unless', 'as if'], 1,
  ['表示"以便、为了"，用 so that 引导目的状语从句。',
   'so that everyone could understand 意为"以便大家都能听懂"。'],
  'so that 引导目的状语从句，从句常含 can/could/may/might。',
  ['because 表原因，但"说慢"是为了让人听懂，不是原因。', '', 'although 表让步。', 'unless 表"除非"。', 'as if 表"好像"，语义不符。']);

Q('状语从句', '___ I got home last night, it was already eleven o\'clock.',
  ['While', 'When', 'Until', 'Since', 'Though'], 1,
  ['表示"当我到家时"，用 when 引导时间状语从句。',
   'When I got home 是过去的一个时间点。'],
  'when 可接短暂动作的时间点；while 强调持续过程。',
  ['while 后接延续性动作，got home 是瞬间动作。', '', 'until 表"直到"，句意不符。', 'since 表"自从"或原因。', 'though 表让步。']);

Q('状语从句', 'He studies much harder ___ his younger brother does.',
  ['as', 'than', 'then', 'that', 'so'], 1,
  ['harder 是比较级，比较对象用 than 连接。',
   'harder than his brother does 意为"比他弟弟更努力"。'],
  '比较级 + than 是固定结构；as...as 用于同级比较。',
  ['as 用于同级比较，不能与 harder 搭配。', '', 'then 是"然后"，不是比较词。', 'that 不能引导比较状语从句。', 'so 不能与比较级连用。']);

Q('状语从句', '___ you go in the world, you will always find friends.',
  ['Whatever', 'Wherever', 'Whenever', 'However', 'Whoever'], 1,
  ['表示"无论走到哪里"，用 wherever 引导地点状语从句。',
   'Wherever you go 意为"无论你去哪里"。'],
  'wherever 引导地点状语从句，表示"无论何处"。',
  ['whatever 指事物。', '', 'whenever 指时间。', 'however 修饰形容词/副词。', 'whoever 指人。']);

Q('状语从句', '___ she was reading, her mother was cooking in the kitchen.',
  ['When', 'While', 'Until', 'As soon as', 'Since'], 1,
  ['两个动作同时持续进行，用 while 引导时间状语从句。',
   'While she was reading 表示"她读书的这段时间"。'],
  'while 后常接进行时，强调"在……的过程中"。',
  ['when 也可，但此处两个持续动作并列，while 更准确；且 when 与进行时同现时通常指瞬间。', '', 'until 表"直到"。', 'as soon as 表"一……就"，与同时持续不符。', 'since 表"自从"。']);

Q('状语从句', 'It was ___ a hot day that we decided to stay indoors.',
  ['so', 'such', 'very', 'too', 'quite'], 1,
  ['such + a/an + 形容词 + 名词 + that，结构为 such a hot day that。',
   'such a hot day that 意为"如此热的一天以至于"。'],
  'such + 名词短语 + that；so + 形容词/副词 + that，别混。',
  ['so 后接形容词或副词，不能直接接 a hot day 这样的名词短语。', '', 'very 不能引导结果状语从句。', 'too...to 表"太……而不能"，不能接 that。', 'quite 不能引导结果从句。']);

Q('状语从句', 'Take an umbrella with you ___ it rains this afternoon.',
  ['in case', 'so that', 'as if', 'even though', 'now that'], 0,
  ['表示"以防万一"，用 in case 引导目的/条件状语从句。',
   'in case it rains 意为"以防下午下雨"。'],
  'in case 表示"以防万一"，从句用一般现在时表将来。',
  ['', 'so that 表"以便"，重心在目的而非预防。', 'as if 表"好像"，语义不符。', 'even though 表让步"即使"。', 'now that 表"既然"，与原句逻辑不符。']);

Q('状语从句', '___ the sun rose, the fog gradually disappeared.',
  ['While', 'As soon as', 'Ever since', 'By the time', 'In order that'], 1,
  ['表示"太阳一升起雾就散了"，用 as soon as 引导时间状语从句。',
   'As soon as the sun rose 意为"太阳一升起"。'],
  'as soon as 表示"一……就……"，前后动作紧接发生。',
  ['while 强调持续过程。', '', 'ever since 表"自从"，与一次性动作不符。', 'by the time 表"到……时为止"，需配完成时。', 'in order that 表目的。']);

Q('状语从句', 'I will help you ___ I have enough time.',
  ['as long as', 'as soon as', 'even if', 'in case', 'so that'], 0,
  ['表示条件"只要"，用 as long as 引导条件状语从句。',
   'as long as I have enough time 意为"只要我有足够时间"。'],
  'as long as 表"只要"，引导条件状语从句；as soon as 表"一……就"。',
  ['', 'as soon as 表时间，不是条件。', 'even if 表让步"即使"，语义相反。', 'in case 表"以防万一"。', 'so that 表目的。']);

Q('状语从句', 'He didn\'t attend the meeting ___ he was ill that day.',
  ['although', 'because', 'unless', 'so', 'however'], 1,
  ['后半句说明没参会的原因，用 because。',
   'because he was ill 意为"因为他那天病了"。'],
  '原因状语从句用 because；结果用 so (that)。',
  ['although 表让步，逻辑相反。', '', 'unless 表"除非"。', 'so 表结果，此处是原因。', 'however 引导让步，且不能直接连接两个分句。']);

Q('状语从句', '___ heavy the traffic was, we still managed to arrive on time.',
  ['Whatever', 'However', 'Whenever', 'Wherever', 'Whoever'], 1,
  ['however + 形容词 + 主语 + 系动词，表示"无论多么"。',
   'However heavy the traffic was 意为"无论交通多拥挤"。'],
  'however + adj./adv. 引导让步状语从句，语序为 however + adj. + 主 + 谓。',
  ['whatever 后接名词。', '', 'whenever 指时间。', 'wherever 指地点。', 'whoever 指人。']);

/* ===================== 5. 非谓语动词（18 题） ===================== */
Q('非谓语动词', 'I remember ___ the door when I left the office.',
  ['to lock', 'locking', 'lock', 'locked', 'locks'], 1,
  ['remember doing 表示"记得做过某事"（动作已发生）。', '句意是"我记得锁了门"，动作已发生，用 locking。'],
  'remember/forget doing 指做过；remember/forget to do 指要做还没做。',
  ['remember to lock 意为"记得要去锁"，暗示还没锁，与 when I left 矛盾。', '', 'remember 后不能直接接动词原形。', 'locked 不能作 remember 的宾语。', '人称与时态都不对。']);

Q('非谓语动词', 'Don\'t forget ___ the letter on your way to work tomorrow.',
  ['posting', 'to post', 'post', 'posted', 'posts'], 1,
  ['forget to do 表示"忘记要去做某事"（还没做）。', 'tomorrow 说明动作尚未发生，用 to post。'],
  'forget to do 是"忘了去做"（未做），forget doing 是"忘了做过"（已做）。',
  ['forgetting doing 会变成"忘了寄过信"，与 tomorrow 矛盾。', '', 'forget 后不能接原形。', '过去分词不能作 forget 的宾语。', '第三人称单数形式错误。']);

Q('非谓语动词', 'He stopped ___ a rest because he had worked for hours.',
  ['having', 'to have', 'have', 'had', 'has'], 1,
  ['stop to do 表示"停下来去做另一件事"。', '他停下工作去休息，用 to have a rest。'],
  'stop to do 停下（手中事）去做另一事；stop doing 停止正在做的事。',
  ['stop doing a rest 意为"停止休息"，语义相反。', '', 'stop 后不能直接接原形。', '过去分词不正确。', '形式不对。']);

Q('非谓语动词', 'They stopped ___ as soon as the teacher came in.',
  ['to talk', 'talking', 'talk', 'talked', 'talks'], 1,
  ['stop doing 表示"停止正在进行的动作"。', '老师进来后他们停止讲话，用 talking。'],
  'stop doing 停止正在做的事；stop to do 停下来去做另一件事。',
  ['stop to talk 意为"停下来去讲话"，逻辑相反。', '', 'stop 后不能接原形。', '过去分词不对。', '形式错误。']);

Q('非谓语动词', '___ from the top of the hill, the whole city looks magnificent.',
  ['Seeing', 'Seen', 'To see', 'See', 'Having seen'], 1,
  ['城市是"被看"的对象，与逻辑主语 the city 构成被动关系，用过去分词。', 'Seen from the hill 相当于 When the city is seen from the hill。'],
  '分词作状语：主动关系用现在分词，被动关系用过去分词。',
  ['seeing 表示城市主动看，逻辑不通。', '', 'to see 表目的，与句意不符。', 'see 是原形，不能作状语。', 'having seen 表主动且完成，城市不能主动看。']);

Q('非谓语动词', '___ the good news, she jumped with joy.',
  ['Heard', 'Hearing', 'To hear', 'Hear', 'Being heard'], 1,
  ['她是"听到"的主动方，用现在分词。', 'Hearing the news 相当于 When she heard the news。'],
  '现在分词作状语表示主动、伴随的动作。',
  ['heard 表被动，她不是"被听到"。', '', 'to hear 表目的，语义不符。', '原形不能作状语。', 'being heard 表被动进行，逻辑不通。']);

Q('非谓语动词', 'The problem ___ at the meeting yesterday was very complicated.',
  ['discussing', 'discussed', 'to discuss', 'discuss', 'being discussed'], 1,
  ['problem 是"被讨论"的，用过去分词作后置定语。', 'discussed at the meeting 相当于 which was discussed。'],
  '过去分词作定语表被动和完成；现在分词表主动和进行。',
  ['discussing 表问题主动讨论别人，逻辑错。', '', 'to discuss 表将来要讨论，与 yesterday 矛盾。', '原形不能作定语。', 'being discussed 表正在被讨论，与 yesterday 不符。']);

Q('非谓语动词', 'I have a lot of homework ___ tonight, so I can\'t go out.',
  ['doing', 'to do', 'done', 'do', 'being done'], 1,
  ['不定式作定语表示"将要做的"。', 'homework to do tonight 意为"今晚要做的作业"。'],
  '不定式作定语常表将来；现在分词表进行，过去分词表被动完成。',
  ['doing 表示正在做，与 tonight 的未来含义不符。', '', 'done 表已完成，与今晚要做矛盾。', '原形不能直接作定语。', 'being done 表正在被做，语义不符。']);

Q('非谓语动词', 'He is used to ___ up early every morning.',
  ['get', 'getting', 'got', 'gets', 'be got'], 1,
  ['be used to doing 表示"习惯于做某事"，to 是介词。', 'is used to getting up 意为"习惯早起"。'],
  'be used to doing 习惯于；used to do 过去常常；be used to do 被用来做。',
  ['be used to get 混淆了"被用来做"，语义错。', '', 'got 不能作介词宾语。', 'gets 形式不对。', '结构错误。']);

Q('非谓语动词', 'He used ___ up early when he was a child.',
  ['getting', 'to get', 'get', 'got', 'gets'], 1,
  ['used to do 表示"过去常常做某事"。', 'used to get up early 意为"小时候常常早起"。'],
  'used to do 过去常常（现在不做了）；be used to doing 习惯于。',
  ['used to getting 缺少 be，且语义变成"习惯于"。', '', 'used 后不能直接接原形。', '过去式重复。', '形式错误。']);

Q('非谓语动词', 'It\'s no use ___ over spilt milk.',
  ['to cry', 'crying', 'cry', 'cried', 'being cried'], 1,
  ['It\'s no use doing 是固定句型，表示"做某事没用"。', 'crying over spilt milk 是谚语"为打翻的牛奶哭泣"。'],
  'It\'s no use / no good doing sth：固定用动名词。',
  ['It\'s no use to cry 在此句型中不如动名词规范。', '', '原形不能作主语补足。', '过去分词不符。', '被动形式逻辑不通。']);

Q('非谓语动词', 'Would you mind ___ the window? It\'s a bit hot here.',
  ['to open', 'opening', 'open', 'opened', 'opens'], 1,
  ['mind doing sth 表示"介意做某事"，后接动名词。', 'mind opening the window 意为"介意开窗吗"。'],
  'mind / enjoy / finish / suggest 等动词后接动名词作宾语。',
  ['mind to open 不符合 mind 的用法。', '', '原形不能作 mind 的宾语。', '过去分词不对。', '第三人称形式不对。']);

Q('非谓语动词', 'The film is really worth ___ a second time.',
  ['to see', 'seeing', 'see', 'seen', 'being seen'], 1,
  ['be worth doing 表示"值得做"，用主动形式表被动含义。', 'worth seeing 意为"值得一看"。'],
  'be worth doing：固定搭配，用主动的动名词表示被动意义。',
  ['worth to see 不符合搭配。', '', '原形不能作 worth 的宾语。', '过去分词不对。', 'worth being seen 是错误搭配，固定用主动形式。']);

Q('非谓语动词', 'She kept me ___ outside for nearly an hour.',
  ['wait', 'waiting', 'to wait', 'waited', 'waits'], 1,
  ['keep sb doing sth 表示"让某人一直做某事"。', 'kept me waiting 意为"让我等了近一小时"。'],
  'keep / leave / have sb doing：宾语补足语用现在分词表持续。',
  ['keep me wait 缺 -ing，不能表示持续。', '', 'keep sb to do 不是标准搭配。', '过去分词表被动，与"我等着"不符。', '形式错误。']);

Q('非谓语动词', '___ the exam, he went out to relax with his friends.',
  ['Finished', 'Having finished', 'To finish', 'Finish', 'Being finished'], 1,
  ['动作"考完"发生在"出去玩"之前，且是主动关系，用完成式。', 'Having finished the exam 意为"考完试后"。'],
  '完成式 having done 表示动作发生在谓语动词之前，且为主动。',
  ['finished 表被动，他是主动考完的。', '', 'to finish 表目的，与先后顺序不符。', '原形不能作状语。', 'being finished 表被动进行，逻辑不通。']);

Q('非谓语动词', 'I\'d rather ___ at home tonight than go to the cinema.',
  ['staying', 'stay', 'to stay', 'stayed', 'stays'], 1,
  ['would rather do sth than do sth 是固定结构，用动词原形。', 'would rather stay ... than go 意为"宁愿待在家也不去"。'],
  'would rather + 动词原形；与 than 连用时前后都用原形。',
  ['rather 后不接动名词。', '', 'would rather 后不接不定式。', '原形结构不能换成过去式。', '形式错误。']);

Q('非谓语动词', 'He had his hair ___ yesterday afternoon.',
  ['cutting', 'cut', 'to cut', 'cutted', 'cuts'], 1,
  ['have sth done 表示"让别人做某事"，用过去分词。', 'had his hair cut 意为"昨天下午理了发"。'],
  'have / get sth done：过去分词作宾补，表示"请别人做"。',
  ['have sth doing 表持续进行，与理发不符。', '', 'have sth to cut 意为"有东西要剪"，语义不同。', 'cut 的过去分词仍是 cut，不是 cutted。', '形式错误。']);

Q('非谓语动词', '___ in 1990, the school has trained thousands of students.',
  ['Founding', 'Founded', 'To found', 'Found', 'Being founded'], 1,
  ['学校是"被创建"的，用过去分词表被动。', 'Founded in 1990 相当于 Since it was founded in 1990。'],
  '分词状语先判断逻辑主语是主动还是被动：被动用过去分词。',
  ['founding 表主动创建别人，逻辑错。', '', 'to found 表目的，不符。', '原形不能作状语。', 'being founded 表正在被创建，与 since 1990 不符。']);

/* ===================== 6. 虚拟语气（18 题） ===================== */
Q('虚拟语气', 'If I ___ you, I would accept the offer without hesitation.',
  ['am', 'was', 'were', 'be', 'will be'], 2,
  ['与现在事实相反的虚拟条件句，be 动词一律用 were。', 'If I were you 是固定表达"如果我是你"。'],
  '与现在事实相反：if 从句用过去式（be 用 were），主句用 would do。',
  ['am 是陈述语气，不符合"与现在事实相反"。', 'was 在正式虚拟语气中应改为 were。', '', 'be 不能直接作虚拟形式。', 'will be 是将来时，不符合虚拟结构。']);

Q('虚拟语气', 'If he ___ harder last year, he would have passed the exam.',
  ['worked', 'had worked', 'works', 'would work', 'has worked'], 1,
  ['与过去事实相反，从句用 had done。', '主句 would have passed 也说明是对过去的虚拟。'],
  '与过去事实相反：if 从句用 had done，主句用 would have done。',
  ['worked 无法与 would have passed 配对。', '', '一般现在时与过去虚拟不符。', 'would work 不能出现在 if 从句中。', '现在完成时与过去虚拟不匹配。']);

Q('虚拟语气', 'I wish I ___ a little taller so that I could join the team.',
  ['am', 'were', 'will be', 'have been', 'would be'], 1,
  ['wish 后与现在事实相反，用过去式（be 用 were）。', 'I wish I were taller 意为"真希望我高一点"。'],
  'wish 表示现在无法实现的愿望：从句用过去式，be 用 were。',
  ['am 是陈述事实，与 wish 相反。', '', '将来时不符合虚拟结构。', '现在完成时表已完成，与"现在希望"不符。', 'would be 不能用于 wish 的现在虚拟。']);

Q('虚拟语气', 'The manager suggested that the meeting ___ until next Monday.',
  ['is put off', 'was put off', 'be put off', 'will be put off', 'puts off'], 2,
  ['suggest 表"建议"时，从句用 (should) + 动词原形，should 可省。', 'be put off 是省略 should 后的形式，且会议是被推迟，用被动。'],
  'suggest / insist / demand / require 等表建议要求时，从句用 (should) do。',
  ['is put off 不是虚拟形式。', 'was put off 是陈述语气。', '', 'will be put off 是陈述将来，不是虚拟。', '主动形式与"会议被推迟"不符。']);

Q('虚拟语气', 'It is necessary that every student ___ present at the ceremony.',
  ['is', 'was', 'be', 'will be', 'has been'], 2,
  ['It is necessary that 句型用虚拟语气 (should) be。', 'be present 是省略 should 后的形式。'],
  'It is necessary/important/essential that + 主语 + (should) do。',
  ['is 是陈述语气，不符合该句型要求。', 'was 时态与句子不符。', '', 'will be 不是虚拟形式。', 'has been 不符合虚拟结构。']);

Q('虚拟语气', 'If it ___ tomorrow, the outdoor concert would be cancelled.',
  ['rains', 'rained', 'were to rain', 'will rain', 'has rained'], 2,
  ['与将来事实相反（可能性极小的假设），用 were to do 或 should do。', 'were to rain 表示"万一明天下雨"。'],
  '与将来相反：if 从句用 were to do / should do / 过去式，主句用 would do。',
  ['rains 是陈述语气，与 would be cancelled 不匹配。', 'rained 也可表将来虚拟，但 were to rain 更明确表达小概率假设。', '', 'will rain 不能用于虚拟条件句。', '现在完成时不符合。']);

Q('虚拟语气', 'Without your timely help, I ___ the project on time.',
  ['would not finish', 'would not have finished', 'did not finish', 'will not finish', 'have not finished'], 1,
  ['Without 相当于 if it had not been for，是对过去的虚拟。', '主句用 would have done：would not have finished。'],
  'without / but for 引导的含蓄条件句，按时间判断虚拟形式：过去用 would have done。',
  ['would not finish 是对现在的虚拟，与已完成的项目不符。', '', '陈述语气无法表达虚拟。', '将来时不符合已发生的事实。', '现在完成时不是虚拟形式。']);

Q('虚拟语气', 'But for the heavy rain, we ___ at the station an hour earlier.',
  ['would arrive', 'would have arrived', 'arrived', 'will arrive', 'have arrived'], 1,
  ['But for 表示"要不是"，与过去事实相反，主句用 would have done。', 'would have arrived 意为"本可以早一小时到"。'],
  'but for = 要不是，含蓄虚拟：过去事实相反用 would have done。',
  ['would arrive 是对现在的虚拟。', '', '陈述语气无法表达"本可以"。', '将来时与已发生事实不符。', '现在完成时不是虚拟结构。']);

Q('虚拟语气', 'He talks about Rome as if he ___ there many times.',
  ['has been', 'had been', 'was', 'is', 'will be'], 1,
  ['as if 后与过去事实相反（他其实没去过那么多次），用 had been。', 'talks 是现在时，但 as if 的内容指过去经历，用过去完成。'],
  'as if 从句：与现在相反用过去式，与过去相反用过去完成时。',
  ['has been 是陈述语气，与"好像"的虚拟不符。', '', 'was 表与现在相反，但此处指过去的经历。', 'is 是陈述语气。', '将来时不符合。']);

Q('虚拟语气', 'I would rather you ___ to see me tomorrow instead of today.',
  ['come', 'came', 'will come', 'have come', 'coming'], 1,
  ['would rather + 从句表示"宁愿某人做某事"，从句用过去式（对现在/将来）。', 'I would rather you came 意为"我宁愿你明天来"。'],
  'would rather sb did sth：从句用过去式表示现在或将来未实现的愿望。',
  ['come 是陈述语气。', '', 'will come 不符合 would rather 的从句要求。', '现在完成时用于与过去相反的情况。', 'coming 不能作谓语。']);

Q('虚拟语气', 'It\'s high time we ___ something about the air pollution.',
  ['do', 'did', 'will do', 'have done', 'doing'], 1,
  ['It\'s high time (that) 后用过去式表示"早该做某事了"。', 'did something 意为"早该采取行动了"。'],
  'It\'s (high) time that + 过去式（或 should do），表示"早该"。',
  ['do 不是该句型要求的虚拟形式。', '', 'will do 不符合句型。', '现在完成时不是该句型用法。', 'doing 不能作谓语。']);

Q('虚拟语气', 'If only I ___ more careful when I took the exam!',
  ['am', 'were', 'had been', 'will be', 'would be'], 2,
  ['If only 表示"要是……就好了"，此处对过去的考试表示后悔，用 had been。', '与过去事实相反用过去完成时。'],
  'If only 的虚拟形式与 if 从句一致：过去用 had done，现在用过去式。',
  ['am 是陈述语气。', 'were 表与现在相反，但后悔的是过去考试。', '', '将来时不符合后悔的语境。', 'would be 不用于 If only 的从句。']);

Q('虚拟语气', 'Were I ___ enough money, I would buy that house immediately.',
  ['have', 'to have', 'having', 'had', 'has'], 1,
  ['省略 if 的倒装虚拟：Were I to have = If I were to have。', 'were to do 表示对将来的假设。'],
  '虚拟条件句省略 if 时，把 were/had/should 提到主语前：Were I..., Had he..., Should it...。',
  ['have 不能直接跟在 Were I 后构成倒装。', '', 'having 不符合 were to do 结构。', 'had 用于 Had I had 结构，此处是 were to。', 'has 形式错误。']);

Q('虚拟语气', 'Had he ___ earlier, he would have caught the train.',
  ['arrive', 'arrived', 'arrives', 'arriving', 'been arrived'], 1,
  ['省略 if 的倒装：Had he arrived = If he had arrived。', '与过去事实相反，用 had done 的倒装形式。'],
  'Had + 主语 + done 是 If + 主语 + had done 的倒装形式。',
  ['arrive 缺少过去分词形式。', '', '一般现在时不符合虚拟。', 'arriving 不能作谓语。', 'arrive 是不及物动词，无被动。']);

Q('虚拟语气', 'The witness insisted that he ___ nothing about the accident.',
  ['knows', 'knew', 'should know', 'know', 'known'], 3,
  ['insist 表"坚持说"时，若从句是否定事实的陈述，用陈述语气；此处表"坚持声称"，按考题常规用虚拟 (should) know。', 'know 为省略 should 的形式。'],
  'insist 表"坚持要求"用 (should) do；表"坚持说"用陈述语气，需按语境判断。',
  ['knows 是陈述语气，本句按"坚持声称"的考点判为虚拟。', 'knew 时态与 insisted 的虚拟要求不符。', 'should know 也可以，但省略 should 更常见；本题按省略形式给答案。', '', 'known 不能单独作谓语。']);

Q('虚拟语气', 'The doctor ordered that the patient ___ in bed for another week.',
  ['stays', 'stayed', 'stay', 'staying', 'is staying'], 2,
  ['order 表命令，从句用 (should) + 动词原形。', 'stay 是省略 should 后的形式。'],
  'order / command / demand 等表命令要求，从句用 (should) do。',
  ['stays 是陈述语气。', 'stayed 时态不符。', '', 'staying 不能作谓语。', 'is staying 不是虚拟形式。']);

Q('虚拟语气', 'If you ___ five minutes earlier, you would have met the famous writer.',
  ['came', 'had come', 'come', 'would come', 'have come'], 1,
  ['与过去事实相反，从句用 had done。', '主句 would have met 印证是过去虚拟。'],
  '与过去相反：if 从句 had done，主句 would have done。',
  ['came 无法与 would have met 搭配。', '', '一般现在时不符合。', 'would come 不能用于 if 从句。', '现在完成时不是虚拟形式。']);

Q('虚拟语气', 'I wish I ___ the answer to that question in yesterday\'s test.',
  ['know', 'knew', 'had known', 'would know', 'have known'], 2,
  ['wish 后对过去事情的遗憾，用 had done。', '昨天的考试已经结束，用 had known。'],
  'wish 从句：与现在相反用过去式，与过去相反用 had done。',
  ['know 是陈述语气。', 'knew 表与现在相反，但遗憾的事在昨天。', '', 'would know 不用于对过去的 wish。', '现在完成时不是虚拟形式。']);

/* ===================== 7. 主谓一致（18 题） ===================== */
Q('主谓一致', 'The number of students in our school ___ increasing year by year.',
  ['are', 'is', 'were', 'have been', 'be'], 1,
  ['the number of + 复数名词，中心词是 number，谓语用单数。', 'is increasing 表示"学生人数在增长"。'],
  'the number of 谓语用单数；a number of 谓语用复数。',
  ['are 与 the number 的单数中心词不符。', '', 'were 时态与 year by year 的现在趋势不符。', 'have been 复数形式错误。', 'be 不能单独作谓语。']);

Q('主谓一致', 'A number of students ___ absent from class this morning.',
  ['is', 'are', 'was', 'has been', 'be'], 1,
  ['a number of + 复数名词，谓语用复数。', 'are absent 表示"许多学生缺席"。'],
  'a number of = 许多，谓语用复数；the number of = ……的数量，谓语用单数。',
  ['is 与 a number of 的复数含义不符。', '', 'was 与 students 的复数不一致。', 'has been 单数形式错误。', 'be 不能单独作谓语。']);

Q('主谓一致', 'Neither he nor I ___ going to attend the meeting tomorrow.',
  ['is', 'am', 'are', 'be', 'were'], 1,
  ['neither...nor 连接主语时遵循就近原则，靠近 I，用 am。', 'am going to attend 与 I 一致。'],
  'either...or / neither...nor 连接主语时，谓语与最近的主语一致（就近原则）。',
  ['is 与最近的 I 不一致。', '', 'are 与 I 不一致。', 'be 不能单独作谓语。', 'were 与 I 不搭配。']);

Q('主谓一致', 'Either you or he ___ responsible for the mistake.',
  ['are', 'is', 'am', 'were', 'be'], 1,
  ['either...or 就近原则，最近的主语是 he，用 is。', 'is responsible 与 he 一致。'],
  'either...or 连接主语时谓语与最近的主语一致。',
  ['are 与最近的 he 不一致。', '', 'am 只与 I 搭配。', 'were 与 he 的单数不符。', 'be 不能单独作谓语。']);

Q('主谓一致', 'Each of the students ___ a dictionary on the desk.',
  ['have', 'has', 'are', 'were', 'be'], 1,
  ['each of + 复数名词，中心词 each 是单数，谓语用单数。', 'has 表示"每人有一本词典"。'],
  'each / every / one of + 复数名词，谓语一律用单数。',
  ['have 与 each 的单数含义不符。', '', 'are 不能接 a dictionary 这个宾语结构。', 'were 时态与一般陈述不符。', 'be 不能单独作谓语。']);

Q('主谓一致', 'The police ___ searching for the suspect in the whole area.',
  ['is', 'are', 'was', 'has been', 'be'], 1,
  ['police 是集合名词，作主语时谓语用复数。', 'are searching 表示"警察正在搜捕"。'],
  'police / people / cattle 等集合名词作主语，谓语用复数。',
  ['is 与 police 的复数用法不符。', '', 'was 单数形式错误。', 'has been 单数形式错误。', 'be 不能单独作谓语。']);

Q('主谓一致', 'Ten years ___ a long time for a person to wait.',
  ['are', 'is', 'were', 'have been', 'be'], 1,
  ['表示时间、距离、金额的整体概念作主语，谓语用单数。', 'Ten years is 视为一个整体时间段。'],
  '时间、距离、重量、金额作主语表整体时，谓语用单数。',
  ['are 把十年当成复数个体。', '', 'were 与一般陈述不符。', 'have been 复数形式错误。', 'be 不能单独作谓语。']);

Q('主谓一致', 'Bread and butter ___ my favorite breakfast.',
  ['are', 'is', 'were', 'have been', 'be'], 1,
  ['bread and butter 被视为一种食物整体，谓语用单数。', 'is 表示"黄油面包是我最爱的早餐"。'],
  'and 连接的两个名词指同一事物或整体概念时，谓语用单数。',
  ['are 把它们当成两种食物。', '', 'were 时态不符。', 'have been 复数错误。', 'be 不能单独作谓语。']);

Q('主谓一致', 'The teacher together with the students ___ going to visit the museum.',
  ['are', 'is', 'were', 'have', 'be'], 1,
  ['together with 引导的部分是插入语，主语是 the teacher，谓语用单数。', 'is going to visit 与 the teacher 一致。'],
  'with / together with / along with / as well as 连接的部分不作主语，谓语随前面的主语。',
  ['are 误把 students 当主语。', '', 'were 时态与人称都不符。', 'have 不能接 going to visit。', 'be 不能单独作谓语。']);

Q('主谓一致', 'Not only he but also his friends ___ coming to the party.',
  ['is', 'are', 'was', 'has', 'be'], 1,
  ['not only...but also 就近原则，最近的主语 his friends 是复数，用 are。', 'are coming 与 friends 一致。'],
  'not only...but also 连接主语时谓语与最近的主语一致。',
  ['is 与最近的 friends 不一致。', '', 'was 单数且时态不符。', 'has 不能接 coming。', 'be 不能单独作谓语。']);

Q('主谓一致', 'Every boy and every girl ___ the school rules by heart.',
  ['know', 'knows', 'are knowing', 'have known', 'be'], 1,
  ['every...and every... 作主语时，谓语用单数。', 'knows 与单数概念一致。'],
  'each/every + 名词 and each/every + 名词，谓语用单数。',
  ['know 与单数主语不符。', '', 'are knowing 进行时不合习惯。', 'have known 复数形式错误。', 'be 不能单独作谓语。']);

Q('主谓一致', 'Mathematics ___ my favorite subject at school.',
  ['are', 'is', 'were', 'have been', 'be'], 1,
  ['mathematics 是学科名，形式为复数但作单数。', 'is 表示"数学是我最喜欢的科目"。'],
  '学科名（mathematics / physics / economics）虽以 -s 结尾，谓语用单数。',
  ['are 误把学科名当复数。', '', 'were 时态不符。', 'have been 复数错误。', 'be 不能单独作谓语。']);

Q('主谓一致', 'The pair of shoes ___ too expensive for me.',
  ['are', 'is', 'were', 'have', 'be'], 1,
  ['the pair of 的中心词是 pair，谓语用单数。', 'is 表示"这双鞋太贵"。'],
  'the pair of / a pair of + 复数名词，谓语随 pair 用单数。',
  ['are 把 shoes 当中心词。', '', 'were 时态不符。', 'have 不能接 expensive。', 'be 不能单独作谓语。']);

Q('主谓一致', 'All of the water in the lake ___ seriously polluted.',
  ['are', 'is', 'were', 'have been', 'be'], 1,
  ['all of + 不可数名词，谓语用单数。', 'water 不可数，is polluted 正确。'],
  'all of / most of / half of + 名词：谓语与名词的数一致，不可数用单数。',
  ['are 与不可数名词 water 不符。', '', 'were 时态不符。', 'have been 复数错误。', 'be 不能单独作谓语。']);

Q('主谓一致', 'All of the students ___ passed the final examination.',
  ['has', 'have', 'is', 'was', 'be'], 1,
  ['all of + 复数名词，谓语用复数。', 'have passed 与 students 一致。'],
  'all of + 可数复数名词，谓语用复数。',
  ['has 单数形式与 students 不符。', '', 'is 不能接 passed。', 'was 单数且时态不符。', 'be 不能单独作谓语。']);

Q('主谓一致', 'What he said at the meeting ___ quite reasonable.',
  ['are', 'is', 'were', 'have been', 'be'], 1,
  ['what 引导的主语从句视为整体，谓语用单数。', 'is 表示"他说的内容相当合理"。'],
  '主语从句作主语时，谓语一般用单数。',
  ['are 与从句作主语的单数处理不符。', '', 'were 时态不符。', 'have been 复数错误。', 'be 不能单独作谓语。']);

Q('主谓一致', 'There ___ a pen and two books on the desk.',
  ['are', 'is', 'were', 'have', 'be'], 1,
  ['there be 句型遵循就近原则，最近的是 a pen，用 is。', 'is 与 a pen 一致。'],
  'there be 句型有多个主语时，谓语与最近的那个一致。',
  ['are 与最近的 a pen 不一致。', '', 'were 与现在语境不符。', 'have 不能用于 there be 结构。', 'be 不能单独作谓语。']);

Q('主谓一致', 'The rich ___ not always happy, as the saying goes.',
  ['is', 'are', 'was', 'has been', 'be'], 1,
  ['the + 形容词表示一类人，谓语用复数。', 'are 表示"富人不总是快乐的"。'],
  'the + adj.（the rich / the poor / the young）表一类人，谓语用复数。',
  ['is 与"一类人"的复数含义不符。', '', 'was 单数且时态不符。', 'has been 单数错误。', 'be 不能单独作谓语。']);

/* ===================== 8. 被动语态（18 题） ===================== */
Q('被动语态', 'The new bridge ___ last year and is now open to traffic.',
  ['built', 'was built', 'has built', 'is building', 'builds'], 1,
  ['桥是"被建造"的，last year 是过去时间，用一般过去时被动。', 'was built 表示"去年建成"。'],
  '被动语态 = be + 过去分词；时态由 be 体现。',
  ['built 是主动，桥不能自己建自己。', '', 'has built 是主动完成时。', 'is building 是主动进行时。', 'builds 是主动一般现在时。']);

Q('被动语态', 'A new library ___ in our school next year.',
  ['builds', 'will be built', 'is built', 'has built', 'is building'], 1,
  ['图书馆将被建造，next year 是将来时间，用将来时被动。', 'will be built 表示"明年将建成"。'],
  '一般将来时被动：will be + 过去分词。',
  ['builds 是主动。', '', 'is built 是一般现在时被动，与 next year 不符。', 'has built 是主动完成时。', 'is building 是主动进行时。']);

Q('被动语态', 'The problem ___ at the meeting right now, so please wait.',
  ['discusses', 'is being discussed', 'has discussed', 'discussed', 'is discussing'], 1,
  ['right now 表示现在正在进行，且问题是"被讨论"的，用现在进行时被动。', 'is being discussed 表示"正在被讨论"。'],
  '现在进行时被动：is/are being + 过去分词。',
  ['discusses 是主动。', '', 'has discussed 是主动完成时。', 'discussed 是主动过去式。', 'is discussing 是主动进行时。']);

Q('被动语态', 'The letter ___ already, so you don\'t need to post it again.',
  ['sent', 'has been sent', 'is sending', 'sends', 'was sending'], 1,
  ['信已经"被寄出"，already 提示完成，用现在完成时被动。', 'has been sent 表示"已经寄出去了"。'],
  '现在完成时被动：have/has been + 过去分词。',
  ['sent 是主动过去式。', '', 'is sending 是主动进行时。', 'sends 是主动一般现在时。', 'was sending 是主动过去进行时。']);

Q('被动语态', 'This kind of cloth ___ easily, so it sells well.',
  ['is washed', 'washes', 'is washing', 'has washed', 'wash'], 1,
  ['wash 可用主动形式表被动含义，表示"耐洗"。', 'washes easily 意为"这种布很好洗"。'],
  '某些动词（wash/sell/read/write/open）与 well/easily 连用时，主动表被动。',
  ['is washed 变成"被洗"，与"耐洗"的语义不同。', '', 'is washing 是主动进行时。', 'has washed 是主动完成时。', 'wash 缺少第三人称单数 -es。']);

Q('被动语态', 'The book ___ well and has been reprinted three times.',
  ['is sold', 'sells', 'is selling', 'has sold', 'sell'], 1,
  ['sell well 是主动表被动，表示"畅销"。', 'sells well 意为"这本书很畅销"。'],
  'sell well / read well：主动形式表被动意义，用来说明事物的特性。',
  ['is sold 意为"被卖"，与"畅销"的固定表达不符。', '', 'is selling 是主动进行时。', 'has sold 是主动完成时。', 'sell 缺少第三人称单数。']);

Q('被动语态', 'He ___ to leave the company because of his poor performance.',
  ['made', 'was made', 'has made', 'is making', 'makes'], 1,
  ['他是"被迫"离开的，用被动语态。', 'was made to leave 意为"被迫离开"。'],
  'make sb do 变被动为 be made to do，注意要还原 to。',
  ['made 是主动，他是被迫的一方。', '', 'has made 是主动完成时。', 'is making 是主动进行时。', 'makes 是主动一般现在时。']);

Q('被动语态', 'The baby ___ by the nurse when her mother came in.',
  ['looked after', 'was being looked after', 'is looking after', 'has looked after', 'looks after'], 1,
  ['when 从句表示过去某时，宝宝"正被照顾"，用过去进行时被动。', 'was being looked after 表示"当时正被照看"。'],
  '过去进行时被动：was/were being + 过去分词。',
  ['looked after 是主动过去式。', '', 'is looking after 是主动进行时。', 'has looked after 是主动完成时。', 'looks after 是主动一般现在时。']);

Q('被动语态', 'English ___ in many countries all over the world.',
  ['speaks', 'is spoken', 'is speaking', 'has spoken', 'spoke'], 1,
  ['英语是"被说"的，用一般现在时被动。', 'is spoken 表示"被许多国家使用"。'],
  '一般现在时被动：am/is/are + 过去分词，表示经常性的被动行为。',
  ['speaks 是主动。', '', 'is speaking 是主动进行时。', 'has spoken 是主动完成时。', 'spoke 是主动过去式。']);

Q('被动语态', 'The house ___ when we arrived there yesterday.',
  ['painted', 'was being painted', 'is painting', 'has painted', 'paints'], 1,
  ['我们到的时候房子"正在被粉刷"，用过去进行时被动。', 'was being painted 表示"当时正在被刷"。'],
  '过去进行时被动表示过去某时正在被做的动作。',
  ['painted 是主动过去式。', '', 'is painting 是主动进行时。', 'has painted 是主动完成时。', 'paints 是主动一般现在时。']);

Q('被动语态', 'By the end of last month, all the work ___.',
  ['finished', 'had been finished', 'has finished', 'was finishing', 'finishes'], 1,
  ['by the end of last month 是过去时间点，工作在那之前已"被完成"，用过去完成时被动。', 'had been finished 表示"到上月底已全部完成"。'],
  '过去完成时被动：had been + 过去分词。',
  ['finished 是主动过去式。', '', 'has finished 是主动完成时。', 'was finishing 是主动进行时。', 'finishes 是主动一般现在时。']);

Q('被动语态', 'The meeting ___ in the main hall tomorrow afternoon.',
  ['holds', 'is to be held', 'is holding', 'has held', 'held'], 1,
  ['会议将"被举行"，用 be to be done 表示按计划将要发生的被动。', 'is to be held 表示"将于明天下午举行"。'],
  'be to be done：表示按计划将要被做的动作。',
  ['holds 是主动。', '', 'is holding 是主动进行时。', 'has held 是主动完成时。', 'held 是主动过去式。']);

Q('被动语态', 'She ___ in the traffic accident and was taken to hospital.',
  ['injured', 'was injured', 'has injured', 'is injuring', 'injures'], 1,
  ['她是"受伤"的一方，用被动。', 'was injured 表示"在事故中受伤"。'],
  '人受伤用 be injured 的被动形式，因为受伤是被动承受的。',
  ['injured 是主动，她不是伤别人。', '', 'has injured 是主动完成时。', 'is injuring 是主动进行时。', 'injures 是主动一般现在时。']);

Q('被动语态', 'The window ___ by the naughty boy yesterday afternoon.',
  ['broke', 'was broken', 'has broken', 'is breaking', 'breaks'], 1,
  ['窗户是"被打破"的，yesterday 是过去时间，用过去时被动。', 'was broken 表示"昨天下午被打破"。'],
  '及物动词的被动语态由 be + 过去分词构成，时态看 be。',
  ['broke 是主动，窗户不会自己破。', '', 'has broken 是主动完成时。', 'is breaking 是主动进行时。', 'breaks 是主动一般现在时。']);

Q('被动语态', 'Great changes ___ in my hometown since 2000.',
  ['have been taken place', 'have taken place', 'were taken place', 'are taken place', 'take place'], 1,
  ['take place 是不及物动词短语，没有被动语态，用主动。', 'have taken place 表示"自 2000 年以来发生了巨大变化"。'],
  'take place / happen / occur / appear 等不及物动词无被动语态。',
  ['take place 不能用于被动，have been taken place 是错误形式。', '', '同样错误地把不及物动词变被动。', '同上，且时态不符。', '一般现在时无法表达 since 2000 的持续。']);

Q('被动语态', 'The old man ___ good care of by his neighbors.',
  ['takes', 'is taken', 'has taken', 'is taking', 'took'], 1,
  ['老人是"被照顾"的，用被动。', 'is taken good care of 中 take care of 是短语动词，被动时保留 of。'],
  '短语动词变被动时，介词不能丢：take care of → be taken care of。',
  ['takes 是主动，老人不是照顾别人。', '', 'has taken 是主动完成时。', 'is taking 是主动进行时。', 'took 是主动过去式。']);

Q('被动语态', 'Such careless mistakes ___ by careful students.',
  ['are rarely made', 'rarely make', 'is rarely made', 'rarely made', 'have rarely make'], 0,
  ['错误是"被犯下"的，用被动，主语 mistakes 是复数。', 'are rarely made 表示"细心的学生很少犯这种错误"。'],
  '被动语态中主语为复数时，be 动词也要用复数。',
  ['', 'rarely make 是主动，错误不能自己犯。', 'is rarely made 与复数主语 mistakes 不一致。', 'rarely made 缺少 be 动词。', 'have rarely make 结构错误。']);

Q('被动语态', 'The plan ___ at the meeting and everyone agreed with it.',
  ['put forward', 'was put forward', 'has put forward', 'is putting forward', 'puts forward'], 1,
  ['计划是"被提出"的，用被动。', 'was put forward 表示"在会上被提出"。'],
  'put forward 是及物短语动词，被动形式为 be put forward。',
  ['put forward 是主动过去式。', '', 'has put forward 是主动完成时。', 'is putting forward 是主动进行时。', 'puts forward 是主动一般现在时。']);

/* ===================== 9. 比较结构（18 题） ===================== */
Q('比较结构', 'This box is three times ___ that one.',
  ['as heavy as', 'as heavy', 'heavier as', 'so heavy as', 'more heavy than'], 0,
  ['倍数 + as + 形容词原级 + as 表示"是……的几倍"。', 'three times as heavy as 意为"是那个的三倍重"。'],
  '倍数表达：倍数 + as + 原级 + as，或倍数 + 比较级 + than。',
  ['', '缺少第二个 as，比较结构不完整。', 'heavier 是比较级，不能与 as 搭配。', 'so...as 只用于否定句。', 'heavy 的比较级是 heavier，不是 more heavy。']);

Q('比较结构', 'The more you practice, ___ you will become.',
  ['the more skillful', 'more skillful', 'the most skillful', 'the skillful', 'much skillful'], 0,
  ['the + 比较级, the + 比较级 表示"越……越……"。', 'the more..., the more skillful... 前后都要加 the。'],
  'the more..., the more... 是固定结构，两个分句都要用 the + 比较级。',
  ['', '缺 the，结构不完整。', '最高级不符合"越……越……"。', '原级不能用于该结构。', 'much 不能修饰原级。']);

Q('比较结构', 'He is ___ taller than his younger brother.',
  ['very', 'much', 'too', 'so', 'more'], 1,
  ['much 可修饰比较级，表示"……得多"。', 'much taller 意为"高得多"。'],
  '修饰比较级的词：much / far / even / still / a lot / a little，不能用 very。',
  ['very 不能修饰比较级。', '', 'too 不能修饰比较级。', 'so 不能直接修饰比较级。', 'more 与 taller 重复。']);

Q('比较结构', 'She is not so ___ as her elder sister.',
  ['diligent', 'more diligent', 'most diligent', 'diligently', 'much diligent'], 0,
  ['not so + 原级 + as 表示"不如……那样"。', 'not so diligent as 意为"不如姐姐勤奋"。'],
  'so...as 用于否定比较，中间用形容词或副词原级。',
  ['', '比较级不能用于 so...as 结构。', '最高级不符合该结构。', '此处需要形容词作表语，不是副词。', 'much 不能修饰 so...as 中的原级。']);

Q('比较结构', 'The population of China is much larger than ___ of Japan.',
  ['that', 'this', 'it', 'one', 'those'], 0,
  ['比较对象是人口，用 that 指代前文的 the population（单数）。', 'that of Japan 意为"日本的人口"。'],
  '比较时用 that/those 指代前文名词，避免重复：单数用 that，复数用 those。',
  ['', 'this 指近处的事物，不能回指前文 population。', 'it 指代同一事物，会造成"中国人口比它大"的歧义。', 'one 指代同类中的一个，此处不合适。', 'population 是单数，不能用 those。']);

Q('比较结构', 'This is ___ interesting book I have ever read.',
  ['more', 'the most', 'most', 'much more', 'the more'], 1,
  ['"我读过的最有趣的书"用最高级，且要加 the。', 'the most interesting 是 interesting 的最高级。'],
  '最高级前必须加 the，多音节形容词最高级用 the most + 原级。',
  ['more 是比较级，与 I have ever read 的"最"不符。', '', '缺 the，最高级不完整。', 'much more 是比较级。', 'the more 是比较级。']);

Q('比较结构', 'He speaks English ___ fluently as a native speaker.',
  ['as', 'so', 'very', 'too', 'more'], 0,
  ['as + 副词原级 + as 表示"和……一样"。', 'as fluently as 意为"说得和母语者一样流利"。'],
  '同级比较：as + 形容词/副词原级 + as。',
  ['', 'so...as 只用于否定句。', 'very 不能用于比较结构。', 'too 不能构成同级比较。', 'more 不能与 as...as 搭配。']);

Q('比较结构', 'The harder you work, ___ progress you will make.',
  ['the more', 'more', 'the most', 'much more', 'the much'], 0,
  ['the + 比较级, the + 比较级 结构。', 'the more progress 意为"进步越大"。'],
  'the more..., the more...：前后两个分句都用 the + 比较级。',
  ['', '缺 the。', '最高级不符合该结构。', 'much more 不是该结构要求的形式。', 'the much 不是比较级。']);

Q('比较结构', 'My new computer is ___ more expensive than the old one.',
  ['very', 'far', 'too', 'so', 'much more'], 1,
  ['far 可修饰比较级，表示"……得多"。', 'far more expensive 意为"贵得多"。'],
  'far / much / even / still / a lot 都可修饰比较级，very 不行。',
  ['very 不能修饰比较级。', '', 'too 不能修饰比较级。', 'so 不能修饰比较级。', 'more 与 expensive 前的 more 重复。']);

Q('比较结构', 'This problem is ___ more difficult than that one.',
  ['very', 'much', 'too', 'so', 'most'], 1,
  ['much 修饰比较级 more difficult。', 'much more difficult 意为"难得多"。'],
  '比较级前可用 much/far/even/still 加强语气。',
  ['very 不能修饰比较级。', '', 'too 不能修饰比较级。', 'so 不能修饰比较级。', 'most 与 more 冲突。']);

Q('比较结构', 'There are ___ students in Class A as in Class B.',
  ['as many', 'as much', 'so many', 'many', 'more'], 0,
  ['as many + 可数名词复数 + as 表示"和……一样多"。', 'as many students as 意为"学生人数一样多"。'],
  '可数名词用 as many...as，不可数名词用 as much...as。',
  ['', 'much 修饰不可数名词，students 可数。', 'so many...as 只用于否定句。', '缺 as，结构不完整。', 'more 不能与 as...as 搭配。']);

Q('比较结构', 'He is the tallest ___ the three brothers.',
  ['in', 'of', 'among', 'between', 'at'], 1,
  ['三者以上比较用最高级 + of + 复数范围。', 'the tallest of the three 意为"三兄弟中最高"。'],
  '最高级 + of + 同类群体（三者以上）；in + 地点/范围。',
  ['in 后接地点或范围，不接同类群体。', '', 'among 也可，但 of the three 更常见；本题按标准搭配选 of。', 'between 只用于两者。', 'at 不表范围。']);

Q('比较结构', 'The higher the mountain is, ___ the air becomes.',
  ['the thin', 'the thinner', 'thinner', 'the thinnest', 'more thin'], 1,
  ['the + 比较级, the + 比较级 结构，thin 的比较级是 thinner。', 'the thinner 表示"空气越稀薄"。'],
  'the more..., the more... 结构中比较级要正确变化，thin → thinner。',
  ['the thin 是原级，不符合结构。', '', '缺 the。', '最高级不符合"越……越……"。', 'thin 的比较级是 thinner，不是 more thin。']);

Q('比较结构', 'I have never seen ___ a beautiful sunset before.',
  ['so', 'such', 'very', 'too', 'as'], 1,
  ['such + a + 形容词 + 名词，such a beautiful sunset。', 'such a beautiful sunset 意为"如此美的日落"。'],
  'such + a/an + adj. + n.；so + adj. + a/an + n.（较少用）。',
  ['so 后直接接形容词，不能说 so a beautiful sunset。', '', 'very 不能用于此感叹/比较结构。', 'too 不符合句意。', 'as 不构成该结构。']);

Q('比较结构', 'She sings ___ better than anyone else in the choir.',
  ['very', 'much', 'too', 'so', 'more'], 1,
  ['much 修饰比较级 better。', 'much better 意为"好得多"。'],
  '修饰比较级用 much/far/even/still，不用 very。',
  ['very 不能修饰比较级。', '', 'too 不能修饰比较级。', 'so 不能修饰比较级。', 'more 与 better 重复。']);

Q('比较结构', 'This dictionary is ___ than that one for beginners.',
  ['useful', 'more useful', 'most useful', 'the most useful', 'as useful'], 1,
  ['than 提示比较级，useful 是多音节词，用 more useful。', 'more useful than 意为"对初学者更有用"。'],
  '多音节形容词比较级用 more + 原级；than 是比较级的标志。',
  ['useful 是原级，不能与 than 搭配。', '', '最高级不能与 than 连用。', 'the most useful 是最高级。', 'as useful 需要第二个 as。']);

Q('比较结构', 'It is ___ colder today than it was yesterday.',
  ['very', 'even', 'too', 'so', 'much more'], 1,
  ['even 修饰比较级 colder，表示"甚至更冷"。', 'even colder 意为"今天更冷"。'],
  'even / still / much / far 都可修饰比较级，even 强调递进。',
  ['very 不能修饰比较级。', '', 'too 不能修饰比较级。', 'so 不能修饰比较级。', 'more 与 colder 重复。']);

Q('比较结构', 'He works ___ hard as his father does.',
  ['as', 'so', 'very', 'too', 'more'], 0,
  ['as + 副词原级 + as 表示"和……一样努力"。', 'as hard as 意为"和他父亲一样努力"。'],
  '肯定同级比较用 as...as；否定可用 not so...as。',
  ['', 'so...as 只用于否定句。', 'very 不用于比较结构。', 'too 不构成同级比较。', 'more 不能与 as...as 搭配。']);

/* ===================== 10. 介词搭配（18 题） ===================== */
Q('介词搭配', 'He is very good ___ playing the piano.',
  ['at', 'in', 'on', 'for', 'with'], 0,
  ['be good at doing sth 是固定搭配，表示"擅长做某事"。', 'good at playing 意为"擅长弹钢琴"。'],
  'be good at（擅长）/ be good for（对……有益）/ be good with（善于与……相处）。',
  ['', 'be good in 不是表示"擅长"的常用搭配。', 'be good on 不是该含义。', 'be good for 意为"对……有益"。', 'be good with 意为"善于应付"。']);

Q('介词搭配', 'She is deeply interested ___ classical music.',
  ['at', 'in', 'on', 'for', 'with'], 1,
  ['be interested in 是固定搭配。', 'interested in music 意为"对音乐感兴趣"。'],
  'be interested in sth/doing sth：对……感兴趣。',
  ['interested 不与 at 搭配。', '', 'interested 不与 on 搭配。', 'interested 不与 for 搭配。', 'interested 不与 with 搭配。']);

Q('介词搭配', 'We should be responsible ___ our own actions.',
  ['to', 'for', 'of', 'with', 'at'], 1,
  ['be responsible for 表示"对……负责"。', 'responsible for our actions 意为"对我们的行为负责"。'],
  'be responsible for（对……负责）/ be responsible to sb（对某人负责）。',
  ['responsible to 后接人，此处接的是行为。', '', 'responsible 不与 of 搭配。', 'responsible 不与 with 搭配。', 'responsible 不与 at 搭配。']);

Q('介词搭配', 'The book consists ___ ten chapters and an index.',
  ['in', 'of', 'from', 'with', 'by'], 1,
  ['consist of 表示"由……组成"。', 'consists of ten chapters 意为"由十章组成"。'],
  'consist of = be composed of（由……组成），consist in = 在于。',
  ['consist in 意为"在于"，不表组成。', '', 'consist 不与 from 搭配。', 'consist 不与 with 搭配。', 'consist 不与 by 搭配。']);

Q('介词搭配', 'He insisted ___ going there alone despite our advice.',
  ['in', 'on', 'at', 'for', 'to'], 1,
  ['insist on doing sth 表示"坚持做某事"。', 'insisted on going 意为"坚持要独自去"。'],
  'insist on / persist in：坚持。insist on 后接动名词。',
  ['insist in 不是标准搭配。', '', 'insist 不与 at 搭配。', 'insist 不与 for 搭配。', 'insist 不与 to 搭配。']);

Q('介词搭配', 'They arrived ___ Beijing early yesterday morning.',
  ['at', 'in', 'on', 'to', 'for'], 1,
  ['arrive in + 大地方（城市、国家），arrive at + 小地方。', 'Beijing 是城市，用 arrive in。'],
  'arrive in 大地点 / arrive at 小地点；reach 直接接宾语。',
  ['at 用于小地点，如车站、机场。', '', 'arrive 不与 on 搭配。', 'arrive 不与 to 搭配。', 'arrive 不与 for 搭配。']);

Q('介词搭配', 'I am looking forward ___ hearing from you soon.',
  ['to', 'for', 'at', 'in', 'on'], 0,
  ['look forward to doing sth 是固定搭配，to 是介词。', 'looking forward to hearing 意为"期待收到你的消息"。'],
  'look forward to + 名词/动名词：期待。to 是介词，后面接 doing。',
  ['', 'look forward for 不是标准搭配。', 'look forward at 错误。', 'look forward in 错误。', 'look forward on 错误。']);

Q('介词搭配', 'She is terribly afraid ___ snakes and spiders.',
  ['from', 'of', 'at', 'with', 'to'], 1,
  ['be afraid of 表示"害怕"。', 'afraid of snakes 意为"怕蛇"。'],
  'be afraid of（害怕）/ be afraid to do（不敢做）/ be afraid that（恐怕）。',
  ['afraid from 不是标准搭配。', '', 'afraid at 错误。', 'afraid with 错误。', 'afraid to 后接动词，不接名词。']);

Q('介词搭配', 'He finally succeeded ___ passing the entrance examination.',
  ['at', 'in', 'on', 'for', 'to'], 1,
  ['succeed in doing sth 表示"成功做某事"。', 'succeeded in passing 意为"通过了考试"。'],
  'succeed in + 动名词：成功做某事。',
  ['succeed at 不是标准搭配。', '', 'succeed 不与 on 搭配。', 'succeed 不与 for 搭配。', 'succeed 不与 to 搭配。']);

Q('介词搭配', 'The meeting will begin ___ nine o\'clock sharp.',
  ['in', 'at', 'on', 'for', 'by'], 1,
  ['具体钟点前用 at。', 'at nine o\'clock 意为"九点整"。'],
  '时间介词：at + 钟点，on + 具体某天，in + 月份/年份/较长时段。',
  ['in 用于月份、年份、季节。', '', 'on 用于具体某一天。', 'for 表示持续时间。', 'by 表示"不迟于"。']);

Q('介词搭配', 'The young man was accused ___ stealing a car.',
  ['with', 'of', 'for', 'in', 'at'], 1,
  ['be accused of 表示"被指控"。', 'accused of stealing 意为"被指控偷车"。'],
  'be accused of / be charged with：被指控。',
  ['accused with 搭配错误（charge 才用 with）。', '', 'accused for 不是标准搭配。', 'accused in 错误。', 'accused at 错误。']);

Q('介词搭配', 'Whether we go or not depends ___ the weather.',
  ['in', 'on', 'at', 'for', 'with'], 1,
  ['depend on 表示"取决于"。', 'depends on the weather 意为"取决于天气"。'],
  'depend on / rely on：依赖、取决于。',
  ['depend in 不是标准搭配。', '', 'depend at 错误。', 'depend for 错误。', 'depend with 错误。']);

Q('介词搭配', 'The city is famous ___ its ancient temples and gardens.',
  ['as', 'for', 'with', 'in', 'at'], 1,
  ['be famous for 表示"因……而著名"。', 'famous for its temples 意为"以古寺闻名"。'],
  'be famous for（因……闻名）/ be famous as（作为……闻名）。',
  ['famous as 后接身份，如 famous as a writer。', '', 'famous with 不是标准搭配。', 'famous in 后接地范围。', 'famous at 错误。']);

Q('介词搭配', 'We must prevent him ___ smoking in the office.',
  ['to', 'from', 'of', 'for', 'against'], 1,
  ['prevent sb from doing sth 是固定搭配。', 'prevent him from smoking 意为"阻止他吸烟"。'],
  'prevent / stop sb from doing sth；keep sb from doing sth 同理。',
  ['prevent sb to do 不是标准结构。', '', 'prevent of 搭配错误。', 'prevent for 错误。', 'prevent against 错误。']);

Q('介词搭配', 'She has been engaged ___ writing her second novel.',
  ['with', 'in', 'on', 'at', 'to'], 1,
  ['be engaged in 表示"忙于、从事于"。', 'engaged in writing 意为"忙于写小说"。'],
  'be engaged in（从事）/ be engaged to（与某人订婚）。',
  ['engaged with 不是该含义。', '', 'engaged on 不是标准搭配。', 'engaged at 错误。', 'engaged to 后接人，表订婚。']);

Q('介词搭配', 'The key ___ success lies in persistence and hard work.',
  ['of', 'to', 'for', 'with', 'at'], 1,
  ['the key to 表示"……的关键"，to 是介词。', 'the key to success 意为"成功的关键"。'],
  'key / answer / solution / entrance 后接 to，表示"……的（钥匙/答案/入口）"。',
  ['key of 不是标准搭配。', '', 'key for 不是该含义。', 'key with 错误。', 'key at 错误。']);

Q('介词搭配', 'After a month in London, I am used ___ the local weather.',
  ['with', 'to', 'for', 'at', 'in'], 1,
  ['be used to sth 表示"习惯于"。', 'used to the weather 意为"习惯了当地天气"。'],
  'be used to + 名词/doing：习惯于；used to do：过去常常。',
  ['used with 不是标准搭配。', '', 'used for 意为"用于"。', 'used at 错误。', 'used in 意为"用于某方面"。']);

Q('介词搭配', 'He apologized ___ the manager for being late again.',
  ['to', 'for', 'at', 'with', 'in'], 0,
  ['apologize to sb for sth：向某人道歉。', 'apologized to the manager 意为"向经理道歉"。'],
  'apologize to sb for (doing) sth：先接道歉对象，再接原因。',
  ['', 'for 后接原因，但此处缺道歉对象。', 'apologize at 错误。', 'apologize with 错误。', 'apologize in 错误。']);

/* ===================== 11. 词汇辨析（18 题） ===================== */
Q('词汇辨析', 'The new tax policy will ___ the profits of small companies.',
  ['affect', 'effect', 'effort', 'afford', 'offer'], 0,
  ['affect 是动词，意为"影响"。', 'will affect the profits 意为"将影响利润"。'],
  'affect 是动词（影响），effect 是名词（影响、效果），二者常被混淆。',
  ['', 'effect 作动词时意为"实现"，不表"影响"。', 'effort 是名词"努力"。', 'afford 意为"负担得起"。', 'offer 意为"提供"。']);

Q('词汇辨析', 'The ___ of the new policy on the market was immediate.',
  ['affect', 'effect', 'effort', 'affair', 'afford'], 1,
  ['effect 是名词，意为"影响、效果"。', 'The effect of the policy 意为"政策的效果"。'],
  'the effect of sth：……的效果/影响，effect 作名词。',
  ['affect 是动词，不能作主语中心词。', '', 'effort 意为"努力"。', 'affair 意为"事务"。', 'afford 是动词。']);

Q('词汇辨析', 'It took him a while to ___ to the new working environment.',
  ['adopt', 'adapt', 'accept', 'receive', 'apply'], 1,
  ['adapt to 表示"适应"。', 'adapt to the environment 意为"适应新环境"。'],
  'adapt to（适应）/ adopt（采纳、收养），拼写相近易混。',
  ['adopt 意为"采纳、收养"，不表适应。', '', 'accept 意为"接受"，不接 to。', 'receive 意为"收到"。', 'apply 意为"申请、应用"。']);

Q('词汇辨析', 'The committee decided to ___ the new safety regulations.',
  ['adapt', 'adopt', 'accept', 'adapt to', 'admit'], 1,
  ['adopt 表示"采纳、通过"。', 'adopt the regulations 意为"采纳新规定"。'],
  'adopt = 采纳/采用；adapt = 适应/改编。',
  ['adapt 意为"改编、适应"，与"采纳规定"不符。', '', 'accept 是"接受"，不如 adopt 正式。', 'adapt to 后接宾语，结构不符。', 'admit 意为"承认"。']);

Q('词汇辨析', 'The sun ___ in the east and sets in the west.',
  ['raises', 'rises', 'arises', 'arouses', 'lifts'], 1,
  ['rise 是不及物动词，意为"升起"。', 'The sun rises 意为"太阳升起"。'],
  'rise 不及物（自己升起）；raise 及物（举起某物）。',
  ['raise 是及物动词，需要宾语。', '', 'arise 意为"出现、产生"。', 'arouse 意为"唤起"。', 'lift 意为"举起"，及物。']);

Q('词汇辨析', 'Please ___ your hand if you know the answer.',
  ['rise', 'raise', 'arise', 'arouse', 'rose'], 1,
  ['raise 是及物动词，后接宾语 your hand。', 'raise your hand 意为"举手"。'],
  'raise + 宾语（举手、提高）；rise 不及物（上升）。',
  ['rise 不能带宾语。', '', 'arise 意为"产生"。', 'arouse 意为"激起"。', 'rose 是 rise 的过去式，不及物。']);

Q('词汇辨析', 'This is a ___ matter, so I would rather not discuss it publicly.',
  ['personal', 'personnel', 'person', 'personality', 'personally'], 0,
  ['personal 是形容词，意为"个人的、私人的"。', 'a personal matter 意为"私事"。'],
  'personal（形容词，个人的）/ personnel（名词，全体人员、人事部门）。',
  ['', 'personnel 是名词，意为"人员"。', 'person 是名词"人"。', 'personality 是名词"个性"。', 'personally 是副词。']);

Q('词汇辨析', 'All new employees must report to the ___ department on Monday.',
  ['personal', 'personnel', 'person', 'personality', 'personally'], 1,
  ['personnel department 意为"人事部门"。', 'report to personnel 意为"到人事部报到"。'],
  'personnel 作名词指"全体人员"，也指"人事部门"。',
  ['personal 是形容词，不能修饰 department 表"人事"。', '', 'person 是单个人。', 'personality 是个性。', 'personally 是副词。']);

Q('词汇辨析', 'I ___ an email from the company this morning.',
  ['received', 'accepted', 'received from', 'took', 'accepted from'], 0,
  ['receive 表示"收到"（客观动作）。', 'received an email 意为"收到一封邮件"。'],
  'receive 收到（不一定接受）；accept 接受（主观同意）。',
  ['', 'accept 意为"接受"，强调主观同意。', 'received from 后应接地对象，此处已有 from 短语，重复。', 'took 意为"拿"。', '搭配不当。']);

Q('词汇辨析', 'She ___ her old friend at the railway station yesterday.',
  ['met', 'met with', 'encountered with', 'came across with', 'ran into with'], 0,
  ['meet sb 表示"遇见某人"（及物）。', 'met her friend 意为"遇见了老朋友"。'],
  'meet sb（遇见/会见）；come across / run into 后面直接接人，不加 with。',
  ['', 'meet with 多指"遭遇（困难）"，不用于偶遇熟人。', 'encounter 是及物动词，不加 with。', 'come across 后面不加 with。', 'run into 后面不加 with。']);

Q('词汇辨析', 'The weather was so ___ that we decided to have a picnic.',
  ['pleasant', 'pleased', 'pleasing', 'pleasure', 'please'], 0,
  ['pleasant 形容事物"令人愉快的"。', 'a pleasant weather 意为"宜人的天气"。'],
  'pleasant 修饰事物；pleased 修饰人（人感到满意）；pleasure 是名词。',
  ['', 'pleased 形容人感到高兴，不能修饰 weather。', 'pleasing 也可，但不如 pleasant 常用；本题按"宜人天气"选 pleasant。', 'pleasure 是名词。', 'please 是动词。']);

Q('词汇辨析', 'The manager was very ___ with the results of the survey.',
  ['pleasant', 'pleased', 'pleasing', 'pleasure', 'please'], 1,
  ['be pleased with 表示"对……满意"，主语是人。', 'pleased with the results 意为"对结果满意"。'],
  'pleased 用于人感到满意；pleasant 用于事物令人愉快。',
  ['pleasant 修饰事物，不形容人的感受。', '', 'pleasing 多修饰事物。', 'pleasure 是名词。', 'please 是动词。']);

Q('词汇辨析', 'This is a ___ example of modern architecture in the 1920s.',
  ['classic', 'classical', 'class', 'classify', 'classicist'], 0,
  ['classic 意为"经典的、典型的"。', 'a classic example 意为"典型例子"。'],
  'classic（经典的、典型的）/ classical（古典的，多指古希腊罗马或古典音乐）。',
  ['', 'classical 指"古典的"，如 classical music，修饰建筑风格时语义不同。', 'class 是名词"班级、阶级"。', 'classify 是动词。', 'classicist 是名词"古典主义者"。']);

Q('词汇辨析', 'She is fond of ___ music, especially Beethoven and Mozart.',
  ['classic', 'classical', 'class', 'classify', 'classicist'], 1,
  ['classical music 是固定说法"古典音乐"。', 'classical music 指贝多芬、莫扎特这类作品。'],
  'classical music（古典音乐）是固定搭配，不能用 classic。',
  ['classic music 不是标准说法。', '', 'class 是名词。', 'classify 是动词。', 'classicist 指人。']);

Q('词汇辨析', 'He ___ 500 yuan from the bank to pay for the trip.',
  ['withdrew', 'withdraw', 'drew', 'took out of', 'withdrawn'], 0,
  ['withdraw 的过去式是 withdrew，意为"取（款）"。', 'withdrew 500 yuan 意为"取了五百元"。'],
  'withdraw（取款）的过去式 withdrew，过去分词 withdrawn。',
  ['', 'withdraw 是原形，与过去语境不符。', 'drew 需要搭配 out，且不如 withdraw 准确。', 'took out of 结构不完整。', 'withdrawn 是过去分词。']);

Q('词汇辨析', 'The company\'s annual ___ has grown steadily over five years.',
  ['profit', 'benefit', 'advantage', 'interest', 'income'], 0,
  ['profit 指"利润"（收入减成本）。', 'annual profit 意为"年利润"。'],
  'profit 利润 / income 收入 / benefit 好处、福利，三者不同。',
  ['', 'benefit 指"益处、福利"，不指利润。', 'advantage 指"优势"。', 'interest 指"利息、兴趣"。', 'income 指"收入"，未扣成本。']);

Q('词汇辨析', 'He has a good ___ of humor and is popular among colleagues.',
  ['sense', 'feeling', 'sensation', 'meaning', 'idea'], 0,
  ['a sense of humor 是固定搭配"幽默感"。', 'a good sense of humor 意为"很好的幽默感"。'],
  'a sense of humor / a sense of duty / a sense of direction：固定搭配用 sense。',
  ['', 'feeling 指"感觉"，不构成该搭配。', 'sensation 指"感觉、轰动"。', 'meaning 指"意义"。', 'idea 指"想法"。']);

Q('词汇辨析', 'The ___ of the meeting is to discuss the new budget.',
  ['purpose', 'reason', 'cause', 'result', 'effect'], 0,
  ['purpose 意为"目的"。', 'The purpose of the meeting 意为"会议的目的"。'],
  'purpose 目的 / reason 原因 / cause 起因 / result 结果，注意语义区别。',
  ['', 'reason 指"原因"，与"会议目的"不符。', 'cause 指"起因"。', 'result 指"结果"。', 'effect 指"效果、影响"。']);

/* ===================== 12. 短语动词（18 题） ===================== */
Q('短语动词', 'I cannot put ___ with the noise from the construction site any longer.',
  ['up', 'on', 'off', 'in', 'out'], 0,
  ['put up with 表示"忍受"。', 'cannot put up with the noise 意为"再也无法忍受噪音"。'],
  'put up with = 忍受；put off = 推迟；put on = 穿上。',
  ['', 'put on 意为"穿上、上演"。', 'put off 意为"推迟"。', 'put in 意为"提交、插入"。', 'put out 意为"熄灭"。']);

Q('短语动词', 'The team came ___ with an innovative solution to the problem.',
  ['up', 'on', 'off', 'in', 'out'], 0,
  ['come up with 表示"想出、提出"。', 'came up with a solution 意为"想出了解决方案"。'],
  'come up with = 想出（主意、方案）。',
  ['', 'come on 意为"加油、上场"。', 'come off 意为"脱落、成功"。', 'come in 意为"进来"。', 'come out 意为"出版、出现"。']);

Q('短语动词', 'The meeting was put ___ until next Friday because of the storm.',
  ['up', 'off', 'on', 'out', 'in'], 1,
  ['put off 表示"推迟"。', 'put off until next Friday 意为"推迟到下周五"。'],
  'put off = 推迟；put up with = 忍受。',
  ['put up 意为"搭建、举起"。', '', 'put on 意为"穿上、上演"。', 'put out 意为"熄灭"。', 'put in 意为"提交"。']);

Q('短语动词', 'She turned ___ the light before leaving the room.',
  ['on', 'off', 'up', 'down', 'out'], 1,
  ['turn off 表示"关掉（电器、灯）"。', 'turned off the light 意为"关灯"。'],
  'turn off 关掉 / turn on 打开 / turn up 调高 / turn down 调低。',
  ['turn on 意为"打开"，与 before leaving 的节能逻辑相反。', '', 'turn up 意为"调高音量"。', 'turn down 意为"调低、拒绝"。', 'turn out 意为"结果是"。']);

Q('短语动词', 'We must carry ___ the plan even if there are difficulties.',
  ['on', 'out', 'off', 'through', 'away'], 1,
  ['carry out 表示"实施、执行"。', 'carry out the plan 意为"执行计划"。'],
  'carry out = 执行、实施；carry on = 继续。',
  ['carry on 意为"继续"，后接动名词或单独使用，不接 the plan。', '', 'carry off 意为"成功完成、拿走"。', 'carry through 意为"帮某人渡过难关"。', 'carry away 意为"拿走、冲走"。']);

Q('短语动词', 'He ran ___ of money before the end of the month.',
  ['out', 'off', 'away', 'over', 'into'], 0,
  ['run out of 表示"用完、耗尽"。', 'ran out of money 意为"钱用完了"。'],
  'run out of = 用完（主语是人）；run out = 用完（主语是被用物）。',
  ['', 'run off 意为"跑掉、复印"。', 'run away 意为"逃跑"。', 'run over 意为"碾过"。', 'run into 意为"偶遇、撞上"。']);

Q('短语动词', 'The plane took ___ at eight o\'clock in the morning.',
  ['off', 'on', 'up', 'out', 'in'], 0,
  ['take off 表示"起飞"，也指"脱下"。', 'took off at eight 意为"八点起飞"。'],
  'take off 起飞/脱下；take on 承担；take up 占据、开始从事。',
  ['', 'take on 意为"承担、呈现"。', 'take up 意为"占据、开始从事"。', 'take out 意为"取出"。', 'take in 意为"吸收、欺骗"。']);

Q('短语动词', 'Please turn ___ the radio; I want to listen to the news.',
  ['off', 'on', 'down', 'up', 'over'], 1,
  ['turn on 表示"打开（电器）"。', 'turn on the radio 意为"打开收音机"。'],
  'turn on 打开 / turn off 关掉，注意方向不要反。',
  ['turn off 意为"关掉"，与"想听新闻"矛盾。', '', 'turn down 意为"调低音量"。', 'turn up 意为"调高音量"，但此处尚未打开。', 'turn over 意为"翻转"。']);

Q('短语动词', 'The car broke ___ on the highway and we had to call for help.',
  ['down', 'off', 'up', 'out', 'in'], 0,
  ['break down 表示"（车辆、机器）出故障"。', 'broke down 意为"抛锚了"。'],
  'break down 出故障/崩溃；break out 爆发；break up 分手、解散。',
  ['', 'break off 意为"中断、折断"。', 'break up 意为"分手、解散"。', 'break out 意为"爆发"。', 'break in 意为"闯入"。']);

Q('短语动词', 'The teacher went ___ the answers with the whole class.',
  ['over', 'on', 'off', 'through', 'by'], 0,
  ['go over 表示"过一遍、复习、检查"。', 'went over the answers 意为"把答案过了一遍"。'],
  'go over = 复习/检查；go through = 经历/仔细检查。',
  ['', 'go on 意为"继续"。', 'go off 意为"爆炸、响起"。', 'go through 强调"经历"，与"过一遍答案"略有差别，本题按 go over 判分。', 'go by 意为"经过、依照"。']);

Q('短语动词', 'If you don\'t know the word, look it ___ in the dictionary.',
  ['up', 'for', 'at', 'after', 'into'], 0,
  ['look up 表示"（在词典中）查"。', 'look it up 意为"查一下它"。'],
  'look up 查阅；look after 照顾；look into 调查；look for 寻找。',
  ['', 'look for 意为"寻找"。', 'look at 意为"看"。', 'look after 意为"照顾"。', 'look into 意为"调查"。']);

Q('短语动词', 'She takes ___ her mother in both appearance and character.',
  ['after', 'on', 'up', 'over', 'in'], 0,
  ['take after 表示"（长相或性格）像"。', 'takes after her mother 意为"像她妈妈"。'],
  'take after = 长得像/性格像（家人）。',
  ['', 'take on 意为"承担"。', 'take up 意为"占据、开始从事"。', 'take over 意为"接管"。', 'take in 意为"吸收、欺骗"。']);

Q('短语动词', 'He gave ___ smoking three years ago for the sake of his health.',
  ['up', 'in', 'out', 'away', 'off'], 0,
  ['give up 表示"放弃、戒掉"。', 'gave up smoking 意为"戒烟"。'],
  'give up = 放弃、戒除，后接名词或动名词。',
  ['', 'give in 意为"屈服、让步"。', 'give out 意为"分发、耗尽"。', 'give away 意为"赠送、泄露"。', 'give off 意为"发出（气味、光）"。']);

Q('短语动词', 'We need to figure ___ how to solve this technical problem.',
  ['out', 'on', 'up', 'in', 'off'], 0,
  ['figure out 表示"弄明白、想出"。', 'figure out how to solve 意为"弄明白怎么解决"。'],
  'figure out = 弄清楚、计算出。',
  ['', 'figure on 意为"指望"。', 'figure up 意为"合计"。', 'figure in 意为"把……计算在内"。', 'figure 不与 off 搭配。']);

Q('短语动词', 'He showed ___ at the party two hours late without any explanation.',
  ['up', 'off', 'in', 'out', 'on'], 0,
  ['show up 表示"出现、露面"。', 'showed up at the party 意为"在聚会上露面"。'],
  'show up = 出现、露面；show off = 炫耀。',
  ['', 'show off 意为"炫耀"。', 'show in 意为"领某人进来"。', 'show out 意为"送某人出去"。', 'show on 不是常用搭配。']);

Q('短语动词', 'She has to look ___ her younger sister while her parents are away.',
  ['after', 'for', 'up', 'into', 'at'], 0,
  ['look after 表示"照顾"。', 'look after her sister 意为"照顾妹妹"。'],
  'look after = 照顾；look for = 寻找。',
  ['', 'look for 意为"寻找"。', 'look up 意为"查阅、抬头看"。', 'look into 意为"调查"。', 'look at 意为"看"。']);

Q('短语动词', 'They set ___ a new company focusing on green energy last year.',
  ['up', 'out', 'off', 'in', 'on'], 0,
  ['set up 表示"建立、创办"。', 'set up a company 意为"创办一家公司"。'],
  'set up = 建立、创办；set off = 出发、引发。',
  ['', 'set out 意为"出发、着手"。', 'set off 意为"出发"。', 'set in 意为"开始（季节、坏天气）"。', 'set on 意为"攻击"。']);

Q('短语动词', 'The outdoor concert was called ___ because of the heavy rain.',
  ['off', 'on', 'up', 'out', 'in'], 0,
  ['call off 表示"取消"。', 'called off 意为"被取消"。'],
  'call off = 取消；call on = 拜访、号召；call up = 打电话。',
  ['', 'call on 意为"拜访"。', 'call up 意为"打电话"。', 'call out 意为"大声喊"。', 'call in 意为"召来"。']);

/* ===================== 13. 倒装句（18 题） ===================== */
Q('倒装句', 'Never ___ I seen such a magnificent view in my life.',
  ['have', 'had', 'did', 'do', 'was'], 0,
  ['否定词 never 置于句首，句子部分倒装，助动词提前。', 'Never have I seen 是现在完成时的倒装。'],
  '否定词（never/hardly/little/seldom）置于句首时，助动词提到主语前。',
  ['', 'had 需要过去完成时的语境，此处 in my life 指到现在。', 'did 与 seen 不能搭配。', 'do 与 seen 不能搭配。', 'was 不能与 seen 搭配。']);

Q('倒装句', 'Only then ___ he realize the importance of hard work.',
  ['did', 'does', 'was', 'had', 'do'], 0,
  ['only + 状语置于句首，主句部分倒装，过去时用 did。', 'did he realize 意为"他才意识到"。'],
  'only + 状语/从句置于句首时，主句倒装；但 only 修饰主语时不倒装。',
  ['', 'does 与 then 的过去语境不符。', 'was 不能与 realize 搭配。', 'had realized 需要完成时语境。', 'do 时态不符。']);

Q('倒装句', 'Not until he came home ___ he know the truth about the accident.',
  ['did', 'does', 'had', 'was', 'do'], 0,
  ['not until 置于句首，主句倒装，过去时用 did。', 'did he know 意为"他才知道"。'],
  'Not until 置于句首：主句倒装，用 did/does/has 等助动词。',
  ['', 'does 时态不符。', 'had known 需要完成时语境。', 'was 不能与 know 搭配。', 'do 时态不符。']);

Q('倒装句', 'Hardly ___ he arrived when it began to rain heavily.',
  ['did', 'had', 'has', 'was', 'does'], 1,
  ['hardly...when 句型中，hardly 置于句首，主句用过去完成时倒装。', 'Had he arrived 是 had he arrived 的倒装形式。'],
  'hardly/scarcely...when 用过去完成时倒装，表示"一……就……"。',
  ['did 与 when 句型不匹配。', '', 'has arrived 时态不符。', 'was 不能与 arrived 搭配。', 'does 时态不符。']);

Q('倒装句', 'So loudly ___ he speak that everyone in the hall heard him.',
  ['did', 'does', 'was', 'had', 'do'], 0,
  ['so + 副词置于句首，主句倒装，过去时用 did。', 'did he speak 意为"他说得如此大声"。'],
  'so + adj./adv. ... that 置于句首时，主句倒装。',
  ['', 'does 时态不符。', 'was 不能与 speak 搭配。', 'had spoken 需要完成时。', 'do 时态不符。']);

Q('倒装句', 'Here ___ the bus we have been waiting for.',
  ['comes', 'come', 'came', 'coming', 'is coming'], 0,
  ['here 置于句首，主语是单数 the bus，用 comes。', 'Here comes the bus 意为"车来了"。'],
  'here/there 置于句首时完全倒装，谓语与后面的主语保持一致。',
  ['', 'come 与单数主语 the bus 不一致。', 'came 时态与 have been waiting 的现在语境不符。', 'coming 不能单独作谓语。', 'is coming 也可，但 Here comes 是固定倒装句式。']);

Q('倒装句', 'There ___ the bell for the end of the class.',
  ['goes', 'go', 'went', 'going', 'is going'], 0,
  ['there 置于句首，主语 the bell 是单数，用 goes。', 'There goes the bell 意为"下课铃响了"。'],
  'there/here + 谓语 + 主语：完全倒装，谓语随主语变化。',
  ['', 'go 与单数 the bell 不一致。', 'went 与现在语境不符。', 'going 不能作谓语。', 'is going 语序与固定句式不符。']);

Q('倒装句', 'Nowhere ___ I find such a friendly and peaceful town.',
  ['could', 'can', 'was', 'did', 'do'], 0,
  ['nowhere 是否定词置于句首，句子倒装。', 'Nowhere could I find 意为"我找不到"。'],
  '否定意义的副词（nowhere/never/little）置于句首，助动词提前。',
  ['', 'can 时态与语境可通，但本句按过去经历选 could 更贴切。', 'was 不能与 find 搭配。', 'did find 也可，但 could 更自然。', 'do 时态不符。']);

Q('倒装句', 'Little ___ he know that his wife had prepared a surprise for him.',
  ['did', 'does', 'was', 'had', 'do'], 0,
  ['little 置于句首表否定，主句倒装，过去时用 did。', 'Little did he know 意为"他几乎不知道"。'],
  'little 置于句首表示"几乎不"，句子部分倒装。',
  ['', 'does 时态不符。', 'was 不能与 know 搭配。', 'had known 需要完成时。', 'do 时态不符。']);

Q('倒装句', 'Under no circumstances ___ we give up our principles.',
  ['should', 'we should', 'do', 'are', 'shall we'], 0,
  ['under no circumstances 是否定状语置于句首，句子倒装。', 'should we give up 意为"我们绝不应放弃"。'],
  '含否定意义的介词短语（under no circumstances/in no case）置于句首时倒装。',
  ['', '语序未倒装，不符合该结构。', 'do 与 give up 时态语义不符。', 'are 不能与 give up 搭配。', 'shall we 是疑问语序，不是陈述倒装。']);

Q('倒装句', '___ I a bird, I would fly to you across the mountains.',
  ['Were', 'Was', 'Am', 'If', 'Had'], 0,
  ['虚拟条件句省略 if，把 were 提到主语前：Were I a bird = If I were a bird。', 'Were I 是倒装虚拟。'],
  '虚拟条件句省略 if 时，were/had/should 提到主语前构成倒装。',
  ['', 'was 不能用于该倒装虚拟。', 'am 是陈述语气。', 'if 保留则无需倒装，且与后面的语序冲突。', 'had 用于过去完成时的倒装，此处是与现在相反。']);

Q('倒装句', 'Had he studied harder last year, he would have been admitted to that university.',
  ['If', 'Had', 'Were', 'Should', 'Have'], 1,
  ['与过去事实相反的虚拟条件句省略 if，had 提前构成倒装。', 'Had he studied = If he had studied。'],
  'Had + 主语 + done = If + 主语 + had done，表示与过去相反。',
  ['保留 if 会造成"if he studied"结构缺失 had。', '', 'were 用于与现在相反的情况。', 'should 用于与将来相反的情况。', 'have 不能构成该倒装。']);

Q('倒装句', 'Should it ___ tomorrow, the sports meeting would be postponed.',
  ['rain', 'rains', 'rained', 'raining', 'be rained'], 0,
  ['省略 if 的将来虚拟：Should it rain = If it should rain。', 'should 提前后动词用原形。'],
  'Should + 主语 + 动词原形，表示对将来的假设，是 if 从句的倒装形式。',
  ['', 'rains 是第三人称单数，倒装后应用原形。', 'rained 与 should 不搭配。', 'raining 不能作谓语。', 'rain 是不及物动词，无被动。']);

Q('倒装句', 'Not only ___ he sing well, but he also dances beautifully.',
  ['does', 'do', 'did', 'is', 'has'], 0,
  ['not only 置于句首，主句部分倒装，第三人称单数用 does。', 'does he sing well 意为"他不仅唱得好"。'],
  'Not only 置于句首时，所在分句倒装；but also 后的分句不倒装。',
  ['', 'do 与第三人称单数 he 不一致。', 'did 时态与 dances 的现在时不一致。', 'is 不能与 sing 搭配。', 'has 不能与 sing 搭配。']);

Q('倒装句', 'Neither ___ I know the answer to this question.',
  ['do', 'does', 'did', 'am', 'have'], 0,
  ['neither 置于句首表示"也不"，用 do I 构成倒装。', 'Neither do I know 意为"我也不知道"。'],
  'neither/nor 置于句首表示"也不"，用"助动词 + 主语"倒装。',
  ['', 'does 与主语 I 不搭配。', 'did 与现在语境不符。', 'am 不能与 know 搭配。', 'have known 需要完成时。']);

Q('倒装句', 'So ___ was the weather that we decided to stay indoors all day.',
  ['hot', 'hotly', 'heat', 'hotter', 'hottest'], 0,
  ['so + 形容词置于句首，句子倒装，此处用 hot。', 'So hot was the weather that 意为"天气如此热以至于"。'],
  'so + adj. 置于句首时，主句倒装，形容词保持原级。',
  ['', 'hotly 是副词，不能作表语。', 'heat 是名词。', 'hotter 是比较级，不符合 so...that 结构。', 'hottest 是最高级。']);

Q('倒装句', 'Only when you try it yourself ___ you understand how difficult it is.',
  ['will', 'do', 'did', 'are', 'have'], 0,
  ['only + 状语从句置于句首，主句倒装，将来含义用 will。', 'will you understand 意为"你才会明白"。'],
  'Only + 状语从句置于句首时，主句倒装，但从句本身不倒装。',
  ['', 'do 与 understand 的将来含义不符。', 'did 时态不符。', 'are 不能与 understand 搭配。', 'have understood 需要完成时语境。']);

Q('倒装句', 'At no time ___ we forget the importance of teamwork.',
  ['should', 'do', 'are', 'have', 'we should'], 0,
  ['at no time 是否定状语置于句首，句子倒装。', 'should we forget 意为"我们任何时候都不应忘记"。'],
  'at no time / in no way / on no account 置于句首时，句子倒装。',
  ['', 'do 与 forget 的语气不符。', 'are 不能与 forget 搭配。', 'have forgotten 需要完成时。', '语序未倒装。']);

/* ===================== 14. 主旨大意（18 题） ===================== */
Q('主旨大意', 'Working from home saves commuting time and offers flexible schedules. However, many employees report feeling isolated and find it hard to separate work from personal life. Companies are therefore trying hybrid models that combine office days with remote days.\n\nWhat is the main idea of the passage?',
  ['Remote work has both benefits and drawbacks, leading companies to try hybrid arrangements.',
   'Working from home is always better than working in an office.',
   'Employees should never work from home.',
   'Commuting time is the only factor in choosing a work style.',
   'Hybrid models have completely replaced traditional offices.'],
  0,
  ['文首讲好处（省通勤、灵活），中间讲问题（孤立、界限模糊），结尾讲公司的应对（混合办公），合起来是"有利有弊，所以尝试混合"。',
   '首尾两句一个是 benefits，一个是 hybrid models，抓住这两处即可概括主旨。'],
  '主旨题看"总—分—总"结构：开头的主张加上结尾的对策，就是全文主旨。',
  ['', '文中同时指出了孤立的缺点，"always better"过于绝对。', '文中说公司采用混合模式，并非要求完全不去办公室。', '通勤只是文中提到的一个好处，不是全文论点。', '文中说"尝试"混合模式，并未说已完全取代。']);

Q('主旨大意', 'Many people stop learning after they finish school. Yet the job market changes quickly, and skills that were valuable ten years ago may now be outdated. Continuous learning, whether through courses or daily reading, has become necessary for staying competitive.\n\nWhat is the main idea of the passage?',
  ['Continuous learning is necessary for people to stay competitive in a changing job market.',
   'Schools fail to teach students useful skills.',
   'Reading every day is the only way to learn.',
   'People should change jobs frequently.',
   'Skills learned ten years ago are completely useless.'],
  0,
  ['文中对比"毕业后停止学习"与"市场变化快、技能会过时"，落脚点是"持续学习是保持竞争力的必要条件"。',
   '最后一句 has become necessary 就是主旨句，前面都是在铺垫原因。'],
  '主旨常在末句，尤其是有 yet / therefore / thus 这类转折或总结词时。',
  ['', '文中只说很多人毕业后停止学习，没有指责学校。', '文中说"课程或日常阅读"都可，不是唯一方式。', '文中未提换工作。', '"may now be outdated"是可能过时，不是完全无用。']);

Q('主旨大意', 'Artificial intelligence can now write reports, answer customer questions and even create images. Some fear it will replace human workers. Others argue that it will mainly take over repetitive tasks, leaving people free to do creative and social work.\n\nWhat is the main idea of the passage?',
  ['AI is capable of many tasks, and opinions differ on whether it will replace or free up human workers.',
   'AI will definitely replace all human workers.',
   'AI cannot do any creative work.',
   'People should stop using AI immediately.',
   'AI is only useful for writing reports.'],
  0,
  ['第一句讲 AI 能做什么，第二、三句讲两种对立看法（fear / argue），主旨就是"能力很强、影响有争议"。',
   'Some...Others... 的对举结构提示这是"观点分歧"类主旨。'],
  '出现 Some... Others... 时，主旨通常是"存在不同看法"，不要选成单一方的观点。',
  ['', '文中只说 Some fear，不是作者结论。', '文中说 AI 主要接管重复性工作，并未说不能做创造性工作。', '文中未提出应停止使用。', '写报告只是例子之一。']);

Q('主旨大意', 'Cities are planting more trees along streets and in parks. Trees cool the air, absorb noise and trap dust. Studies show that neighborhoods with more greenery also report lower stress levels among residents.\n\nWhat is the main idea of the passage?',
  ['Planting trees in cities brings environmental and health benefits.',
   'Cities should replace all buildings with parks.',
   'Trees are the only solution to air pollution.',
   'Residents in green neighborhoods never feel stress.',
   'Noise is the most serious problem in cities.'],
  0,
  ['列举了降温、吸噪、挡尘、降低压力，全是"种树的好处"，主旨即"带来环境与健康收益"。',
   '中间一句列举功能，末句补充健康收益，都是支撑"benefits"的细节。'],
  '主旨题要概括列举项的共同指向，不要只抓其中一项。',
  ['', '文中没有提出拆建筑建公园的极端主张。', '文中说树有好处，但没说这是唯一办法。', '原文是 lower stress levels，不是"从不感到压力"。', '噪音只是被提到的一个方面。']);

Q('主旨大意', 'Online shopping has grown rapidly because it is convenient and often cheaper. At the same time, many small local shops have closed, and some customers complain about not being able to try products before buying. These concerns have led some people back to physical stores.\n\nWhat is the main idea of the passage?',
  ['Online shopping brings convenience but also has drawbacks, causing some shoppers to return to physical stores.',
   'Online shopping is always cheaper than shopping in stores.',
   'Physical stores have disappeared completely.',
   'Customers never buy products online.',
   'Local shops closed only because of high rents.'],
  0,
  ['结构是"好处（便利、便宜）→ 问题（小店关闭、无法试用）→ 结果（部分人回到实体店）"，主旨涵盖全过程。',
   'At the same time 后的转折是主旨的关键部分，不能只写便利。'],
  '转折词后面的内容往往是主旨的重心，概括时要两头兼顾。',
  ['', '原文是 often cheaper，不是 always。', '原文说 many shops closed，不是全部消失。', '原文明确说 online shopping has grown rapidly。', '原文未把小店关闭归因于房租。']);

Q('主旨大意', 'Starting a business offers freedom and the chance of high rewards. But most new companies fail within five years, often because of insufficient planning and cash flow problems. Experts advise would-be founders to test their ideas on a small scale before investing heavily.\n\nWhat is the main idea of the passage?',
  ['Entrepreneurship offers rewards but carries high risk, so experts advise testing ideas before investing heavily.',
   'Everyone should start their own business.',
   'New companies never fail.',
   'Cash flow is not important for startups.',
   'Starting a business guarantees high profits.'],
  0,
  ['先说吸引力（自由、高回报），再讲高失败率和原因，最后给出建议，主旨是"有机会也有风险，需先小规模验证"。',
   'Experts advise 引出的是作者的落脚点，必须纳入主旨。'],
  '主旨题要包含"问题 + 建议"两部分，只写风险会丢掉对策。',
  ['', '文中并未鼓励所有人都创业，反而强调风险。', '原文说 most new companies fail within five years。', '原文明确把 cash flow problems 列为失败原因。', '原文只说是"高回报的机会"，不是保证。']);

Q('主旨大意', 'Many students study late into the night before exams. Research suggests, however, that sleep is essential for memory consolidation. Students who sleep well tend to recall information better than those who stay up all night.\n\nWhat is the main idea of the passage?',
  ['Adequate sleep is important for memory and exam performance, contrary to the habit of staying up late.',
   'Students should never study at night.',
   'Sleep has no effect on memory.',
   'Exams should be cancelled.',
   'Staying up all night is the best way to prepare.'],
  0,
  ['第一句说现象（熬夜复习），however 转折研究结论（睡眠对记忆巩固重要），末句给出对比结果，主旨是"睡眠重要、别熬夜"。',
   'however 之后是作者真正要说的，前面只是引出现象。'],
  '先摆现象、再用 however 转折的写法，主旨一定在转折之后。',
  ['', '原文反对熬夜，但没说晚上完全不能学习。', '原文明确说 sleep is essential for memory consolidation。', '文中未讨论取消考试。', '原文恰好证明熬夜效果更差。']);

Q('主旨大意', 'Traffic jams waste fuel and time in many large cities. Building more roads often attracts more cars and fails to solve the problem. Planners are therefore investing in public transport and bike lanes instead.\n\nWhat is the main idea of the passage?',
  ['Since building more roads does not solve congestion, planners are turning to public transport and bike lanes.',
   'Building more roads is the best solution to traffic jams.',
   'Cars should be banned in all cities.',
   'Fuel waste is not a problem.',
   'Public transport is always slower than driving.'],
  0,
  ['提出问题（拥堵浪费），否定旧办法（多修路无效），给出新方向（公交和自行车道），主旨是"转向公共交通"。',
   'therefore 引出的是结论，前面两句是原因。'],
  'therefore / thus 后面通常是主旨落脚点。',
  ['', '原文明确说 building more roads fails to solve the problem。', '文中未主张禁止汽车。', '原文第一句就指出 fuel waste 是问题。', '文中未比较速度。']);

Q('主旨大意', 'Volunteering is often seen as a way to help others. Research shows, however, that volunteers also benefit: they gain new skills, expand their social networks and report greater satisfaction with life.\n\nWhat is the main idea of the passage?',
  ['Volunteering benefits the volunteers themselves as well as the people they help.',
   'Volunteering only benefits the people being helped.',
   'Volunteers always earn money from their work.',
   'People should stop volunteering.',
   'Social networks are useless.'],
  0,
  ['第一句是常见看法（帮助他人），however 引出新发现（志愿者自己也受益），主旨是"双向受益"。',
   'however 后的内容才是作者强调的重点。'],
  '看到"常见看法 + however + 研究结论"，主旨是转折后的结论。',
  ['', '原文恰恰强调志愿者自己也受益。', '文中未提报酬。', '文中鼓励志愿行为。', '文中说志愿者能扩大社交网络，是正面评价。']);

Q('主旨大意', 'Reading for pleasure is declining among young people, who spend more time on short videos. Educators warn that long-form reading builds attention span and empathy. Some schools have therefore started daily reading sessions.\n\nWhat is the main idea of the passage?',
  ['As long-form reading declines, educators warn of its value and some schools have added daily reading sessions.',
   'Short videos are more valuable than books.',
   'Young people no longer read anything at all.',
   'Attention span cannot be improved.',
   'Schools should ban all digital devices.'],
  0,
  ['第一句讲现象（阅读下降、看短视频多），第二句讲教育者的担忧（阅读的价值），第三句讲应对（学校开设阅读课），主旨覆盖三句。',
   'Educators warn 与 Some schools have started 是主旨的两个支撑点。'],
  '主旨要覆盖"现象—危害—对策"三段，只写现象会不完整。',
  ['', '原文未说短视频更有价值，反而强调阅读的作用。', '原文说 reading for pleasure is declining，不是完全不读。', '原文说阅读能培养注意力，说明可以改善。', '文中未主张禁用设备。']);

Q('主旨大意', 'Company culture affects how employees behave and cooperate. Firms with open communication tend to have lower turnover and higher productivity. Managers are therefore encouraged to listen more and criticize less.\n\nWhat is the main idea of the passage?',
  ['Company culture matters, and open communication brings lower turnover and higher productivity.',
   'Company culture has no effect on business results.',
   'Managers should criticize employees more often.',
   'High turnover is good for companies.',
   'Productivity depends only on technology.'],
  0,
  ['第一句点出文化的重要性，第二句给出证据（低流失、高效率），第三句给出管理建议，主旨是"文化重要、开放沟通有益"。',
   'tend to have lower turnover and higher productivity 是核心论据。'],
  '主旨题抓住"论点 + 论据 + 建议"三层，不要只挑一句。',
  ['', '原文明确说文化影响行为和合作。', '原文说 listen more and criticize less，方向相反。', '原文把高流失视为负面结果。', '文中未提技术。']);

Q('主旨大意', 'Data breaches at large companies have exposed millions of users\' personal information. In response, many countries have passed stricter privacy laws. Companies now must tell users what data they collect and how it is used.\n\nWhat is the main idea of the passage?',
  ['After major data breaches, stricter privacy laws now require companies to be transparent about data collection.',
   'Data breaches are harmless to users.',
   'Companies should collect as much data as possible.',
   'Privacy laws have been abolished.',
   'Users do not care about their personal information.'],
  0,
  ['第一句讲问题（数据泄露），第二句讲立法回应（更严格法律），第三句讲具体要求（告知用户），主旨是"泄露催生更严隐私法"。',
   'In response 连接了问题与对策，是主旨链条的关键。'],
  'In response / As a result 这类词连接的是"原因—结果"，主旨要包含两端。',
  ['', '文中说 exposed millions of users\' information，明显有害。', '原文要求告知收集内容，暗示不应无度收集。', '原文说 passed stricter privacy laws，法律在加强。', '立法本身说明社会在关注。']);

Q('主旨大意', 'Tourism brings income to local communities but can also damage natural sites. Some popular destinations now limit daily visitor numbers and require advance booking. The aim is to protect the environment while keeping the economic benefits.\n\nWhat is the main idea of the passage?',
  ['Tourism brings economic benefits but can harm nature, so some destinations limit visitors to balance both.',
   'Tourism should be banned everywhere.',
   'Natural sites are not affected by tourists.',
   'Limiting visitors has no economic purpose.',
   'Tourism only brings harm.'],
  0,
  ['第一句讲两面性（收入与环境损害），第二句讲措施（限流、预约），第三句讲目的（兼顾环境与经济），主旨是"在收益与保护间取得平衡"。',
   'The aim is to protect ... while keeping ... 直接点出了主旨。'],
  '遇到"既……又……"的表述，主旨通常就是"兼顾两者"。',
  ['', '文中说限制人数，不是说禁止旅游。', '原文明确说 can damage natural sites。', '原文说 keeping the economic benefits，有经济目的。', '原文也提到了 income。']);

Q('主旨大意', 'More universities now offer online courses that students can take at their own pace. These courses widen access for people who cannot attend campus full-time. However, completion rates remain low because learners need strong self-discipline.\n\nWhat is the main idea of the passage?',
  ['Online courses widen access to education but suffer from low completion due to the need for self-discipline.',
   'Online courses are always better than campus courses.',
   'All students complete online courses successfully.',
   'Universities should stop offering online courses.',
   'Self-discipline is irrelevant to online learning.'],
  0,
  ['先说优势（自主进度、扩大受教育机会），However 转折（完成率低、需自律），主旨是"有利也有短板"。',
   'However 后的 completion rates remain low 是必须纳入的另一半。'],
  '主旨要兼顾"优势 + 局限"，只写优势就是片面。',
  ['', '原文未说线上优于线下，还指出了短板。', '原文说 completion rates remain low。', '文中未主张停办。', '原文明确说学习者需要 strong self-discipline。']);

Q('主旨大意', 'Many employees change jobs every few years to gain broader experience and higher pay. Employers, in turn, worry about losing trained staff. Some companies now offer internal rotation programs to keep talent moving without leaving.\n\nWhat is the main idea of the passage?',
  ['Frequent job changes bring employees benefits but worry employers, so some companies use internal rotation to retain talent.',
   'Employees should never change jobs.',
   'Employers do not care about losing staff.',
   'Internal rotation reduces employee experience.',
   'Higher pay is the only reason people change jobs.'],
  0,
  ['第一句讲员工跳槽动机（经验、薪资），第二句讲雇主担忧，第三句讲对策（内部轮岗），主旨是"跳槽潮下的留人办法"。',
   'in turn 与 Some companies now offer 构成问题—对策链条。'],
  '主旨要写清"谁的问题、谁的对策"，不能只写现象。',
  ['', '原文说员工几年换一次工作，是中性描述。', '原文明确说 employers worry about losing trained staff。', '原文说轮岗让人才"流动"而不用离开，是正面作用。', '原文提到 broader experience 和 higher pay 两个原因。']);

Q('主旨大意', 'Fast fashion offers trendy clothes at low prices, but it also creates huge amounts of textile waste. Some brands now collect old clothes for recycling and design products that last longer.\n\nWhat is the main idea of the passage?',
  ['Fast fashion is cheap but wasteful, and some brands are responding with recycling and more durable designs.',
   'Fast fashion produces no waste.',
   'All consumers prefer expensive clothes.',
   'Recycling has no effect on waste.',
   'Brands should raise prices indefinitely.'],
  0,
  ['but 前讲低价时尚，but 后讲大量废弃物，末句讲品牌的应对（回收、耐用设计），主旨是"问题与应对"。',
   'but 与 Some brands now 是关键的两处。'],
  'but 后的转折是主旨的重心，末句的对策也要带上。',
  ['', '原文明确说 creates huge amounts of textile waste。', '文中未讨论价格偏好。', '原文把回收作为应对措施，暗示有效。', '文中未主张无限涨价。']);

Q('主旨大意', 'Small talk may seem unimportant, but it helps build trust before serious discussions. People who make brief, friendly remarks often find it easier to raise difficult topics later.\n\nWhat is the main idea of the passage?',
  ['Small talk seems trivial but actually helps build trust and makes later difficult conversations easier.',
   'Small talk is a waste of time.',
   'People should avoid talking before meetings.',
   'Difficult topics should never be discussed.',
   'Trust is built only through long conversations.'],
  0,
  ['but 转折说明"闲聊看似不重要，实则有助建立信任"，末句补充作用（便于谈难题）。',
   'but it helps build trust 是主旨句，末句是支撑。'],
  '转折词后的正面评价就是主旨所在。',
  ['', '原文反驳了"闲聊无用"的看法。', '原文建议先闲聊，方向相反。', '原文说闲聊能让难题更容易谈，不是不谈。', '原文强调 brief remarks 有助于信任，不是必须长谈。']);

Q('主旨大意', 'Many people set ambitious goals at the start of the year but abandon them within weeks. Psychologists suggest breaking large goals into small, specific steps and tracking progress weekly, which makes success more likely.\n\nWhat is the main idea of the passage?',
  ['People often fail to keep New Year goals, and psychologists suggest breaking them into small, trackable steps.',
   'Setting goals is always a waste of time.',
   'People should stop making any plans.',
   'Weekly tracking prevents all failures.',
   'Large goals are easier to achieve than small ones.'],
  0,
  ['第一句讲现象（年初立志、几周就放弃），第二句给出心理学建议（拆小、每周追踪），主旨是"问题 + 解决办法"。',
   'Psychologists suggest 后面就是作者推荐的做法。'],
  '主旨包含"现象"与"建议"两部分，缺一不可。',
  ['', '原文未否定设立目标，而是教怎么坚持。', '原文建议拆解目标，不是不做计划。', '原文说 increases the chance，不是"杜绝失败"。', '原文建议把大目标拆成小步骤，说明小步骤更易执行。']);

/* ===================== 15. 细节理解（18 题） ===================== */
Q('细节理解', 'The museum is open from Tuesday to Sunday, 9 a.m. to 5 p.m. It is closed on Mondays and on public holidays. Admission is free for students with a valid ID, and 20 yuan for other visitors.\n\nAccording to the passage, when is the museum closed?',
  ['On Mondays and public holidays.', 'On Tuesdays and Sundays.', 'Every day after 5 p.m.', 'Only on public holidays.', 'On weekends.'],
  0,
  ['第二句明确写出 closed on Mondays and on public holidays。', '题干问"何时闭馆"，直接对应第二句的两个时间。'],
  '细节题先定位关键词 closed，再回原文找对应句，不要凭印象。',
  ['', '周二到周日是开放时间。', '每天 5 点后关门，不等于"闭馆日"。', '原文还包括周一，不只有公共假日。', '周末正常开放。']);

Q('细节理解', 'The training program lasts six weeks and combines online lectures with two weekend workshops. Participants must complete three short assignments to receive a certificate.\n\nAccording to the passage, what must participants do to get a certificate?',
  ['Complete three short assignments.', 'Attend six weekend workshops.', 'Pass a final examination.', 'Pay an additional fee.', 'Teach an online lecture.'],
  0,
  ['末句写明 must complete three short assignments to receive a certificate。', '题干问"拿证书要做什么"，直接对应末句。'],
  '目的状语 to receive a certificate 前面就是条件，抓住这个结构。',
  ['', '原文是两个周末工作坊，不是六个。', '文中未提期末考试。', '文中未提额外费用。', '参与者是听课，不是讲课。']);

Q('细节理解', 'The company was founded in 2005 by two engineers. It began as a small software studio and now employs over 800 people in five countries. Its main product is a cloud storage service.\n\nAccording to the passage, how many people does the company employ now?',
  ['Over 800.', 'About 200.', 'Exactly 500.', 'Fewer than 100.', 'Over 5,000.'],
  0,
  ['第二句写明 now employs over 800 people in five countries。', '题干问"现在雇多少人"，对应 now employs。'],
  '细节题注意时间限定词：now 对应现在的数字，began as 对应过去的规模。',
  ['', '200 未在文中出现。', '500 未在文中出现。', '文中是 over 800，不是少于 100。', '5,000 未出现，"五个国家"是 countries 不是人数。']);

Q('细节理解', 'The survey asked 1,200 office workers about their commuting habits. Nearly 60 percent said they would accept a lower salary to work closer to home, and 45 percent had considered changing jobs because of long commutes.\n\nAccording to the passage, what did nearly 60 percent of the workers say?',
  ['They would accept a lower salary to work closer to home.', 'They had changed jobs last year.', 'They preferred working from home.', 'They wanted higher salaries.', 'They lived within walking distance.'],
  0,
  ['第二句写明 Nearly 60 percent said they would accept a lower salary to work closer to home。', '题干直接引用 60 percent，回原文对应即可。'],
  '数字是细节题的定位锚点，找到数字就能找到答案句。',
  ['', '45 percent 才是考虑换工作的比例。', '文中未提在家办公的偏好。', '原文是接受更低薪水，方向相反。', '文中未提居住距离。']);

Q('细节理解', 'The new library has three floors. The ground floor contains newspapers and magazines, the second floor holds fiction and literature, and the third floor is dedicated to academic journals and quiet study rooms.\n\nAccording to the passage, where can readers find academic journals?',
  ['On the third floor.', 'On the ground floor.', 'On the second floor.', 'In the basement.', 'In the study rooms on the first floor.'],
  0,
  ['末句写明 the third floor is dedicated to academic journals and quiet study rooms。', '题干关键词 academic journals 直接指向第三层。'],
  '细节题用专有名词（academic journals）定位最快。',
  ['', '底层是报纸杂志。', '二层是小说和文学。', '文中未提地下室。', '自习室在第三层，且没有"一层"的说法。']);

Q('细节理解', 'The workshop will be held on 15 March in Room 302. Participants should bring a laptop and a notebook. Registration closes one week before the event, and the fee is 150 yuan including lunch.\n\nAccording to the passage, what should participants bring?',
  ['A laptop and a notebook.', 'Only a notebook.', 'Lunch and drinks.', 'A printed ticket.', 'A desktop computer.'],
  0,
  ['第二句写明 Participants should bring a laptop and a notebook。', '题干问"要带什么"，直接对应第二句。'],
  '细节题的问法常是"should bring / must do"这类义务表述，回原文找情态动词句。',
  ['', '原文是两样都要带。', '午餐已含在费用里。', '文中未提打印门票。', '原文是 laptop（笔记本电脑）。']);

Q('细节理解', 'The study followed 500 children for ten years. It found that those who read for at least 20 minutes a day scored higher in vocabulary tests and showed better concentration in class.\n\nAccording to the passage, what did children who read daily show?',
  ['Higher vocabulary scores and better concentration.', 'Lower stress levels.', 'Better physical health.', 'Stronger memory for faces.', 'Faster running speed.'],
  0,
  ['末句写明 scored higher in vocabulary tests and showed better concentration in class。', '题干问"每天阅读的孩子表现出什么"，对应末句。'],
  '细节题答案通常是原文的并列结构，注意两个要点都要覆盖。',
  ['', '文中未测压力水平。', '文中未提身体健康。', '文中未提记脸能力。', '文中未提跑步速度。']);

Q('细节理解', 'The city plans to add 40 electric buses next year. Each bus can travel 250 kilometers on a single charge. The buses will serve three routes in the eastern district.\n\nAccording to the passage, how far can each bus travel on one charge?',
  ['250 kilometers.', '40 kilometers.', 'Three kilometers.', '500 kilometers.', '100 kilometers.'],
  0,
  ['第二句写明 Each bus can travel 250 kilometers on a single charge。', '题干问续航里程，直接对应第二句。'],
  '数字细节题：看清每个数字对应的是什么，40 是车辆数，250 是续航。',
  ['', '40 是新增车辆数。', 'three 是线路数。', '500 未出现。', '100 未出现。']);

Q('细节理解', 'The restaurant opens at 11:30 for lunch and 5:30 for dinner. It offers a 10 percent discount for customers who book online. Tables for more than six people require a phone call.\n\nAccording to the passage, how can customers get a discount?',
  ['By booking online.', 'By calling the restaurant.', 'By arriving before 5:30.', 'By ordering more than six dishes.', 'By paying in cash.'],
  0,
  ['第二句写明 offers a 10 percent discount for customers who book online。', '题干问"怎样获得折扣"，对应 book online。'],
  '细节题的"方式/条件"通常由 for / by / if 引导，回原文找这些介词。',
  ['', '电话预订是给六人以上订桌用的，不是折扣条件。', '文中未提到店时间可打折。', '原文是六人以上订桌需电话，与点菜数无关。', '文中未提现金支付优惠。']);

Q('细节理解', 'The festival takes place every August in the old town square. It features local food, folk music and handcraft exhibitions. Entry is free, but visitors must register online in advance because of limited space.\n\nAccording to the passage, why must visitors register in advance?',
  ['Because space is limited.', 'Because entry costs money.', 'Because the festival is online.', 'Because they need a parking space.', 'Because food is not provided.'],
  0,
  ['末句写明 must register online in advance because of limited space。', '题干问"为什么要提前登记"，原因就在 because of 后面。'],
  '原因细节题盯住 because / because of / due to，后面就是答案。',
  ['', '原文明确说 Entry is free。', '节日在线下广场举行，只是登记在网上。', '文中未提停车位。', '原文说提供 local food。']);

Q('细节理解', 'The app tracks daily steps and sleep quality. Users can set personal goals and receive weekly reports. A premium version, costing 30 yuan per month, adds personalized coaching.\n\nAccording to the passage, what does the premium version add?',
  ['Personalized coaching.', 'Weekly reports.', 'Daily step tracking.', 'Sleep quality tracking.', 'Free membership.'],
  0,
  ['末句写明 adds personalized coaching。', '题干问"付费版增加了什么"，对应末句的 adds。'],
  '细节题问"额外增加的内容"，找 add / include / extra 这类词。',
  ['', '周报是免费版就有的功能。', '计步是免费版的基础功能。', '睡眠监测也是基础功能。', '付费版本是要收费的。']);

Q('细节理解', 'The research team collected soil samples from 30 farms across the region. They found that farms using crop rotation had 25 percent more organic matter in the soil than those planting the same crop every year.\n\nAccording to the passage, what did farms using crop rotation have?',
  ['25 percent more organic matter in the soil.', '30 percent more water.', 'Fewer crops overall.', 'Lower soil quality.', 'More chemical fertilizer.'],
  0,
  ['末句写明 had 25 percent more organic matter in the soil。', '题干关键词 crop rotation 定位到末句。'],
  '对比类细节题：看清"谁比谁多/少多少"，不要弄反方向。',
  ['', '30 是农场数量。', '文中未提作物总数减少。', '原文说的是更多有机质，土壤质量更好。', '文中未提化肥。']);

Q('细节理解', 'The company offers employees a budget of 5,000 yuan a year for professional training. Staff can choose online courses, conferences or short certificate programs. Requests must be approved by the department manager.\n\nAccording to the passage, who must approve training requests?',
  ['The department manager.', 'The HR director.', 'The company president.', 'The employee\'s colleagues.', 'The training provider.'],
  0,
  ['末句写明 Requests must be approved by the department manager。', '题干问"谁批准"，对应被动语态 by 后面的执行者。'],
  '被动语态 by 后面的名词往往就是细节题答案。',
  ['', '文中未提人力资源总监。', '文中未提总裁。', '文中未提同事审批。', '培训机构不负责内部审批。']);

Q('细节理解', 'Bees play a key role in pollinating crops. However, their numbers have declined sharply in recent decades due to pesticide use and loss of habitat. Some farmers now plant wildflower strips to provide food for bees.\n\nAccording to the passage, what are the two causes of the decline in bee numbers?',
  ['Pesticide use and loss of habitat.', 'Climate change and hunting.', 'Wildflower planting and farming.', 'Crop pollination and food supply.', 'Rising temperatures and drought.'],
  0,
  ['第二句写明 due to pesticide use and loss of habitat。', '题干问"两个原因"，直接对应 due to 后的并列项。'],
  '原因细节题注意并列结构，两个原因都要写全。',
  ['', '文中未提气候变化和捕猎。', '种野花是应对措施，不是原因。', '授粉是蜜蜂的作用，不是减少的原因。', '文中未提气温和干旱。']);

Q('细节理解', 'The hotel provides free airport shuttle service every hour from 6 a.m. to 10 p.m. Guests should book the shuttle at the front desk at least two hours before departure.\n\nAccording to the passage, how often does the shuttle run?',
  ['Every hour.', 'Every two hours.', 'Every 30 minutes.', 'Twice a day.', 'Only in the morning.'],
  0,
  ['第一句写明 free airport shuttle service every hour。', '题干问"多久一班"，对应 every hour。'],
  '频率细节题找 every / twice / once 这类词。',
  ['', '两小时是"提前预订"的时间要求，不是发车频率。', '文中未提 30 分钟。', '原文是 6 点到 22 点每小时一班。', '服务时间到晚上 10 点。']);

Q('细节理解', 'The new policy requires all food packaging to show the amount of sugar, salt and fat per 100 grams. Manufacturers have one year to update their labels.\n\nAccording to the passage, what must food packaging show?',
  ['The amount of sugar, salt and fat per 100 grams.', 'The price per kilogram.', 'The country of origin only.', 'The name of the retailer.', 'The expiry date only.'],
  0,
  ['第一句写明 show the amount of sugar, salt and fat per 100 grams。', '题干问"包装必须显示什么"，对应第一句。'],
  '规定类细节题：找 require / must / should 后面的内容。',
  ['', '文中未提价格。', '原文是三样成分含量，不只是产地。', '文中未提零售商名称。', '原文是三样成分，不只是保质期。']);

Q('细节理解', 'The language course consists of 12 weekly lessons of 90 minutes each. Students take a placement test before the course begins and a final test at the end. Class size is limited to 12 students.\n\nAccording to the passage, how long is each lesson?',
  ['90 minutes.', '12 minutes.', '60 minutes.', 'Two hours.', '12 weeks.'],
  0,
  ['第一句写明 12 weekly lessons of 90 minutes each。', '题干问"每节课多长"，对应 90 minutes each。'],
  '数字细节题逐个对应：12 是课次、90 是分钟、12 是班额。',
  ['', '12 是课的次数。', '60 未出现。', '原文是 90 分钟，即一个半小时。', '12 weeks 是课程总时长。']);

Q('细节理解', 'The charity raised 2 million yuan last year. Most of the money went to building schools in rural areas, while a smaller part supported teacher training programs.\n\nAccording to the passage, where did most of the money go?',
  ['To building schools in rural areas.', 'To teacher salaries in cities.', 'To office expenses.', 'To advertising campaigns.', 'To overseas projects.'],
  0,
  ['第二句写明 Most of the money went to building schools in rural areas。', '题干问"大部分钱去哪了"，对应 Most... went to。'],
  '比例细节题盯住 most / a smaller part，别把主次弄反。',
  ['', '原文说的是 teacher training，不是城市教师工资。', '文中未提办公开支。', '文中未提广告。', '文中未提海外项目。']);

module.exports = EN;
