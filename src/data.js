// ============================================================
// 78 Tarot Cards — 22 Major Arcana + 56 Minor Arcana
// Data includes names, meanings, SVG icon paths
// ============================================================

export const SUITS = ['wands', 'cups', 'swords', 'pentacles'];

export const SUIT_NAMES = {
  wands: '权杖',
  cups: '圣杯',
  swords: '宝剑',
  pentacles: '星币',
};

export const SUIT_COLORS = {
  wands: { bg: '#2a0a0a', accent: '#8b0000', light: '#c41e3a', gold: '#d4a574' },
  cups: { bg: '#0a0a2a', accent: '#4a0072', light: '#7b2d8e', gold: '#c9a0dc' },
  swords: { bg: '#0a0f1a', accent: '#2f4f6f', light: '#5a7fa0', gold: '#a0c0d0' },
  pentacles: { bg: '#0a1a0a', accent: '#4a6b1a', light: '#7a9b2a', gold: '#d4c574' },
};

export const CARD_DATA = [
  // ========================
  // MAJOR ARCANA (0–21)
  // ========================
  { id: 0, type: 'major', nameZh: '愚者', nameEn: 'The Fool', roman: '0', keywordsZh: '开始、天真、自由、冒险', meaningUpright: '新的开始，一段冒险旅程。保持信心，即使前路未知，也要勇敢迈出第一步。这是无限可能性的时刻。', meaningReversed: '鲁莽或轻率的行为。你可能在逃避责任，或在没有充分准备的情况下冒险。请三思而后行。', colors: ['#2a1548', '#4a1942'], icon: 'fool' },
  { id: 1, type: 'major', nameZh: '魔术师', nameEn: 'The Magician', roman: 'I', keywordsZh: '创造力、技巧、意志、显现', meaningUpright: '你拥有实现目标所需的一切资源与能力。集中意志，发挥你的技巧，将梦想化为现实。这是行动的时刻。', meaningReversed: '能力未被充分利用，或有人正在操纵你。注意欺骗和滥用权力。你真正的潜能尚未发挥。', colors: ['#1a1548', '#8b0000'], icon: 'magician' },
  { id: 2, type: 'major', nameZh: '女祭司', nameEn: 'The High Priestess', roman: 'II', keywordsZh: '直觉、神秘、潜意识、智慧', meaningUpright: '相信你的直觉。答案不在外界，而在于你的内心深处。保持沉默，等待合适的时机揭示真相。', meaningReversed: '忽视内心的声音。秘密被隐藏，或情感被压抑。你可能与他人的内在世界失去连接。', colors: ['#0d0d3d', '#1a1a4a'], icon: 'priestess' },
  { id: 3, type: 'major', nameZh: '皇后', nameEn: 'The Empress', roman: 'III', keywordsZh: '丰饶、母性、自然、感官', meaningUpright: '丰盛与滋养正在到来。拥抱自然之美，关注身体与感官的需求。创造力与生长力达到巅峰。', meaningReversed: '缺乏关怀，创意枯竭。过度依赖他人，或忽视了自我照料。家庭或财务上可能出现问题。', colors: ['#1a2a0a', '#4a6b1a'], icon: 'empress' },
  { id: 4, type: 'major', nameZh: '皇帝', nameEn: 'The Emperor', roman: 'IV', keywordsZh: '权威、结构、控制、父性', meaningUpright: '建立秩序与结构的时刻。以坚定的领导力掌控局面，制定规则与界限。展现你的权威与稳定。', meaningReversed: '滥用权力，过于专制。缺乏纪律或结构，权威被挑战。注意平衡掌控与灵活。', colors: ['#1a0a0a', '#6b1a1a'], icon: 'emperor' },
  { id: 5, type: 'major', nameZh: '教皇', nameEn: 'The Hierophant', roman: 'V', keywordsZh: '传统、信仰、教育、指引', meaningUpright: '寻求智慧与精神指引。遵循传统道路，从正规教育或导师那里获取知识。这是建立信仰体系的时刻。', meaningReversed: '挑战传统，打破常规。你可能在质疑既有的信仰或规则。不要盲目服从权威。', colors: ['#1a1530', '#4a3a6b'], icon: 'hierophant' },
  { id: 6, type: 'major', nameZh: '恋人', nameEn: 'The Lovers', roman: 'VI', keywordsZh: '爱、和谐、选择、关系', meaningUpright: '一段重要关系的建立或深化。你需要做出一个以心为指引的选择。信任与承诺是核心。', meaningReversed: '关系不和谐，价值观冲突。面临艰难选择，或在爱情中迷失自我。注意诱惑与背叛。', colors: ['#2a1030', '#6b1a4a'], icon: 'lovers' },
  { id: 7, type: 'major', nameZh: '战车', nameEn: 'The Chariot', roman: 'VII', keywordsZh: '胜利、意志、决心、掌控', meaningUpright: '凭借坚定的意志力战胜困难。你已经掌控了局势，向着胜利前进。保持专注，不要偏离轨道。', meaningReversed: '失控或方向错误。内心冲突阻碍前进。你可能过于激进，或缺乏明确的方向。', colors: ['#1a1a2a', '#8b6b00'], icon: 'chariot' },
  { id: 8, type: 'major', nameZh: '力量', nameEn: 'Strength', roman: 'VIII', keywordsZh: '勇气、耐心、内在力量、慈悲', meaningUpright: '以温柔而非暴力征服困难。真正的力量来自内心，来自耐心与慈悲。你已经拥有克服一切的能力。', meaningReversed: '缺乏自信或内在力量。你感到脆弱或失控。注意不要屈从于原始本能或恐惧。', colors: ['#1a1008', '#8b6914'], icon: 'strength' },
  { id: 9, type: 'major', nameZh: '隐士', nameEn: 'The Hermit', roman: 'IX', keywordsZh: '内省、孤寂、引导、智慧', meaningUpright: '暂时退隐，向内探索。你需要独处来寻求答案。内心的光芒将引导你走向真理。', meaningReversed: '孤独变为孤僻。你可能在逃避他人或拒绝帮助。过度内省导致与现实脱节。', colors: ['#0a0a1a', '#1a1a3a'], icon: 'hermit' },
  { id: 10, type: 'major', nameZh: '命运之轮', nameEn: 'Wheel of Fortune', roman: 'X', keywordsZh: '命运、转折、周期、运气', meaningUpright: '命运的齿轮正在转动，好运即将来临。接受变化，循环往复是自然规律。这是转折的时刻。', meaningReversed: '霉运或阻碍。你正在抵抗不可避免的变化。学会接受命运的起伏。', colors: ['#1a1520', '#4a3570'], icon: 'wheel' },
  { id: 11, type: 'major', nameZh: '正义', nameEn: 'Justice', roman: 'XI', keywordsZh: '公平、真理、因果、法律', meaningUpright: '公义将得到伸张。你的行为会有相应的后果。做出公平的决定，诚实面对真相。', meaningReversed: '不公平或不诚实。法律问题出现。你可能正在逃避责任或结果。', colors: ['#1a1530', '#2a2a5a'], icon: 'justice' },
  { id: 12, type: 'major', nameZh: '倒吊人', nameEn: 'The Hanged Man', roman: 'XII', keywordsZh: '牺牲、换个角度、暂停、释放', meaningUpright: '暂停行动，换个角度看世界。有时牺牲与等待是必要的。在静默中获得启示。', meaningReversed: '停滞不前，抗拒改变。牺牲变成了自虐。你拒绝从新的视角看待问题。', colors: ['#151530', '#3a3a5a'], icon: 'hangedman' },
  { id: 13, type: 'major', nameZh: '死神', nameEn: 'Death', roman: 'XIII', keywordsZh: '结束、转变、重生、净化', meaningUpright: '一段重要的结束，为新生让路。放下旧有的，迎接蜕变。这不是终点，而是新的开始。', meaningReversed: '抗拒必要的结束。沉浸在过去的伤痛中，无法放下。改变被拖延。', colors: ['#0a0a0a', '#1a1015'], icon: 'death' },
  { id: 14, type: 'major', nameZh: '节制', nameEn: 'Temperance', roman: 'XIV', keywordsZh: '平衡、调和、耐心、中庸', meaningUpright: '寻求平衡与和谐。凡事适度，以耐心应对。将对立的力量调和为一。', meaningReversed: '失衡或过度。缺乏节制，冲突不断。你需要在生活的各方面找到平衡。', colors: ['#1a1525', '#4a3570'], icon: 'temperance' },
  { id: 15, type: 'major', nameZh: '恶魔', nameEn: 'The Devil', roman: 'XV', keywordsZh: '束缚、物质主义、欲望、阴影', meaningUpright: '你被某些事物所束缚——可能是物质、欲望或不健康的关系。认识到锁链的存在是解脱的第一步。', meaningReversed: '摆脱束缚，看清真相。你正在从成瘾或操控中恢复。自由的曙光已经出现。', colors: ['#1a0505', '#5a0a0a'], icon: 'devil' },
  { id: 16, type: 'major', nameZh: '高塔', nameEn: 'The Tower', roman: 'XVI', keywordsZh: '动荡、崩溃、启示、觉醒', meaningUpright: '突如其来的变化打破旧有结构。虽然动荡令人不安，但这是必要的清理。真相将如闪电般降临。', meaningReversed: '努力维持摇摇欲坠的结构。推迟不可避免的改变。恐惧使得你不愿面对真相。', colors: ['#1a1a0a', '#5a4a0a'], icon: 'tower' },
  { id: 17, type: 'major', nameZh: '星星', nameEn: 'The Star', roman: 'XVII', keywordsZh: '希望、灵感、平静、信念', meaningUpright: '在动荡后的宁静中，希望如星光闪耀。保持信念，疗愈正在进行中。灵感与平静充盈你的内心。', meaningReversed: '失去希望或信心。你感到与灵性失去连接，无法看到未来的光明。', colors: ['#0a0a2a', '#1a1a5a'], icon: 'star' },
  { id: 18, type: 'major', nameZh: '月亮', nameEn: 'The Moon', roman: 'XVIII', keywordsZh: '幻觉、恐惧、潜意识、迷惑', meaningUpright: '前路朦胧，你无法看清真相。信任你的直觉，穿越幻觉的迷雾。恐惧可能被放大。', meaningReversed: '恐惧消退，真相显露。混乱正在平息。你开始看到事物的本来面目。', colors: ['#0a0a1a', '#1a1540'], icon: 'moon' },
  { id: 19, type: 'major', nameZh: '太阳', nameEn: 'The Sun', roman: 'XIX', keywordsZh: '快乐、成功、活力、启示', meaningUpright: '阳光洒满前路，欢乐与成功近在咫尺。这是充满活力与自信的时刻。一切都在向好的方向发展。', meaningReversed: '暂时的阴云。快乐被延迟，但你仍能看到光明。注意不要过度乐观。', colors: ['#2a1a00', '#8b6914'], icon: 'sun' },
  { id: 20, type: 'major', nameZh: '审判', nameEn: 'Judgement', roman: 'XX', keywordsZh: '重生、召唤、清算、觉醒', meaningUpright: '你正被召唤至更高的人生阶段。回顾过去，接受审判，然后重生。这是觉醒与宽恕的时刻。', meaningReversed: '逃避内心的召唤。拒绝面对过去。害怕评判与改变。', colors: ['#1a1530', '#3a2a6a'], icon: 'judgement' },
  { id: 21, type: 'major', nameZh: '世界', nameEn: 'The World', roman: 'XXI', keywordsZh: '完成、圆满、成就、旅行', meaningUpright: '一个完整的循环已经完成。你获得了圆满与成就。庆祝你的成功，准备进入下一个阶段。', meaningReversed: '未完成的事务。接近成功但缺少最后一步。延迟的圆满。', colors: ['#152530', '#2a4a6b'], icon: 'world' },
];

