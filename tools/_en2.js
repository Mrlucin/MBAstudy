/* 英语二题库·第二部分：推理判断 / 英译汉 / 完形填空（每板块 18 题，题干唯一） */
var EN = [];

function Q(t, q, o, a, s, p, w){
  var why = [], k = 0;
  if (w.length === 5 && w[a] === '') { why = w.slice(); }
  else if (w.length === 5 && w[0] === '' && a !== 0){
    var rest = w.slice(1);
    o.forEach(function(_, i){ why.push(i === a ? '' : (rest[k++] || '')); });
  } else {
    o.forEach(function(_, i){ why.push(i === a ? '' : (w[k++] || '')); });
  }
  EN.push({ tag: t, q: q, options: o, answer: a, steps: s, point: p, why: why });
}

/* ===================== 16. 推理判断（18 题） ===================== */
Q('推理判断', 'The university library used to close at 6 p.m. After students complained that they had nowhere to study in the evening, the library extended its hours to 10 p.m. Attendance after 8 p.m. is now the busiest period of the day.\n\nWhat can be inferred from the passage?',
  ['Students lacked a place to study late in the evening before the change.',
   'Most students now study only after 8 p.m.',
   'The library cut its daytime opening hours.',
   'Students complained about the new closing time.',
   'The library now closes earlier than before.'],
  0,
  ['原文的顺序是"6 点关门 → 学生抱怨晚上没处自习 → 延到 10 点"，抱怨的内容正是当时的缺口。',
   '"8 点后最忙"说明这个时段的需求此前被压抑，延时只是把它释放出来。'],
  '推断题抓"改动的原因"：改之前缺什么，就是能推出来的东西。',
  ['', '原文只说 8 点后最忙，没说学生只在这个时段学习。', '文中完全没提白天开放时间被缩短。', '抱怨发生在延时之前，不是针对新时间。', '原文是把 6 点延到 10 点，方向相反。']);

Q('推理判断', 'A logistics company replaced manual order entry with a scanning system. Data errors fell by 80 percent, and the clerks who used to type orders were retrained to handle customer inquiries.\n\nWhat can be inferred from the passage?',
  ['The scanning system took over routine typing, freeing staff for other work.',
   'The company fired most of its clerks.',
   'Customer inquiries fell by 80 percent.',
   'Manual entry was more accurate than scanning.',
   'The clerks refused to learn the new system.'],
  0,
  ['错误率下降 80% 说明扫描替代了人工录入的准确性优势。',
   '原录入人员被"重新培训去做客户咨询"，说明人力被腾出来做了别的事。'],
  '推断要落在"变化带来的结果"上，两个结果要能互相印证。',
  ['', '原文说的是 retrained（重新培训），不是裁员。', '80% 是数据错误率的降幅，不是咨询量。', '原文是错误率大幅下降，人工录入更准是反的。', '原文明确说他们接受了重新培训。']);

Q('推理判断', 'A farm began using drip irrigation instead of flooding its fields. Water consumption dropped by half, while the harvest stayed at the same level as before.\n\nWhat can be inferred from the passage?',
  ['The farm can now produce the same harvest with much less water.',
   'The harvest doubled after the change.',
   'Flooding uses less water than drip irrigation.',
   'The farm stopped growing crops in dry years.',
   'Drip irrigation lowered the quality of the crops.'],
  0,
  ['用水减半、产量不变，两个数字合起来就是"同样的产出用更少的水"。',
   '这正是节水技术的意义，原文没有超出这一点。'],
  '两个数据要合起来读：单看用水减少不说明问题，加上产量不变才成立。',
  ['', '原文说产量与之前持平，不是翻倍。', '原文是大水漫灌耗水多，方向说反了。', '文中没有提到干旱年份停种。', '文中没有讨论作物品质。']);

Q('推理判断', 'In the town election, the candidate who promised to cut property taxes won in every district. The other candidate campaigned mainly on expanding public transport.\n\nWhat can be inferred from the passage?',
  ['Tax cuts mattered more to voters than public transport in this election.',
   'Voters in the town opposed public transport.',
   'The winning candidate had no transport policy.',
   'Property taxes were raised after the election.',
   'The losing candidate won the districts with most commuters.'],
  0,
  ['"每个区都赢"意味着优势覆盖全城，不是局部现象。',
   '两位候选人的主张一为减税、一为公交，胜者是减税那位，可直接推出选民更看重减税。'],
  '推断只能推到"哪个议题更受重视"，不能推到"选民反对另一个议题"。',
  ['', '不投公交主张不等于反对公交，这是过度推断。', '原文只说对手主打公交，没说胜者没有公交方案。', '文中没有选后加税的信息。', '原文说胜者在每个区都赢了，包括通勤者多的区。']);

Q('推理判断', 'The museum waives its admission fee on the first Sunday of every month. On those days, visitor numbers are about three times the usual figure.\n\nWhat can be inferred from the passage?',
  ['Free admission attracts considerably more visitors.',
   'The museum is free every day.',
   'Visitors on the first Sunday stay longer.',
   'The museum loses money on the first Sunday.',
   'Paid days draw more visitors than free days.'],
  0,
  ['免费日与收费日唯一变化的变量是票价，人数差三倍，指向票价的影响。',
   '只换了票价一个条件，人数就变了，因果链清楚。'],
  '推断题找"唯一变化的那个条件"，它就是原因。',
  ['', '原文限定在每月第一个周日，不是每天。', '原文只给了人数，没有停留时长。', '人数变多可能带动纪念品等收入，原文没说亏钱。', '原文是免费日人数是平时的三倍，方向相反。']);