// ========================
// MINOR ARCANA (22–77)
// ========================
const MINOR_DEFS = [
  { suit: 'wands', nameZh: '权杖', element: '火' },
  { suit: 'cups', nameZh: '圣杯', element: '水' },
  { suit: 'swords', nameZh: '宝剑', element: '风' },
  { suit: 'pentacles', nameZh: '星币', element: '土' },
];

const RANK_NAMES_ZH = ['王牌', '二', '三', '四', '五', '六', '七', '八', '九', '十', '侍从', '骑士', '皇后', '国王'];
const RANK_NAMES_EN = ['Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Page', 'Knight', 'Queen', 'King'];
const RANK_TYPES = ['ace', 'pip', 'pip', 'pip', 'pip', 'pip', 'pip', 'pip', 'pip', 'pip', 'page', 'knight', 'queen', 'king'];

// Meanings per suit for pip cards (Ace-10)
const PIP_MEANINGS = {
  wands: [
    { up: '新的灵感与创造力迸发。一股强大的行动能量正在涌现。抓住机会，立即行动。', rev: '计划延迟，缺乏方向。新项目未能顺利启动。等待更好的时机。' },
    { up: '规划未来，思考长远目标。你正处在决策的十字路口，审视所有的可能性。', rev: '犹豫不决，对未来感到迷茫。计划不切实际，需要重新评估。' },
    { up: '你的努力已初见成效。扩展视野，探索新的可能。前进的道路正在展开。', rev: '努力遇到阻碍，成果低于预期。需要调整策略与方法。' },
    { up: '庆祝完成，享受和谐。一个阶段的圆满结束，与伙伴共度美好时光。', rev: '庆祝被延迟，冲突隐藏在表面之下。关系需要修复。' },
    { up: '竞争与挑战激发你的斗志。在冲突中展现你的实力。这需要勇气与决心。', rev: '冲突升级为破坏性对抗。逃避问题只会让情况恶化。寻找和平的解决方案。' },
    { up: '胜利的荣耀。你的努力获得认可，领导力得到彰显。享受成功带来的喜悦。', rev: '胜利被夺走，或被过度夸耀。注意傲慢与自负带来的后果。' },
    { up: '坚守阵地，捍卫你的立场。面对多重挑战，保持坚韧与决心。', rev: '防御转为退缩。压力过大可能导致崩溃。学会适时放手。' },
    { up: '快速的消息或变化正在来临。行动加速，抓住时机。一切都在飞速发展。', rev: '延迟与混乱。前进的步伐被阻碍，注意不要因急躁而出错。' },
    { up: '已接近极限但仍需坚守。最后一道防线，坚韧不拔的意志是你唯一的武器。', rev: '负担过重，难以承受。你需要寻求帮助或放下部分责任。' },
    { up: '肩上重担，但你有能力承受。承担责任，完成使命。虽然辛苦但值得。', rev: '负担过于沉重，你需要学会分担或放下。过度工作带来的是疲惫而非成果。' },
  ],
  cups: [
    { up: '情感的新开始。爱与直觉充盈你的内心。打开心扉，迎接情感的流动。', rev: '情感受阻，无法表达爱。压抑的情感需要释放。' },
    { up: '一段新恋情的开始或友谊的深化。灵魂的连结正在形成。互相吸引与理解。', rev: '关系破裂或误解。信任被打破。重新审视这段关系。' },
    { up: '庆祝与欢乐。与朋友分享喜悦，享受当下的美好。情感上的满足与丰盈。', rev: '欢乐被掩盖。表面庆祝下暗藏忧虑。注意过度放纵。' },
    { up: '对现状感到不满，渴望更深的意义。你在寻找除了物质之外的精神满足。', rev: '无法摆脱不满的情绪。封闭自己于新的可能性之外。' },
    { up: '失落与悲伤。你正经历情感上的痛苦。承认悲伤是疗愈的第一步。', rev: '从悲伤中恢复。学会放下过去的遗憾。光明正在回归。' },
    { up: '回忆美好的过去。童年记忆或旧友重逢。怀旧之情温暖心灵。', rev: '沉溺于过去，无法前进。理想化回忆让你忽视了当下。' },
    { up: '幻想与现实交织。选择太多让你迷失。从梦境中醒来，寻找真实的道路。', rev: '迷失在幻想中。明确你的目标，脚踏实地。' },
    { up: '离开舒适区，追寻更高的召唤。放下不再适合你的事物。这是勇敢的告别。', rev: '害怕离开，或逃避必要的改变。犹豫将使你失去更好的机会。' },
    { up: '愿望实现，情感上的满足。你已获得内心的丰盈与平静。', rev: '未能实现的心愿。对已拥有的不满足。' },
    { up: '情感上的圆满。家庭与家人的和谐。幸福满溢，心中充满感恩。', rev: '家庭不和谐。情感上的失落。关系的破裂。' },
  ],
  swords: [
    { up: '思维的清晰与突破。新的想法如同一道闪电。你看到了问题的核心真相。', rev: '思维混乱，无法看清。新的想法被压制或误解。' },
    { up: '面临艰难抉择，你必须决定。两个选项都有其道理，但你必须选择其一。', rev: '优柔寡断，无法选择。信息不足使得决定更加困难。' },
    { up: '心碎与分离。悲伤刺痛你的心。接受痛苦，让它流经你。', rev: '从心碎中恢复。悲伤正在逐渐消退。' },
    { up: '需要休息与恢复。暂时从纷争中退离。冥想与内省是必要的。', rev: '无法休息。焦虑与不安让你无法平静。' },
    { up: '冲突与争斗。你需要保护自己。但胜利可能代价高昂。', rev: '和解的机会。放下武器，寻求和平。' },
    { up: '离开困境，向更平静的彼岸前行。带上必要的，放下其余的。', rev: '无法离开。困境中的挣扎仍在继续。' },
    { up: '欺骗或背叛。有人在暗中行事。保持警惕，保护好你的秘密。', rev: '真相大白。发现有人试图欺骗你。' },
    { up: '被困住，感到无力。但束缚你的是你自己的思想。改变你的认知。', rev: '挣脱束缚。你正在从困境中走出来。' },
    { up: '忧虑和噩梦困扰着你的心灵。但你所害怕的往往比现实更糟。', rev: '忧虑减轻。你正在从恐惧中复苏。' },
    { up: '痛苦的结束。最低谷已经过去。现在是唯一向上的方向。', rev: '痛苦延续。拒绝接受必然的结束。' },
  ],
  pentacles: [
    { up: '物质方面的新的机会。财务稳定与安全感。抓住这个机会。', rev: '错失良机。财务不稳定。机会从指缝中溜走。' },
    { up: '平衡多种事务。同时处理多项任务。灵活性是你的优势。', rev: '失衡与混乱。过多的任务让你分身乏术。' },
    { up: '技艺与技能的展现。你的专业获得了认可。继续精进你的能力。', rev: '技能不足。工作被批评。需要更多练习。' },
    { up: '对金钱的掌控与稳定性。但是你也被物质所束缚。', rev: '挥霍无度。对物质的过度执着。' },
    { up: '贫困与不安全感。你在寻求帮助。但帮助往往就在身边。', rev: '困难逐渐远离。你正在从低谷中恢复。' },
    { up: '分享你的资源。慷慨与仁慈。给予他人所缺乏的。', rev: '自私与贪婪。给予过多导致自己的匮乏。' },
    { up: '耐心等待收获。投入正在生长，但需要时间。', rev: '不耐烦与放弃。看到不到成果而失去信心。' },
    { up: '勤奋工作的时刻。专心致志于你的技艺。重复与精进。', rev: '懒惰与敷衍。缺乏对品质的关注。' },
    { up: '自给自足的满足。你的努力已结出果实。享受你的成就。', rev: '依赖他人。你的独立受到威胁。' },
    { up: '家族的繁荣。财富与传承。长期努力换来的最终回报。', rev: '家族纷争。财富流失。' },
  ],
};