Q('推理判断', 'In a study, two groups of office workers kept similar diets. One group walked for 30 minutes a day; the other did not. After eight weeks, the walking group reported better mood scores.\n\nWhat can be inferred from the passage?',
  ['Daily walking may improve mood even when diet stays the same.',
   'Diet has no effect on mood at all.',
   'Thirty minutes of walking cures depression.',
   'The non-walking group ate more than the walking group.',
   'Mood determines how much people walk.'],
  0,
  ['两组饮食相似，就排除了饮食差异这个解释，剩下走路与否这一个差别。',
   '"may improve"是推断该有的分寸，原文只说相关，没说治愈。'],
  '实验类推断先看"控制了哪些变量"，被排除的变量不能当原因。',
  ['', '饮食相似只说明本次差异不是饮食造成的，不能推出饮食永无影响。', 'cures 是"治愈"，原文只是 mood scores 更高，程度远超。', '原文明确说两组饮食相似。', '原文的因果方向是走路影响情绪，不是情绪影响走路。']);

Q('推理判断', 'A restaurant in a business district closes at 8 p.m. Many employees in nearby offices finish work at 9 p.m.\n\nWhat can be inferred from the passage?',
  ['The restaurant may be missing customers who finish work late.',
   'The restaurant is losing money.',
   'Employees in the area never eat out after work.',
   'The restaurant opens at 8 p.m.',
   'The nearby offices close at 8 p.m.'],
  0,
  ['店 8 点关、周边 9 点下班，两个时间点叠在一起，就是一块吃不到的客流。',
   '"may be missing"是可能性推断，原文没有营业额数据。'],
  '两个时间并列时，算的是"有没有交集"，不是算利润。',
  ['', '原文没有任何收支数据，亏钱推不出来。', '原文没说他们不外出吃饭，只说下班晚。', '8 点是关门时间，不是开门时间。', '原文说的是 9 点下班。']);

Q('推理判断', 'In a data entry test, older employees made fewer mistakes than younger ones, but they took longer to finish the same task.\n\nWhat can be inferred from the passage?',
  ['Accuracy and speed did not rise together in this test.',
   'Older employees are slower at every kind of task.',
   'Younger employees made no mistakes at all.',
   'Speed matters more than accuracy in data entry.',
   'Older employees had received more training.'],
  0,
  ['年长的更准但更慢，两个指标一升一降，说明它们在这批人身上不是同向的。',
   '原文限定在"同样的录入任务"，推断不能扩到所有任务。'],
  '推断的范围要与原文一致，原文限定的场景不能放大。',
  ['', '原文只说了这一项录入任务，不能推广到所有任务。', '原文是 younger ones made more mistakes，不是零错误。', '原文没有比较两者重要性，这是外加的价值判断。', '文中没有提到培训差异。']);

Q('推理判断', 'After the city added protected bike lanes on major roads, the number of people commuting by bicycle rose by a quarter, while car commuting fell slightly.\n\nWhat can be inferred from the passage?',
  ['Safer cycling infrastructure may encourage more people to commute by bike.',
   'Most commuters in the city now travel by bike.',
   'Car traffic disappeared from the major roads.',
   'The bike lanes made cycling more dangerous.',
   'The city banned cars on major roads.'],
  0,
  ['自行车通勤涨四分之一、开车略降，方向一致地指向骑行条件改善的效果。',
   '"protected"（有隔离保护）是关键定语，说明改善的是安全条件。'],
  '前后两个变化同向时，推断可以指向同一个原因。',
  ['', '原文只给涨幅，没有给骑行占比，"大多数"无从谈起。', '原文是 fell slightly（略降），不是消失。', '有隔离保护的专用道是提升安全，方向相反。', '原文没有禁行信息。']);

Q('推理判断', 'Students who took lecture notes by hand remembered more of the lecture a week later than students who typed their notes on laptops.\n\nWhat can be inferred from the passage?',
  ['The way notes are taken may affect how much is remembered.',
   'Laptops should be banned in all classrooms.',
   'Handwriting is faster than typing.',
   'Typing notes improves later memory.',
   'Students who typed remembered nothing.'],
  0,
  ['两组唯一的差别是记录方式，一周后的回忆量不同，指向方式本身的影响。',
   '"may affect"保留了推断的分寸，没有跳到政策建议。'],
  '实验对比题先锁定"唯一变量"，再谈它的作用。',
  ['', '原文只是对比结果，没有给出禁用建议。', '常识与原文都不支持手写更快。', '原文是手写组记得更多，方向相反。', '原文是比较多少，不是"什么都没记住"。']);

Q('推理判断', 'A bookstore added a café at the back of the shop. In the following year, book sales rose by 15 percent.\n\nWhat can be inferred from the passage?',
  ['The café may have brought in visitors who also bought books.',
   'The café earned more than the book section.',
   'Book sales fell after the café opened.',
   'Customers stopped reading inside the store.',
   'The store stopped selling coffee.'],
  0,
  ['咖啡区在店内深处，客人要穿过书架才能到，动线上增加了逛书的机会。',
   '销售涨 15% 与新增咖啡区同期，可以说"可能带来客流"，但不能说因果已证。'],
  '同期发生两件事，推断只能给"可能"，不能给"必然"。',
  ['', '原文只给了图书销售额涨幅，没有咖啡区收入。', '原文是 rose by 15 percent，方向相反。', '原文没有提到阅读行为的变化。', '原文是新增了咖啡区。']);

Q('推理判断', 'A factory installed sensors on its machines. Unexpected breakdowns fell sharply, but spending on maintenance rose.\n\nWhat can be inferred from the passage?',
  ['The factory spent more on maintenance in exchange for fewer breakdowns.',
   'The sensors caused more unexpected breakdowns.',
   'The factory stopped maintaining its machines.',
   'Maintenance costs fell along with breakdowns.',
   'The sensors had no effect on costs.'],
  0,
  ['故障骤降、维保支出上升，一降一升构成一组交换关系。',
   '传感器提前预警通常意味着按计划检修，花在维保上的钱自然变多。'],
  '一升一降的两个指标，往往要按"交换"来读，而不是各读各的。',
  ['', '原文是故障大幅下降，方向相反。', '原文是维保支出上升，说明维护得更勤，不是停止。', '原文明确说维保支出上升。', '原文明确指出支出上升，并非无影响。']);

Q('推理判断', 'New employees who were paired with a mentor in their first month stayed with the company longer, on average, than those who were not.\n\nWhat can be inferred from the passage?',
  ['Mentoring may help keep new employees from leaving early.',
   'Mentors are paid more than managers.',
   'Employees without mentors always quit within a year.',
   'Mentoring slows down daily work.',
   'New employees prefer to work alone.'],
  0,
  ['两组差别只在有没有导师，留下的时长不同，指向导师制度对留存的作用。',
   'on average 说明是统计倾向，不是每个人都如此。'],
  '含 on average 的结论只能推出倾向，不能推出绝对结果。',
  ['', '原文没有薪酬信息。', 'always 是绝对化，原文只说了平均时长不同。', '原文没有提到工作进度。', '原文的对照组是"没有配导师"，不是"不愿配导师"。']);

Q('推理判断', 'Residents living within two kilometers of the airport reported more sleep problems than residents living ten kilometers away.\n\nWhat can be inferred from the passage?',
  ['Aircraft noise may disturb the sleep of people living close to the airport.',
   'Airport noise has no effect on health.',
   'All residents near the airport have insomnia.',
   'Residents farther away sleep better because they are older.',
   'The airport plans to move to another site.'],
  0,
  ['两组唯一的系统性差别是离机场的距离，而机场周边最主要的环境因素就是噪音。',
   '原文用 reported（自述）而非诊断，推断也只能到"可能影响睡眠"。'],
  '距离分组的研究，推断要把"距离差"翻译成"暴露差"。',
  ['', '原文明确报告了更多睡眠问题，方向相反。', 'all 是绝对化，原文是"更多"，不是全部。', '原文没有年龄信息，这个解释是无据外加的。', '文中没有搬迁计划。']);

Q('推理判断', 'A software company cut its weekly meeting from 60 minutes to 25 minutes. Attendance improved and decisions were reached faster.\n\nWhat can be inferred from the passage?',
  ['A shorter meeting can raise attendance and speed up decisions.',
   'Long meetings produce better decisions.',
   'The company cancelled all its meetings.',
   'Employees dislike short meetings.',
   'Decisions became slower after the change.'],
  0,
  ['会议时长是唯一被改的条件，出席率和决策速度随之改善，指向时长的影响。',
   '"can"表示一种可行做法，没有说任何会议都该缩短。'],
  '单变量改动加两个改善结果，推断就落在"这个改动有效"上。',
  ['', '原文是缩短后决策更快，长会更优是反的。', '原文是缩短到 25 分钟，不是取消。', '原文出席率提高，说明接受度更好。', '原文说决策更快，方向相反。']);

Q('推理判断', 'A supermarket moved the milk from the entrance to the back wall. Milk sales rose slightly, and sales of bread, eggs and snacks also increased.\n\nWhat can be inferred from the passage?',
  ['Where a product is placed can affect what shoppers buy on the way to it.',
   'Customers stopped buying milk after the move.',
   'The supermarket lowered prices on all items.',
   'Bread sells better than milk in this store.',
   'Shoppers now spend less time in the store.'],
  0,
  ['牛奶被挪到最里面，顾客必须穿过面包、鸡蛋、零食区，这些品类同步上涨正是动线的结果。',
   '牛奶本身只略涨，其他品类一起涨，说明影响发生在"路上"。'],
  '几个品类同时变化时，要找它们共同的路径，而不是各自的促销。',
  ['', '原文是 milk sales rose slightly，方向相反。', '原文没有提降价。', '原文只给了涨幅方向，没有比较两者销量高低。', '路径变长通常意味着停留更久，原文也没给时长。']);

Q('推理判断', 'An online course that sent weekly reminder emails had a much higher completion rate than the same course without reminders.\n\nWhat can be inferred from the passage?',
  ['Reminders may help students finish online courses.',
   'Reminders made the course content easier.',
   'Students who got reminders learned more.',
   'The course without reminders had no students.',
   'Reminders lowered the completion rate.'],
  0,
  ['两版课程内容相同，差别只在有没有提醒邮件，完成率差距指向提醒的作用。',
   '完成率是"学完没有"，与"学得好不好"是两件事。'],
  '看清因变量是什么：完成率不等于掌握程度。',
  ['', '课程内容相同，提醒不改变难度。', '原文测的是完成率，不是学习成绩。', '原文只说完成率更低，不是说没人选。', '原文是完成率明显更高，方向相反。']);