// Court card meanings
const COURT_MEANINGS = {
  page: { up: '新的学习与开始。好奇心驱动。收到好消息或新项目。对事物充满热情。', rev: '缺乏动力。计划无法启动。来自新手的错误。消息延迟。' },
  knight: { up: '行动与追求。充满激情的旅程。追逐目标。改变即将来临。', rev: '鲁莽与急躁。冲动行事。旅程受阻。' },
  queen: { up: '成熟的内在掌控。温暖与滋养。信任你的直觉。你拥有内在的力量。', rev: '不安全感。过度保护。依赖他人。失去内在平衡。' },
  king: { up: '领导力与权威。达到掌握与成熟。在专业领域作出的决定。', rev: '滥用权威。暴君式的控制。能力与职位不匹配。' },
};

// Build Minor Arcana cards (ids 22-77)
let minorId = 22;
for (const def of MINOR_DEFS) {
  for (let r = 0; r < 14; r++) {
    const rankType = RANK_TYPES[r];
    const isCourt = ['page', 'knight', 'queen', 'king'].includes(rankType);
    const meaningU = isCourt ? COURT_MEANINGS[rankType].up : PIP_MEANINGS[def.suit][r].up;
    const meaningR = isCourt ? COURT_MEANINGS[rankType].rev : PIP_MEANINGS[def.suit][r].rev;
    CARD_DATA.push({
      id: minorId++,
      type: 'minor',
      suit: def.suit,
      rankType,
      rank: r,
      nameZh: `${def.nameZh}${RANK_NAMES_ZH[r]}`,
      nameEn: `${RANK_NAMES_EN[r]} of ${def.suit.charAt(0).toUpperCase() + def.suit.slice(1)}`,
      roman: r === 0 ? 'A' : String(r + 1),
      keywordsZh: '',
      meaningUpright: meaningU,
      meaningReversed: meaningR,
      colors: [],
      icon: isCourt ? `${def.suit}-${rankType}` : '',
    });
  }
}