Q('推理判断', 'Children in a neighborhood with a public playground spent about two more hours a week playing outdoors than children in a neighborhood without one.\n\nWhat can be inferred from the passage?',
  ['Having a playground nearby may increase how much children play outside.',
   'Children without a playground never play outside.',
   'Indoor play is harmful for children.',
   'The playground was built only last year.',
   'Outdoor play reduces children\'s fitness.'],
  0,
  ['两个社区条件差别在有没有场地，户外时长差两小时，指向场地可及性。',
   '"about two more hours"是增量，不是全部，推断也只能说"增加"。'],
  '差值研究只能推出"差多少"，不能推出"没有就是零"。',
  ['', 'never 是绝对化，没有场地的孩子只是玩得更少。', '原文没有评价室内玩耍。', '原文没有建成年份。', '原文没有涉及体质，常识方向也相反。']);

/* ===================== 17. 英译汉（18 题） ===================== */
Q('英译汉', 'The committee postponed the meeting until next Monday.\n\nWhich translation is correct?',
  ['委员会把会议推迟到下周一。',
   '委员会把会议提前到下周一。',
   '委员会取消了下周的会议。',
   '委员会下周一开会并作出决定。',
   '委员会把会议推迟到本周一。'],
  0,
  ['postpone 是"推迟、延期"，until next Monday 是推迟后的时间。',
   'postpone 与 put off 同义，方向是往后，不是往前。'],
  '先定方向词：postpone / delay 往后，advance / move up 往前。',
  ['', 'postpone 是往后推，提前是 advance。', '原文是推迟，不是取消（cancel）。', '原文只说了改期，没有说开会作决定。', 'next Monday 是下周一，不是本周一。']);

Q('英译汉', 'Fewer than half of the applicants had previous experience in sales.\n\nWhich translation is correct?',
  ['不到一半的申请者有销售方面的经验。',
   '一半以上的申请者有销售经验。',
   '申请者大多没有工作经验。',
   '所有申请者都有销售经验。',
   '申请者中有一半做过销售经理。'],
  0,
  ['Fewer than half 是"少于一半"，既不是"一半"，也不是"一半以上"。', 'previous experience in sales 限定为"销售方面的以往经验"。'],
  '数量词先分清是少于、多于还是刚好：fewer than half / more than half / half。',
  ['', 'fewer than half 是少于一半，一半以上与之相反。', '原文限定在 sales（销售）这一领域，且"大多"无据。', 'all 与 fewer than half 直接矛盾。', '不到一半不等于一半，且原文没提职位。']);

Q('英译汉', 'The new rules apply to all staff, including part-time workers.\n\nWhich translation is correct?',
  ['新规定适用于全体员工，包括兼职人员。',
   '新规定只适用于兼职人员。',
   '新规定不适用于兼职人员。',
   '新规定由全体员工共同制定。',
   '新规定只适用于全职员工。'],
  0,
  ['apply to 是"适用于"，主语是 rules，对象是 all staff。', 'including 引出的是被包含进来的一方，不是被排除的一方。'],
  'including 表"包含在内"，别读成"除了"（except）。',
  ['', '原文对象是 all staff，只写兼职把范围缩小了。', 'including 是把兼职包含进来，方向相反。', 'apply to 是"适用于"，不是"由……制定"。', '原文明确包含兼职人员。']);

Q('英译汉', 'She was about to leave when the phone rang.\n\nWhich translation is correct?',
  ['她正要离开，电话响了。',
   '她离开之后电话才响。',
   '她接完电话后离开了。',
   '她一边打电话一边离开。',
   '她打算先打个电话再离开。'],
  0,
  ['be about to do 表示"正要、即将"，动作尚未发生。', 'when 在这里是"就在这时"，引出突然发生的另一件事。'],
  'be about to ... when ... 是固定搭配："正要做某事，这时突然……"。',
  ['', '原文是电话响打断了她离开的动作，离开在后。', '原文没说接电话，电话只是响了。', '原文没有同时进行的两个动作。', 'leave 是"离开"，不是"打电话"。']);

Q('英译汉', 'Nothing in the report suggests that the policy has failed.\n\nWhich translation is correct?',
  ['报告里没有任何内容表明该政策已经失败。',
   '报告表明该政策已经失败。',
   '报告完全没有提到该政策。',
   '报告建议取消该政策。',
   '报告说明该政策一定会成功。'],
  0,
  ['Nothing ... suggests 是全部否定："没有任何内容表明"。', 'suggest 在这里是"表明、显示"，不是"建议"。'],
  'Nothing 开头的句子是否定前置，别把否定漏掉；suggest 表"表明"时用陈述语气。',
  ['', '原文是否定，说成"表明失败"把否定丢了。', '没有证据表明不等于没有提到。', 'suggests 是"表明"，不是 suggest doing 的"建议"。', '否定失败不等于断言成功。']);

Q('英译汉', 'The museum is worth visiting even if you have only an hour.\n\nWhich translation is correct?',
  ['即使只有一个小时，这座博物馆也值得一去。',
   '只有一个小时就别去博物馆了。',
   '这座博物馆一小时就能看完。',
   '这座博物馆值得每小时去一次。',
   '只有参观满一小时才值得。'],
  0,
  ['be worth doing 是"值得做"，visiting 是动名词。', 'even if 是让步："即使……也……"。'],
  'worth doing 后接动名词；even if 表让步，条件不足也不否定结论。',
  ['', 'even if 是让步，不是"就別去"。', '原文没有说能看多久。', '原文是"值得一去"，不是"每小时去一次"。', 'even if 表让步，不是"必须满足才成立"。']);

Q('英译汉', 'Researchers compared the two groups after controlling for age and income.\n\nWhich translation is correct?',
  ['研究人员在控制年龄和收入这两个因素后，对两组进行了比较。',
   '研究人员比较了两组的年龄和收入。',
   '研究人员控制了两组的人数规模。',
   '研究人员在比较之后才考虑年龄和收入。',
   '研究人员只比较了年龄和收入两项。'],
  0,
  ['control for 是统计学术语"控制（变量）"，不是"管住"。', 'after 引导先发生的动作：先控制变量，再比较。'],
  'control for 是"把某因素控制住、排除其干扰"，与日常的 control 不同。',
  ['', 'compare 的宾语是 two groups，年龄和收入是被控制的变量。', '原文没有提到人数。', 'after 说明先后顺序，控制在前、比较在后。', '两组才是比较对象，年龄收入只是被控制的因素。']);

Q('英译汉', 'The company denied that it had raised prices because of the tariff.\n\nWhich translation is correct?',
  ['公司否认曾因关税而提高价格。',
   '公司承认因关税提高了价格。',
   '公司否认提高价格，但承认关税上涨。',
   '公司因关税问题被否认提高价格。',
   '公司拒绝支付关税。'],
  0,
  ['deny 是"否认"，that 从句是所否认的整件事。', 'had raised 是过去完成时，说明涨价发生在否认之前。'],
  'deny that ... 是整体否认，不能拆成"否认一半、承认一半"。',
  ['', 'deny 是否认，与"承认"相反。', '原文否认的是"因关税涨价"这一整件事。', 'deny 的主语是公司，公司是主动否认方。', '原文没有提到支付关税。']);

Q('英译汉', 'It is estimated that the project will take three more years to complete.\n\nWhich translation is correct?',
  ['据估计，该项目还需要三年才能完成。',
   '据估计，该项目三年内已经完成。',
   '该项目预计三年后开始。',
   '该项目还需要三个月完成。',
   '该项目已经完成了三年。'],
  0,
  ['It is estimated that 是形式主语句式："据估计……"。', 'three more years 是"还需要三年"，more 表在现有基础上再加。'],
  'three more years 是"再三年"，不是"三年后开始"，也不是"已经三年"。',
  ['', 'will take 是将来，与"已经完成"矛盾。', 'take ... to complete 是"花费时间完成"，不是"开始"。', 'three 是三年，不是三个月。', '原文是将来还需要，不是已完成。']);

Q('英译汉', 'Only after the data were rechecked did the team find the error.\n\nWhich translation is correct?',
  ['直到重新核对了数据，团队才发现错误。',
   '团队发现错误之后才去核对数据。',
   '团队核对数据时没有发现错误。',
   '只有团队才有权核对数据。',
   '团队重新核对后仍未发现错误。'],
  0,
  ['Only + 状语置句首，主句用部分倒装 did the team find，强调条件。', 'after 说明核对在前、发现错误在后。'],
  'Only after ... did ... 是"直到……才……"，语序倒了但意思没倒。',
  ['', 'after 说明核对在先，这句把顺序颠倒。', '原文明确说 find the error，发现了错误。', 'Only 修饰的是 after 引导的时间状语，不是团队。', '原文是发现了错误，不是没发现。']);

Q('英译汉', 'The proposal was rejected not because it was expensive but because it was impractical.\n\nWhich translation is correct?',
  ['该提案被否决，不是因为费用高，而是因为不切实际。',
   '该提案因费用高而被否决。',
   '该提案因不切实际而费用高昂。',
   '该提案虽不切实际，但获得了通过。',
   '该提案因费用高且不切实际而被否决。'],
  0,
  ['not because A but because B 是"不是因为 A，而是因为 B"，只肯定后者。', 'was rejected 是被动语态，提案是被否决的一方。'],
  'not ... but ... 结构里，被否定的一半不能算进原因。',
  ['', '费用高是被否定的那一半，不能当成原因。', '两个原因被对调了，因果错位。', 'rejected 是被否决，与"获得通过"相反。', '把被否定的一半也说成原因，等于否定了 not。']);

Q('英译汉', 'Sales in the eastern region grew faster than in any other region.\n\nWhich translation is correct?',
  ['东部地区的销售增长快于其他任何地区。',
   '东部地区的销售增长最慢。',
   '所有地区的销售都在下降。',
   '东部地区的销售增长快于西部地区。',
   '其他地区的销售增长都快于东部地区。'],
  0,
  ['faster than any other region 是最高级含义："比其他任何地区都快"。', '比较的对象是各个 region，不是某一个指定大区。'],
  'than any other 加比较级，等于最高级，范围是"其他所有"。',
  ['', 'faster 是最快，与"最慢"相反。', '原文讲的是增长快慢，没有说下降。', '把"其他任何地区"缩小成"西部"，范围错了。', '比较方向反了。']);