// ============================================================
// SVG ICON PATHS
// ============================================================

// Major Arcana icon paths (silhouette style, viewBox 0 0 120 160)
export const MAJOR_ICONS = {
  fool: {
    viewBox: '0 0 120 160',
    paths: [
      'M50 40 L70 40 L75 50 L80 50 L85 60 L80 70 L75 80 L70 100 L65 110 L55 110 L50 100 L45 80 L40 70 L35 60 L40 50 Z',
      'M55 45 Q60 40 65 45 Q62 50 55 45Z',
      'M40 35 Q55 20 80 30 Q60 25 40 35Z',
      'M30 65 Q40 55 55 60 L55 65 Q40 60 30 65Z',
      'M90 65 Q80 60 75 65 L75 70 Q85 65 90 65Z',
      'M45 75 Q50 72 55 75 L50 85 Z',
    ],
    colors: ['#2a1548', '#4a1942'],
  },
  magician: {
    viewBox: '0 0 120 160',
    paths: [
      'M40 30 L80 30 L85 40 L85 120 L80 130 L40 130 L35 120 L35 40 Z',
      'M50 50 L70 50 L70 90 L50 90 Z',
      'M45 55 L55 55 L55 85 L45 85 Z',
      'M65 55 L75 55 L75 85 L65 85 Z',
      'M45 95 L75 95 L75 100 L45 100 Z',
      'M55 100 L55 115 L65 115 L65 100',
      'M35 35 L45 30 L55 35 L55 50 L45 50 L35 45 Z',
      'M40 20 L50 15 M50 15 L65 10 L70 15 L60 20',
    ],
    colors: ['#1a1548', '#8b0000'],
  },
  priestess: {
    viewBox: '0 0 120 160',
    paths: [
      'M40 25 L80 25 L85 40 L85 120 L80 135 L40 135 L35 120 L35 40 Z',
      'M45 45 L75 45 L75 50 L45 50 Z',
      'M50 55 L70 55 L70 120 L50 120 Z',
      'M30 50 L40 50 L40 130 L30 130 Z',
      'M90 50 L80 50 L80 130 L90 130 Z',
      'M50 25 L55 15 L65 15 L70 25',
      'M55 30 Q60 35 65 30',
      'M45 60 Q50 55 55 60 L55 70 Q50 65 45 70 Z',
      'M65 60 Q70 55 75 60 L75 70 Q70 65 65 70 Z',
    ],
    colors: ['#0d0d3d', '#1a1a4a'],
  },
  empress: {
    viewBox: '0 0 120 160',
    paths: [
      'M35 35 L85 35 L90 50 L90 120 L85 135 L35 135 L30 120 L30 50 Z',
      'M50 40 L55 20 L65 20 L70 40',
      'M55 20 L45 10 L55 15 L65 10 L70 15 Z',
      'M45 65 Q60 60 75 65 Q72 75 60 78 Q48 75 45 65Z',
      'M40 85 L80 85 L80 95 Q60 100 40 95 Z',
      'M35 50 L40 45 M85 50 L80 45',
    ],
    colors: ['#1a2a0a', '#4a6b1a'],
  },
  emperor: {
    viewBox: '0 0 120 160',
    paths: [
      'M30 30 L90 30 L95 50 L95 120 L90 135 L30 135 L25 120 L25 50 Z',
      'M40 15 L60 10 L80 15 L80 35 L40 35 Z',
      'M55 10 L55 0 L65 0 L65 10',
      'M35 55 L50 70 L55 55 L65 55 L70 70 L85 55',
      'M35 80 L85 80 L85 90 L35 90 Z',
      'M40 100 L50 100 L50 115 L40 115 Z',
      'M70 100 L80 100 L80 115 L70 115 Z',
      'M55 95 L65 95 L65 120 L55 120 Z',
    ],
    colors: ['#1a0a0a', '#6b1a1a'],
  },
  hierophant: {
    viewBox: '0 0 120 160',
    paths: [
      'M40 25 L80 25 L85 45 L85 120 L80 135 L40 135 L35 120 L35 45 Z',
      'M45 10 L55 5 L65 5 L75 10 L75 30 L45 30 Z',
      'M55 5 L55 0 L65 0 L65 5',
      'M45 40 L75 40 L75 50 L45 50 Z',
      'M55 55 L65 55 L65 75 L55 75 Z',
      'M45 80 L75 80 L75 85 L45 85 Z',
      'M50 95 L70 95 L70 115 L50 115',
      'M30 60 L40 70 M90 60 L80 70',
    ],
    colors: ['#1a1530', '#4a3a6b'],
  },
  lovers: {
    viewBox: '0 0 120 160',
    paths: [
      'M35 30 L85 30 L90 45 L90 120 L85 135 L35 135 L30 120 L30 45 Z',
      'M45 35 L50 55 L50 100 L45 110 L40 100 L40 55 Z',
      'M65 35 L70 55 L70 100 L65 110 L60 100 L60 55 Z',
      'M50 35 Q55 20 60 35',
      'M40 50 Q55 40 70 50',
      'M35 60 Q50 50 65 60 L65 65 Q50 55 35 65 Z',
    ],
    colors: ['#2a1030', '#6b1a4a'],
  },
  chariot: {
    viewBox: '0 0 120 160',
    paths: [
      'M25 35 L95 35 L100 55 L95 75 L90 120 L85 135 L25 135 L20 120 L15 75 L10 55 Z',
      'M30 30 L40 15 L80 15 L90 30',
      'M55 15 L55 5 L65 5 L65 15',
      'M20 65 L100 65 L95 75 L15 75 Z',
      'M35 85 L45 85 L45 105 L35 105 Z',
      'M65 85 L75 85 L75 105 L65 105 Z',
      'M50 85 L60 85 L60 115 L50 115 Z',
      'M15 120 L25 120 L25 125 L15 125 Z',
      'M95 120 L85 120 L85 125 L95 125 Z',
    ],
    colors: ['#1a1a2a', '#8b6b00'],
  },
  strength: {
    viewBox: '0 0 120 160',
    paths: [
      'M40 30 L65 30 L70 45 L70 90 L65 100 L40 100 L35 90 L35 45 Z',
      'M60 40 L80 50 L80 70 L60 80',
      'M45 45 L55 45 L55 80 L45 80 Z',
      'M50 20 Q60 10 55 20 Q50 15 50 20Z',
      'M55 30 Q65 25 60 35',
      'M62 50 Q70 55 62 60',
      'M62 65 Q70 70 62 75',
    ],
    colors: ['#1a1008', '#8b6914'],
  },
  hermit: {
    viewBox: '0 0 120 160',
    paths: [
      'M45 30 L75 30 L80 45 L80 120 L75 135 L45 135 L40 120 L40 45 Z',
      'M50 35 L55 50 L55 100 L50 110 L45 100 L45 50 Z',
      'M55 25 Q60 20 55 15 L60 5 L65 10 L65 25',
      'M55 15 Q50 18 55 25',
      'M55 75 Q50 70 45 75',
      'M55 75 L65 80 L60 90 L55 85 Z',
      'M35 55 L45 60 L35 65',
    ],
    colors: ['#0a0a1a', '#1a1a3a'],
  },
  wheel: {
    viewBox: '0 0 120 160',
    paths: [
      'M60 30 Q90 45 90 80 Q90 115 60 130 Q30 115 30 80 Q30 45 60 30Z M60 45 Q80 55 80 80 Q80 105 60 115 Q40 105 40 80 Q40 55 60 45Z M60 55 Q70 60 70 80 Q70 100 60 105 Q50 100 50 80 Q50 60 60 55Z',
      'M25 40 L15 35 L20 45',
      'M95 40 L105 35 L100 45',
      'M25 120 L15 125 L20 115',
      'M95 120 L105 125 L100 115',
      'M60 30 L60 15 L65 20',
      'M60 130 L60 145 L65 140',
      'M30 80 L15 80 L20 75',
      'M90 80 L105 80 L100 75',
    ],
    colors: ['#1a1520', '#4a3570'],
  },
  justice: {
    viewBox: '0 0 120 160',
    paths: [
      'M40 30 L80 30 L85 45 L85 120 L80 135 L40 135 L35 120 L35 45 Z',
      'M55 45 L65 45 L65 110 L55 110 Z',
      'M50 35 Q60 25 70 35 M60 25 L60 15',
      'M35 60 L85 60 M35 65 L85 65',
      'M50 115 L55 125 L65 125 L70 115',
      'M40 80 L50 80 M70 80 L80 80',
    ],
    colors: ['#1a1530', '#2a2a5a'],
  },
  hangedman: {
    viewBox: '0 0 120 160',
    paths: [
      'M55 5 L65 5 L65 30 L55 30 Z',
      'M60 5 L60 0',
      'M55 30 L40 40 L45 45 L60 35 L75 45 L80 40 L65 30 Z',
      'M45 45 L40 70 L50 75 L50 50',
      'M75 45 L80 70 L70 75 L70 50',
      'M40 90 L55 85 L45 100',
      'M80 90 L65 85 L75 100',
    ],
    colors: ['#151530', '#3a3a5a'],
  },
  death: {
    viewBox: '0 0 120 160',
    paths: [
      'M25 35 L95 40 L90 60 L90 120 L85 130 L25 125 L20 120 L20 60 Z',
      'M40 45 Q50 35 60 45 Q70 35 80 45',
      'M45 55 Q50 50 55 55 L55 65 L45 65 Z',
      'M65 55 Q70 50 75 55 L75 65 L65 65 Z',
      'M40 80 Q50 70 60 80 Q70 70 80 80',
      'M50 85 Q55 80 60 85',
      'M35 45 L25 30 L30 25 L45 40',
      'M85 45 L95 30 L90 25 L75 40',
      'M20 100 Q40 120 60 100 Q80 120 95 100',
    ],
    colors: ['#0a0a0a', '#1a1015'],
  },
  temperance: {
    viewBox: '0 0 120 160',
    paths: [
      'M45 30 L75 30 L80 45 L80 120 L75 135 L45 135 L40 120 L40 45 Z',
      'M55 30 L55 60 Q60 65 65 60 L65 110',
      'M50 40 L55 50 L50 60 Z',
      'M70 40 L65 50 L70 60 Z',
      'M45 60 L55 65 L55 70 L45 65 Z',
      'M75 55 L65 60 L65 65 L75 60 Z',
      'M55 55 L60 50 L65 55',
      'M45 120 L55 130 L65 120 L75 130',
    ],
    colors: ['#1a1525', '#4a3570'],
  },
  devil: {
    viewBox: '0 0 120 160',
    paths: [
      'M35 25 L85 25 L90 40 L90 120 L85 130 L35 130 L30 120 L30 40 Z',
      'M45 20 L55 5 L65 5 L75 20',
      'M40 35 Q50 30 60 35 Q70 30 80 35 L75 40 Q60 35 45 40 Z',
      'M45 45 Q50 40 55 45 L55 80 L45 80 Z',
      'M75 45 Q70 40 65 45 L65 80 L75 80 Z',
      'M45 70 L55 75 L55 95 L45 95 Z',
      'M65 70 L75 75 L75 95 L65 95 Z',
      'M40 105 L55 115 L65 115 L80 105 L70 125 L50 125 Z',
    ],
    colors: ['#1a0505', '#5a0a0a'],
  },
  tower: {
    viewBox: '0 0 120 160',
    paths: [
      'M30 20 L90 20 L85 90 L80 140 L40 140 L35 90 Z',
      'M25 10 L95 10 L90 25 L30 25 Z',
      'M35 45 L45 45 L45 90 L35 90 Z',
      'M55 45 L65 45 L65 90 L55 90 Z',
      'M75 45 L85 45 L85 90 L75 90 Z',
      'M40 5 L55 15 L50 20 L40 10 Z',
      'M75 5 L65 10 L70 20 L80 10 Z',
      'M30 60 L15 50 L20 55 L35 65',
      'M85 70 L105 60 L100 65 L80 75',
      'M45 110 Q40 100 50 105 Q55 100 60 110',
      'M65 120 Q60 110 70 115 Q75 110 80 120',
    ],
    colors: ['#1a1a0a', '#5a4a0a'],
  },
  star: {
    viewBox: '0 0 120 160',
    paths: [
      'M35 40 L85 40 L90 55 L85 90 L80 130 L40 130 L35 90 L30 55 Z',
      'M50 50 L60 35 L70 50 L60 45 Z',
      'M50 45 L60 30 L70 45 L60 40 Z',
      'M35 75 L60 85 L85 75 L85 130 L35 130 Z',
      'M45 90 L55 90 L55 120 L45 120 Z',
      'M65 90 L75 90 L75 120 L65 120 Z',
      'M40 60 Q55 65 60 55 Q65 65 80 60',
    ],
    colors: ['#0a0a2a', '#1a1a5a'],
  },
  moon: {
    viewBox: '0 0 120 160',
    paths: [
      'M35 30 L85 30 L90 45 L90 130 L85 140 L35 140 L30 130 L30 45 Z',
      'M45 55 Q60 45 75 55 Q60 60 45 55Z',
      'M50 75 Q55 70 60 75 L60 95 Q55 90 50 95 Z',
      'M65 85 Q70 80 75 85 L75 100 Q70 95 65 100 Z',
      'M35 110 Q55 100 85 110 L85 120 Q55 110 35 120 Z',
      'M40 100 Q45 95 50 100 L45 115 Z',
    ],
    colors: ['#0a0a1a', '#1a1540'],
  },
  sun: {
    viewBox: '0 0 120 160',
    paths: [
      'M35 30 L85 30 L90 50 L90 130 L85 140 L35 140 L30 130 L30 50 Z',
      'M45 50 Q60 35 75 50 Q60 55 45 50Z',
      'M50 55 Q55 50 60 55 L60 75 Q55 80 50 75 Z',
      'M60 55 Q65 50 70 55 L70 75 Q65 80 60 75 Z',
      'M45 90 L75 90 Q75 105 60 110 Q45 105 45 90Z',
      'M35 115 L45 115 L40 125 Z',
      'M75 115 L85 115 L80 125 Z',
      'M55 110 L65 110 L60 125 Z',
    ],
    colors: ['#2a1a00', '#8b6914'],
  },
  judgement: {
    viewBox: '0 0 120 160',
    paths: [
      'M35 30 L85 30 L90 45 L90 130 L85 140 L35 140 L30 130 L30 45 Z',
      'M50 25 L55 5 L65 5 L70 25',
      'M45 40 L75 40 L75 55 L45 55 Z',
      'M55 55 L55 80 L50 85 L50 100 L55 105',
      'M65 55 L65 80 L70 85 L70 100 L65 105',
      'M40 60 L45 55 M80 60 L75 55',
      'M40 95 L55 85 L65 85 L80 95 L75 115 L60 120 L45 115 Z',
    ],
    colors: ['#1a1530', '#3a2a6a'],
  },
  world: {
    viewBox: '0 0 120 160',
    paths: [
      'M30 30 L90 30 L95 50 L95 130 L90 145 L30 145 L25 130 L25 50 Z',
      'M45 45 Q60 35 75 45 Q60 50 45 45Z',
      'M55 50 L60 115 L55 120 L50 115 Z',
      'M65 50 L60 115 L65 120 L70 115 Z',
      'M35 75 L55 65 L65 65 L85 75 L85 85 L65 95 L55 95 L35 85 Z',
      'M40 105 L50 100 L55 100 M80 105 L70 100 L65 100',
      'M35 125 L50 120 L50 130 Z M85 125 L70 120 L70 130 Z',
      'M50 130 L55 140 L65 140 L70 130',
    ],
    colors: ['#152530', '#2a4a6b'],
  },
};