Q('英译汉', 'The manager asked the team to submit the report by Friday at the latest.\n\nWhich translation is correct?',
  ['经理要求团队最迟在周五提交报告。',
   '经理要求团队在周五之后再交报告。',
   '经理要求团队在周五前完成审批。',
   '经理最迟周五给团队回复。',
   '团队要求经理周五交报告。'],
  0,
  ['ask sb to do 是"要求某人做某事"，动作发出者是团队。', 'by Friday at the latest 是"最迟周五"，是截止时间。'],
  'by + 时间 是"不迟于"，与 after 完全相反。',
  ['', 'by Friday 是不迟于周五，不是之后。', 'submit 是"提交"，不是"审批"。', '动作发出者是团队，接受者是经理提要求。', '主客颠倒了。']);

Q('英译汉', 'Few people realized how much the decision would affect small businesses.\n\nWhich translation is correct?',
  ['很少有人意识到这个决定会对小企业产生多大影响。',
   '很多人意识到这个决定会影响小企业。',
   '人们意识到这个决定不会影响小企业。',
   '小企业里很少有人意识到这个决定。',
   '这个决定只影响少数几家企业。'],
  0,
  ['Few people 是"很少有人"，本身带否定意味。', 'how much 引导宾语从句，表示程度"多大"。'],
  'few 表否定（很少），a few 表肯定（几个），一个字母之差意思相反。',
  ['', 'few 是"很少"，不是"很多"。', '原文是 realized（意识到有影响），不是意识到没有影响。', '主语是 Few people（人们中很少），不是小企业里的人。', 'few 修饰的是人，不是企业数量。']);

Q('英译汉', 'The building, which was completed in 1990, has never been renovated.\n\nWhich translation is correct?',
  ['这栋 1990 年建成的楼从未翻修过。',
   '这栋楼于 1990 年翻修过。',
   '这栋楼于 1990 年开始翻修。',
   '这栋 1990 年建成的楼去年翻修过。',
   '这栋楼建于 1990 年，此后多次翻修。'],
  0,
  ['which was completed in 1990 是定语从句，说明 1990 年是"建成"时间。', 'has never been renovated 是现在完成时被动，表示"至今从未被翻修"。'],
  'completed 是"建成"，renovated 是"翻修"，两个动作不能混。',
  ['', '1990 年是建成时间，不是翻修时间。', '原文是 completed（建成），不是开始翻修。', '原文说从未翻修，去年翻修与之矛盾。', 'never 是全否定，"多次翻修"完全相反。']);

Q('英译汉', 'Customers are advised to keep their receipts in case the product needs to be returned.\n\nWhich translation is correct?',
  ['建议顾客保留收据，以备退货之需。',
   '顾客被要求退还收据。',
   '顾客退货时必须保留产品。',
   '建议顾客收到货物后再付款。',
   '顾客需保留收据，因为产品已经退货。'],
  0,
  ['be advised to 是"被建议做"，语气是建议不是强制。', 'in case 是"以防、以备"，引导可能发生的情况。'],
  'keep 是"保存"，return 是"退回"，别把保留收据读成退还收据。',
  ['', 'keep 是保留，不是退还。', '要保留的是 receipts（收据），不是产品。', '原文没有提到付款。', 'in case 是"万一"，退货只是可能，不是已经发生。']);

Q('英译汉', 'The number of applicants has doubled since the salary was raised.\n\nWhich translation is correct?',
  ['自加薪以来，申请人数翻了一番。',
   '加薪以来，申请人数减少了一半。',
   '申请人数翻倍之后，公司才加薪。',
   '申请人的工资翻了一番。',
   '提出加薪申请的人数翻了一番。'],
  0,
  ['The number of applicants 的中心词是 number，谓语用单数 has。', 'since 引导时间起点：从加薪那时起至今。'],
  'doubled 是"翻倍（变成两倍）"，不是"减半"，也不是"增加两倍"。',
  ['', 'doubled 是翻倍，与"减半"相反。', 'since 说明加薪在前、人数变化在后。', '翻倍的是申请人数，不是工资。', '原文是申请职位的人数，不是申请加薪的人数。']);

Q('英译汉', 'Although the two studies used different methods, their conclusions were broadly similar.\n\nWhich translation is correct?',
  ['尽管两项研究使用了不同的方法，其结论大体相似。',
   '两项研究的方法和结论都不相同。',
   '因为方法不同，所以结论相反。',
   '两项研究使用了相同的方法，但结论不同。',
   '两项研究的结论完全一致。'],
  0,
  ['Although 引导让步：前半句成立时，后半句仍然成立。', 'broadly similar 是"大体相似"，留有余地，不是完全相同。'],
  'broadly / largely / generally 这类副词表示"大体上"，不能读成"完全"。',
  ['', '后半句是 similar，与"都不相同"矛盾。', 'Although 是让步不是因果，且 similar 与"相反"矛盾。', '前半句明确说 different methods，后半句是 similar conclusions。', 'broadly 表"大体"，与"完全一致"程度不同。']);

/* ===================== 18. 完形填空（18 题） ===================== */
Q('完形填空', 'The new bridge will ___ the journey to the airport by about twenty minutes.\n\nChoose the best word for the blank.',
  ['shorten', 'low', 'small', 'narrow', 'brief'],
  0,
  ['空格前是 will，后面接宾语 the journey，此处需要及物动词。', '缩短时间用 shorten：shorten the journey by 20 minutes。'],
  'will 后面必须是动词原形，形容词一律排除。',
  ['', 'low 是形容词"低的"，不能作谓语动词。', 'small 是形容词，不能带宾语。', 'narrow 指宽度变窄，不能用于时间。', 'brief 是形容词"短暂的"，不能作谓语。']);

Q('完形填空', 'The committee finally reached a ___ on the budget after three hours of discussion.\n\nChoose the best word for the blank.',
  ['decision', 'decide', 'decisive', 'decidedly', 'deciding'],
  0,
  ['reached a 后面需要名词作宾语。', 'reach a decision 是固定搭配"作出决定"。'],
  '冠词 a 后面只能接名词，动词、形容词、副词都排除。',
  ['', 'decide 是动词，不能放在冠词 a 之后。', 'decisive 是形容词"决定性的"。', 'decidedly 是副词。', 'deciding 是分词，不能作 a 的宾语中心词。']);

Q('完形填空', 'He apologized ___ being late for the interview.\n\nChoose the best word for the blank.',
  ['for', 'to', 'of', 'with', 'at'],
  0,
  ['apologize 的搭配是 apologize to sb for sth。', '空格后是 being late（迟到的行为），对应 for。'],
  'apologize to 后接人，apologize for 后接事。',
  ['', 'to 后面要接人，此处是"迟到"这件事。', 'apologize 不与 of 搭配。', 'apologize 不与 with 搭配。', 'apologize 不与 at 搭配。']);

Q('完形填空', 'The report ___ that the market will grow by five percent next year.\n\nChoose the best word for the blank.',
  ['predicts', 'predict', 'predicting', 'prediction', 'predictive'],
  0,
  ['主语 The report 是第三人称单数，谓语要用 predicts。', 'that 从句用 will grow，主句用一般现在时报道内容，前后一致。'],
  '主谓一致先看主语单复数：report 是单数，动词要加 s。',
  ['', 'predict 是复数形式，与单数主语 report 不一致。', 'predicting 是非谓语，句子会缺谓语。', 'prediction 是名词，不能带 that 从句作谓语。', 'predictive 是形容词，不能作谓语。']);

Q('完形填空', 'Please ___ me of the meeting tomorrow morning.\n\nChoose the best word for the blank.',
  ['remind', 'remember', 'recall', 'memorize', 'mind'],
  0,
  ['remind sb of sth 是固定搭配"提醒某人某事"。', '空格后是 me of the meeting，结构已经把答案给出来了。'],
  '看到 sb of sth 这个空位，先想 remind。',
  ['', 'remember 是"记得"，不接 sb of sth。', 'recall 是"回想起"，不接 of。', 'memorize 是"背诵记住"，不接 of。', 'mind 是"介意"，与提醒无关。']);

Q('完形填空', 'The old factory was ___ into a museum last year.\n\nChoose the best word for the blank.',
  ['converted', 'converting', 'conversion', 'convert', 'converter'],
  0,
  ['was ... into 是被动结构，需要过去分词。', 'convert A into B 的被动形式是 be converted into B。'],
  'be + 过去分词 构成被动，空格前有 was，只能填过去分词。',
  ['', 'converting 是主动进行，与 was 搭配成了进行时，不合语境。', 'conversion 是名词，不能跟在 was 后表被动。', 'convert 是原形，was convert 不成立。', 'converter 是名词"转换器"。']);

Q('完形填空', 'The price of the apartment is ___ higher than we expected.\n\nChoose the best word for the blank.',
  ['far', 'very', 'more', 'too', 'so'],
  0,
  ['higher 是比较级，前面需要能修饰比较级的程度词。', '能修饰比较级的词有 far / much / even / still / a lot。'],
  'very、too、so 都不能直接修饰比较级，这是常考雷区。',
  ['', 'very 不能修饰比较级，要说 very high。', 'more 与 higher 重复，比较级不能叠加。', 'too 不修饰比较级。', 'so 不直接修饰比较级，需说 so much higher。']);

Q('完形填空', 'Neither the manager nor the employees ___ satisfied with the new schedule.\n\nChoose the best word for the blank.',
  ['were', 'was', 'is', 'has been', 'being'],
  0,
  ['neither ... nor ... 连接主语时，谓语按"就近原则"与 nor 后的名词一致。', 'nor 后是 the employees（复数），因此用 were。'],
  'neither ... nor 的就近原则：看离动词最近的那个主语。',
  ['', 'was 是单数，与最近的 employees 不一致。', 'is 是现在时单数，两处都不对。', 'has been 是单数，且 satisfied 前应为 be 动词。', 'being 是非谓语，句子会缺谓语。']);

Q('完形填空', 'She has been working here ___ 2019.\n\nChoose the best word for the blank.',
  ['since', 'for', 'from', 'at', 'during'],
  0,
  ['现在完成进行时加时间起点，用 since + 时间点。', '2019 是年份，属于时间点，对应 since。'],
  'since 接时间点，for 接时间段（for five years）。',
  ['', 'for 后面要接一段时间，如 for six years。', 'from 常与 to 连用，且多用于一般过去时。', 'at 接具体钟点，不表起点。', 'during 表"在……期间"，不表起点。']);