// Suit symbols (viewBox 0 0 40 40)
export const SUIT_SYMBOLS = {
  wands: {
    viewBox: '0 0 40 40',
    path: 'M18 38 L14 20 L8 18 L20 2 L32 18 L26 20 L22 38 M16 26 L20 30 L24 26',
  },
  cups: {
    viewBox: '0 0 40 40',
    path: 'M8 15 Q8 5 20 5 Q32 5 32 15 Q32 25 20 30 Q8 25 8 15Z M12 30 Q12 22 20 30 Q28 22 28 30 L24 38 L16 38 Z',
  },
  swords: {
    viewBox: '0 0 40 40',
    path: 'M18 20 L2 2 M22 20 L38 2 M20 18 L20 38 M16 38 L20 28 L24 38 M14 32 L20 30 L26 32',
  },
  pentacles: {
    viewBox: '0 0 40 40',
    path: 'M20 4 Q28 10 28 20 Q28 30 20 36 Q12 30 12 20 Q12 10 20 4Z M20 9 L22 16 L18 16 Z M18 20 L24 22 L22 18 M20 31 L18 24 L22 24 Z M20 10 L22 18 M28 20 L22 22 M14 20 L18 18',
  },
};

// Court card silhouettes (viewBox 0 0 80 100)
export const COURT_SILHOUETTES = {
  page: 'M35 10 L45 10 L48 25 L48 45 L42 50 L42 85 L38 85 L38 50 L32 45 L32 25 Z M36 5 L40 2 L44 5 L40 8 Z',
  knight: 'M30 10 L50 10 L55 25 L55 35 L60 40 L65 55 L60 60 L58 85 L54 85 L52 60 L45 55 L40 60 L40 85 L36 85 L36 65 L32 50 L32 40 Z M50 0 L40 5 L48 5 Z',
  queen: 'M30 10 L50 10 L52 25 L50 40 L45 50 L45 85 L40 85 L40 55 L35 45 L35 85 L30 85 L30 55 L28 40 L28 25 Z M34 2 L40 5 L46 2 L44 10 L36 10 Z',
  king: 'M28 10 L52 10 L54 25 L52 40 L48 50 L48 85 L42 85 L42 55 L38 45 L38 85 L32 85 L32 50 L28 40 L28 25 Z M32 2 L40 5 L48 2 L50 12 L30 12 Z M36 12 L40 18 L44 12',
};

// ============================================================
// Helper functions
// ============================================================

export function shuffleDeck() {
  const deck = [...CARD_DATA];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function getCardById(id) {
  return CARD_DATA.find((c) => c.id === id);
}

export function getSuitColor(card) {
  if (card.type === 'minor') {
    return SUIT_COLORS[card.suit];
  }
  return null;
}

export function getPositionMeaning(position) {
  const meanings = {
    0: { label: '过去', description: '这张牌揭示了过去对当前处境的影响，以及导致现状的根源。' },
    1: { label: '现在', description: '这张牌展现了当前的状态，你所面临的挑战与机遇。' },
    2: { label: '未来', description: '这张牌预示即将到来的变化，以及可能的最终结果。' },
  };
  return meanings[position];
}