Q('完形填空', 'The government plans to ___ more money in public transport.\n\nChoose the best word for the blank.',
  ['invest', 'spend', 'cost', 'pay', 'take'],
  0,
  ['空格后是 more money in public transport，介词是 in。', 'invest money in sth 是"把钱投入某事"，与 in 匹配。'],
  'spend 的搭配是 spend money on sth，介词不同就不能选。',
  ['', 'spend 后面要用 on，不用 in。', 'cost 的主语是物，不能是人或机构主动"花费"。', 'pay 是"付款给某人"，不接 in + 领域。', 'take 表花费时间，不用于金钱。']);

Q('完形填空', 'The training course is designed to ___ employees with basic safety knowledge.\n\nChoose the best word for the blank.',
  ['provide', 'offer', 'give', 'teach', 'learn'],
  0,
  ['空格后是 employees with basic knowledge，出现了 with。', 'provide sb with sth 是固定搭配"向某人提供某物"。'],
  'provide sb with sth = provide sth for sb，两个介词不要混。',
  ['', 'offer 的搭配是 offer sb sth，不接 with。', 'give sb sth 也不接 with。', 'teach sb sth 不接 with。', 'learn 是"学到"，主语应是学习者。']);

Q('完形填空', '___ the heavy snow, the train arrived on time.\n\nChoose the best word for the blank.',
  ['Despite', 'Although', 'However', 'Because', 'Even'],
  0,
  ['空格后是名词短语 the heavy snow，需要介词。', 'despite + 名词 = 尽管；although + 从句。'],
  '空后是名词就用 despite，是从句就用 although。',
  ['', 'Although 后面必须接完整从句。', 'However 是副词，后面要加逗号，也不能直接接名词。', 'Because 表原因，与"准时到达"逻辑矛盾。', 'Even 不能单独引导名词短语，需 even though / even if。']);

Q('完形填空', 'The doctor advised him to give ___ smoking.\n\nChoose the best word for the blank.',
  ['up', 'off', 'out', 'away', 'in'],
  0,
  ['give up 是"放弃"，give up smoking 即"戒烟"。', '其余四个都是 give 的其他短语，含义与此处不符。'],
  'give up 放弃、give off 散发、give out 分发、give away 赠送、give in 让步。',
  ['', 'give off 是"散发（气味、光）"。', 'give out 是"分发"或"耗尽"。', 'give away 是"赠送、泄露"。', 'give in 是"让步、屈服"。']);

Q('完形填空', 'The new policy will come ___ effect next month.\n\nChoose the best word for the blank.',
  ['into', 'in', 'to', 'on', 'at'],
  0,
  ['come into effect 是固定短语"生效"。', 'take effect 也能表生效，但此处动词是 come。'],
  'come into effect / take effect / put into effect，三种说法记牢。',
  ['', 'come in effect 不是固定搭配。', 'come to effect 无此说法。', 'come on effect 不成立。', 'come at effect 不成立。']);

Q('完形填空', 'We are looking forward to ___ from you soon.\n\nChoose the best word for the blank.',
  ['hearing', 'hear', 'heard', 'hears', 'be heard'],
  0,
  ['look forward to 里的 to 是介词，不是不定式符号。', '介词后面要接动名词，所以用 hearing。'],
  'look forward to doing sth 是固定结构，to 后面永远接动名词。',
  ['', 'to 是介词，后面不能接动词原形。', 'heard 是过去式，不能作介词宾语。', 'hears 是单数谓语形式。', 'be heard 是被动，语义不通。']);

Q('完形填空', 'The number of visitors ___ increased sharply since the exhibition opened.\n\nChoose the best word for the blank.',
  ['has', 'have', 'is', 'are', 'were'],
  0,
  ['The number of ... 的中心词是 number，谓语用单数。', 'since 引导时间起点，主句用现在完成时 has increased。'],
  'the number of 单数，a number of 复数，这是常考的区别。',
  ['', 'have 与单数主语 number 不一致。', 'is 后面不能直接跟过去分词构成完成时。', 'are 是复数，且不能构成完成时。', 'were 是过去时，与 since 要求的完成时不符。']);

Q('完形填空', 'It was not until midnight ___ he finished the report.\n\nChoose the best word for the blank.',
  ['that', 'when', 'which', 'then', 'where'],
  0,
  ['It was not until ... that ... 是强调句固定结构："直到……才……"。', '去掉 It was 和 that 后句子仍完整，说明是强调句。'],
  '强调句的判定：去掉 It is/was ... that 后剩余部分能独立成句。',
  ['', 'not until 的强调句用 that，不用 when。', 'which 不能用于强调时间状语的强调句。', 'then 是副词，不能连接两个分句。', 'where 表地点，此处是时间。']);

Q('完形填空', 'The company is ___ for its high-quality after-sales service.\n\nChoose the best word for the blank.',
  ['known', 'afraid', 'tired', 'proud', 'fond'],
  0,
  ['空格后是 for，需要能与 for 搭配的形容词。', 'be known for 是"因……而闻名"，其余四个都接 of。'],
  'afraid / tired / proud / fond 全都接 of，只有 known 接 for。',
  ['', 'be afraid of 接 of，不接 for。', 'be tired of 接 of，不接 for。', 'be proud of 接 of，不接 for。', 'be fond of 接 of，不接 for。']);

module.exports = EN;

