const $ = (id) => document.getElementById(id);

const eras = [
  { id: "academy", title: "海岛青训", years: "2002-2003", age: "17-18岁", summary: "跑不死的小岛少年，训练狂、爱照镜子、还没学会让公关部加班。", goal: "潜力新星", quote: "训练结束后还要加练一小时。" },
  { id: "red", title: "红衣边锋", years: "2003-2009", age: "18-24岁", summary: "花活、奖杯、眨眼、队友目光，以及第一次知道镜头比后卫更难甩开。", goal: "联赛冠军", quote: "踩单车可以，别把公关部也踩晕。" },
  { id: "royal", title: "白衣王朝", years: "2009-2018", age: "24-33岁", summary: "数据像修改器，商业像印钞机，税务顾问像副本 Boss。", goal: "金球与纪录", quote: "你享受聚光灯吗，还是快被它烤熟了？" },
  { id: "wander", title: "豪门漂流", years: "2018-2022", age: "33-37岁", summary: "新的联赛、新的老板、新的采访话筒，以及越来越短的耐心条。", goal: "余晖续命", quote: "替补席也有摄像机。" },
  { id: "desert", title: "沙漠巡演", years: "2023-2030", age: "38-45岁", summary: "天价合同、品牌巡演、纪录片镜头，连热搜都开始踢养生球。", goal: "钞能力传奇", quote: "钱不是万能的，但能买很多解释稿。" },
  { id: "myth", title: "疯魔晚年", years: "2031-2038", age: "45-52岁", summary: "退役、复出、再退役、再复出。每次发布会都像一场自我加冕。", goal: "神话或笑话", quote: "世界不需要理解我，世界只需要开摄像机。" },
  { id: "after", title: "传奇余烬", years: "2039+", age: "52岁+", summary: "酒店、播客、真人秀、元宇宙雕像，旧闻和新梗在搜索框里重逢。", goal: "形象修复", quote: "真正的补时，发生在退役以后。" },
];

const eventDeck = [
  { year: [2002, 2003], era: "academy", icon: "训", title: "凌晨跑圈直播", heat: "cool", source: "青训传闻", text: "他把训练量发到校园论坛，配文“别人睡觉我进化”。队友开始怀疑更衣室里是不是有第二个闹钟。", effects: ["体能 +8", "队友耐心 -3"], decisions: [{ label: "请队友一起练", delta: { pressure: 2, club: 4, ego: 2 } }, { label: "独自卷死所有人", delta: { pressure: 5, trust: -4, ego: 5, fame: 2 } }] },
  { year: [2002, 2004], era: "academy", icon: "鞋", title: "青训鞋柜宣言", heat: "cool", source: "青训宿舍", text: "他在鞋柜上贴了纸条：未来所有人都会记住这双鞋。清洁阿姨说先把泥擦了再谈未来。", effects: ["野心 +5", "队友困惑 +4"], decisions: [{ label: "把纸条撕掉", delta: { trust: 4, madness: -1 } }, { label: "加贴签名照", delta: { ego: 7, madness: 3, fame: 2, trust: -3 } }] },
  { year: [2003, 2005], era: "red", icon: "摔", title: "禁区边缘艺术倒地", heat: "warm", source: "早期比赛切片", text: "一次轻微身体接触后，他完成了三段式旋转落地。慢镜头显示草皮先向他道歉。", effects: ["争议 +12", "任意球机会 +4"], decisions: [{ label: "承认夸张了", delta: { fans: 4, pressure: -4, madness: -2 } }, { label: "发布受力分析图", delta: { fame: 4, pressure: 8, madness: 5, fans: -5 } }] },
  { year: [2004, 2005], era: "red", icon: "镜", title: "赛前发胶仪式", heat: "cool", source: "更衣室小道消息", text: "开球前他用了十二分钟整理刘海，主教练以为战术板丢了，后来发现战术板在他镜子后面。", effects: ["个人品牌 +5", "队友白眼 +6"], decisions: [{ label: "缩短仪式", delta: { trust: 5, ego: -2 } }, { label: "申请专属镜灯", delta: { ego: 8, fame: 3, club: -3 } }] },
  { year: [2006, 2006], era: "red", icon: "眨", title: "眨眼名场面", heat: "hot", source: "架空赛事切片", text: "淘汰赛后，一个过于灵动的眼神被剪成三十种慢放版本。队友在飞机上全程戴墨镜。", effects: ["热搜 +25", "队友信任 -10"], decisions: [{ label: "公开拥抱队友", delta: { pressure: -8, trust: 9 } }, { label: "说这是战术眼神", delta: { pressure: 11, fame: 5, ego: 8, trust: -8 } }] },
  { year: [2007, 2009], era: "red", icon: "抢", title: "抢点抢到队友脚下", heat: "warm", source: "比赛恶趣味", text: "队友单刀面对空门，他从斜后方冲出完成“史诗级解围”。技术统计把它算成对方门将的精神助攻。", effects: ["进球欲 +12", "队友信任 -15"], decisions: [{ label: "承认看错方向", delta: { pressure: -5, trust: 5 } }, { label: "强调嗅觉敏锐", delta: { pressure: 9, ego: 9, trust: -12, fame: 4 } }] },
  { year: [2010, 2012], era: "royal", icon: "税", title: "肖像权迷宫", heat: "hot", source: "虚构财务副本", text: "会计递来一摞文件，标题长得像禁区外任意球路线。每一页都写着“合法但很难解释”。", effects: ["现金 -18", "压力 +20", "赞助警觉 +12"], decisions: [{ label: "补缴并换顾问", delta: { pressure: -6, money: -18, sponsor: 5 } }, { label: "开发布会硬刚", delta: { pressure: 18, money: -8, sponsor: -10, fame: -4 } }] },
  { year: [2012, 2015], era: "royal", icon: "嘘", title: "嘘声回敬模式", heat: "warm", source: "主场舆论", text: "主场观众刚嘘了一声，他立刻完成三连表情：摊手、摇头、指自己。导播差点以为这是新庆祝动作。", effects: ["球迷关系 -10", "疯魔 +6"], decisions: [{ label: "赛后感谢球迷", delta: { fans: 8, pressure: -4 } }, { label: "继续指自己", delta: { fans: -12, ego: 10, madness: 7 } }] },
  { year: [2014, 2017], era: "royal", icon: "赞", title: "赞助商洁白牙齿计划", heat: "cool", source: "商业合作", text: "赞助商要求他笑得更商业。他照做了，广告牌反光到门将投诉视线受影响。", effects: ["资产 +12", "赞助 +10"], decisions: [{ label: "认真拍完", delta: { money: 12, sponsor: 10 } }, { label: "要求广告主换金色王座", delta: { money: 18, sponsor: -4, ego: 8 } }] },
  { year: [2016, 2018], era: "royal", icon: "宴", title: "旧夜重上热搜", heat: "hot", source: "虚构娱乐旧闻", text: "多年以前的派对传闻突然复活。细节无人确认，但标题很确认：足够让赞助商睡不着。", effects: ["赞助风险 +22", "公众信任 -10"], decisions: [{ label: "暂停商业活动", delta: { pressure: -8, money: -10, sponsor: 4, fans: 3 } }, { label: "律师函轰炸", delta: { pressure: 10, fame: -4, sponsor: -8, fans: -8 } }] },
  { year: [2018, 2020], era: "wander", icon: "椅", title: "替补席凝视", heat: "warm", source: "转播镜头", text: "镜头给到他坐在替补席，眼神像在审判整个足球文明。旁边小将悄悄挪开半米。", effects: ["俱乐部关系 -10", "疯魔 +8"], decisions: [{ label: "主动鼓励小将", delta: { trust: 7, club: 6, madness: -3 } }, { label: "发布训练照暗示", delta: { club: -12, ego: 9, pressure: 8, fame: 5 } }] },
  { year: [2021, 2022], era: "wander", icon: "机", title: "袭击小球迷手机", heat: "hot", source: "架空赛后冲突", text: "输球后通道边，一部举太近的手机被他一巴掌拍飞。屏幕碎成了七块，公关部碎成了八块。", effects: ["公众好感 -20", "压力 +24", "热搜 +40"], decisions: [{ label: "赔手机并邀请看球", delta: { pressure: -12, fans: 10, money: -2, madness: -4 } }, { label: "说手机越位在先", delta: { pressure: 15, fans: -18, madness: 12, fame: 6 } }] },
  { year: [2022, 2023], era: "wander", icon: "麦", title: "爆炸采访", heat: "hot", source: "虚构电视专访", text: "主持人只问了一句“最近如何”，他回答了四十分钟，从饮水机到俱乐部食堂都被点名批评。", effects: ["俱乐部关系 -35", "热搜 +45"], decisions: [{ label: "收回食堂段落", delta: { club: 8, pressure: -7 } }, { label: "推出导演剪辑版", delta: { club: -22, sponsor: -10, fame: 12, madness: 14 } }] },
  { year: [2023, 2026], era: "desert", icon: "钱", title: "天价合同发布会", heat: "warm", source: "转会肥皂剧", text: "合同数字大到字幕组临时加宽屏幕。主持人问竞技目标，他回答“这是项目，也是宇宙使命”。", effects: ["资产 +35", "竞技声望 -8"], decisions: [{ label: "强调开拓联赛", delta: { money: 30, sponsor: 7, pressure: -3 } }, { label: "只谈命运召唤", delta: { money: 38, madness: 7, fans: -5 } }] },
  { year: [2024, 2028], era: "desert", icon: "解", title: "再次解围队友绝佳机会", heat: "hot", source: "比赛恶趣味", text: "队友门前推空门，他突然飞身补射，把球垫上看台。慢镜显示：他确实碰到了，球也确实不想进去。", effects: ["队友信任 -22", "热搜 +32"], decisions: [{ label: "请全队吃饭", delta: { trust: 10, money: -1, pressure: -3 } }, { label: "宣称角度不够神圣", delta: { trust: -18, ego: 12, madness: 10, fame: 5 } }] },
  { year: [2025, 2029], era: "desert", icon: "怒", title: "场边手势谜案", heat: "warm", source: "短视频切片", text: "一次抱怨、一次手势、一次被循环剪辑的表情。算法宣布：今天不用踢球也能上榜。", effects: ["热搜 +16", "好感 -8"], decisions: [{ label: "赛后自嘲", delta: { pressure: -8, fans: 6 } }, { label: "拒绝采访", delta: { pressure: 10, fans: -8, madness: 6 } }] },
  { year: [2028, 2031], era: "desert", icon: "像", title: "自建铜像 2.0", heat: "warm", source: "品牌工程", text: "新雕像揭幕，脸部比例再次成为互联网艺术史争议。当地导游说：看久了会进球。", effects: ["名望 +8", "疯魔 +8"], decisions: [{ label: "接受网友玩梗", delta: { fame: 6, fans: 5, pressure: -5 } }, { label: "要求重铸更像神", delta: { money: -4, madness: 11, sponsor: -4 } }] },
  { year: [2031, 2034], era: "myth", icon: "退", title: "第三次退役发布会", heat: "hot", source: "晚年循环", text: "他说这是最后一次。记者们没有记录这句话，只在表格里把“最后一次”编号改成 3。", effects: ["信任 -8", "热搜 +20"], decisions: [{ label: "真的休息一年", delta: { pressure: -12, madness: -7 } }, { label: "三个月后复出", delta: { fame: 10, madness: 15, club: -10 } }] },
  { year: [2032, 2036], era: "myth", icon: "冠", title: "要求全队喊陛下", heat: "hot", source: "更衣室疯魔", text: "训练前他发明新仪式：队友传球前必须喊“陛下”。助教把这写进战术板，又默默擦掉。", effects: ["疯魔 +18", "队友信任 -25"], decisions: [{ label: "改成玩笑口号", delta: { trust: 8, madness: -6 } }, { label: "印成队规", delta: { trust: -25, club: -16, madness: 20, fame: 8 } }] },
  { year: [2035, 2038], era: "myth", icon: "雕", title: "替自己申请永久首发", heat: "hot", source: "合同条款奇观", text: "新合同第七条写着：只要他能走到球场，就默认首发。法务部说这不是合同，是寓言。", effects: ["俱乐部关系 -30", "赞助惊恐 +12"], decisions: [{ label: "删除荒唐条款", delta: { club: 12, sponsor: 4, madness: -8 } }, { label: "追加王座条款", delta: { club: -28, sponsor: -16, madness: 22, money: 8 } }] },
  { year: [2037, 2042], era: "after", icon: "播", title: "播客怒喷年轻人", heat: "warm", source: "退役后内容创业", text: "他在播客里说现在年轻人不够自律，然后广告切到他的新款自律香水。", effects: ["资产 +6", "年轻球迷 -10"], decisions: [{ label: "请年轻球员连线", delta: { fans: 5, trust: 4 } }, { label: "开付费骂人频道", delta: { money: 10, fans: -9, madness: 8 } }] },
  { year: [2039, 2050], era: "after", icon: "像", title: "元宇宙自我纪念馆", heat: "cool", source: "晚年商业化", text: "玩家进入展馆后必须先看七分钟庆祝动作教学，跳过按钮被设计在越位位置。", effects: ["资产 +10", "疯魔 +6"], decisions: [{ label: "开放免费参观", delta: { fans: 8, money: 3 } }, { label: "按庆祝次数收费", delta: { money: 14, fans: -8, madness: 6 } }] },
];

const achievements = [
  { id: "first_goal", title: "第一脚世界波", desc: "进球达到 1 个", check: (s) => s.goals >= 1 },
  { id: "hundred", title: "百球机器", desc: "进球达到 100 个", check: (s) => s.goals >= 100 },
  { id: "rich", title: "合同像电话号", desc: "资产超过 ¥100M", check: (s) => s.money >= 100 },
  { id: "phone", title: "手机碎成七块", desc: "触发手机冲突事件", check: (s) => s.seenEvents.includes("袭击小球迷手机") },
  { id: "clearance", title: "进攻型解围大师", desc: "触发解围队友机会事件", check: (s) => s.seenEvents.some((x) => x.includes("解围队友")) },
  { id: "trend", title: "热搜包年用户", desc: "热搜累计超过 250", check: (s) => s.heat >= 250 },
  { id: "mad", title: "疯魔入圣", desc: "疯魔超过 90", check: (s) => s.madness >= 90 },
  { id: "beloved", title: "还算有人爱", desc: "球迷关系超过 85", check: (s) => s.fans >= 85 },
  { id: "burned", title: "更衣室冰点", desc: "队友信任低于 20", check: (s) => s.trust <= 20 },
  { id: "immortal", title: "补时到天荒地老", desc: "模拟到 2040 年", check: (s) => s.year >= 2040 },
];

eventDeck.push(
  { year: [2002, 2004], era: "academy", icon: "照", title: "证件照要求重拍七次", heat: "cool", source: "青训注册处", text: "注册证件照拍完后，他说左脸还没准备好。工作人员第一次见到有人把青训报名拍成杂志封面。", effects: ["自我要求 +6", "行政耐心 -5"], decisions: [{ label: "接受普通照片", delta: { club: 4, pressure: -2 } }, { label: "要求打光重拍", delta: { ego: 6, madness: 3, club: -4 } }], followups: ["注册处终于下班，照片看起来普通得令人安心。", "重拍版本被贴到公告栏，旁边还多了一张工作人员的请假条。"] },
  { year: [2002, 2004], era: "academy", icon: "餐", title: "食堂蛋白质清单", heat: "cool", source: "青训食堂", text: "他拿着小本记录每个队友的蛋白质摄入，语气像未来队长，实际像食堂审计。", effects: ["自律 +8", "队友尴尬 +6"], decisions: [{ label: "只管自己餐盘", delta: { trust: 5, madness: -2 } }, { label: "公布队友排名", delta: { trust: -8, ego: 6, fame: 2 } }], followups: ["队友松了口气，终于能安静吃一根薯条。", "蛋白质榜单引发宿舍冷战，排名最后的人把他的鸡胸肉藏了起来。"] },
  { year: [2002, 2005], era: "academy", icon: "签", title: "给未来粉丝预签名", heat: "cool", source: "宿舍抽屉", text: "他提前签了两百张签名卡，说以后会涨价。室友问现在谁要，他说历史会要。", effects: ["商业嗅觉 +5", "室友困惑 +8"], decisions: [{ label: "收进抽屉", delta: { pressure: -2, trust: 3 } }, { label: "宿舍门口开售", delta: { money: 0.1, ego: 5, madness: 4, trust: -4 } }], followups: ["签名卡暂时沉睡，抽屉成了唯一相信他的投资机构。", "第一天只卖出一张，买家是室友，付款方式是让他别再推销。"] },
  { year: [2003, 2008], era: "red", icon: "哭", title: "边线哭成战术暂停", heat: "warm", source: "青年赛后镜头", text: "被换下后他在边线把毛巾盖成王冠形状。助教想安慰，发现他正在对替补席进行眼神审判。", effects: ["镜头 +12", "更衣室尴尬 +8"], decisions: [{ label: "承认太想赢", delta: { trust: 5, fans: 4, pressure: -3 } }, { label: "说球队配不上眼泪", delta: { trust: -12, club: -8, madness: 7, fame: 4 } }], followups: ["队友在训练后拍了拍他肩膀，气氛短暂回暖。论坛开始流传“有胜负欲不是坏事”的长帖。", "更衣室开始出现奇怪沉默，替补席旁边的纸巾盒被赞助商撤走，怕被拍成连续剧。"] },
  { year: [2005, 2009], era: "red", icon: "墙", title: "任意球人墙内讧", heat: "warm", source: "训练基地录像", text: "训练任意球时，他要求人墙站得更像“被历史击中的样子”。中卫问这是不是训练，门将说像行为艺术。", effects: ["任意球 +6", "队友耐心 -8"], decisions: [{ label: "请全队喝咖啡", delta: { trust: 7, money: -0.2 } }, { label: "安排人墙站位讲座", delta: { trust: -9, ego: 8, madness: 5 } }], followups: ["咖啡机成了临时和平协议，门将甚至夸他今天只练了二十脚。", "讲座持续九十分钟，最后连助教都开始怀疑自己是不是人墙的一部分。"] },
  { year: [2008, 2011], era: "royal", icon: "签", title: "签约照抢走老板 C 位", heat: "cool", source: "转会发布会", text: "新东家发布会合影，他凭本能往中间滑了半步。摄影师没发现，老板发现了。", effects: ["名望 +6", "俱乐部暗流 +5"], decisions: [{ label: "补拍一张正常的", delta: { club: 5, pressure: -2 } }, { label: "把照片设成头像", delta: { club: -7, ego: 7, fame: 4 } }], followups: ["补拍照里他站在边上，但微笑亮度仍然像主赞助商。", "俱乐部高层群聊安静了十二分钟，随后有人发了一个“裁剪工具”表情包。"] },
  { year: [2010, 2016], era: "royal", icon: "饼", title: "空门也要倒钩", heat: "hot", source: "杯赛名场面", text: "队友横传到门线上，他选择倒钩，球飞向角旗区。解说沉默两秒后说：想象力领先比分。", effects: ["热搜 +28", "队友信任 -14"], decisions: [{ label: "赛后请队友吃饭", delta: { trust: 8, pressure: -4, money: -0.8 } }, { label: "说普通推射不够史诗", delta: { trust: -16, madness: 9, fame: 6 } }], followups: ["饭桌上没人提那脚球，只有边后卫默默把餐巾叠成空门形状。", "第二天训练，队友传球前都会先问一句：这次能不能普通一点？"] },
  { year: [2011, 2018], era: "royal", icon: "奖", title: "奖杯合影表情管理失败", heat: "warm", source: "颁奖夜后台", text: "队友拿奖时他鼓掌慢了半拍，脸上写着“这集我不是主角？”被截成九宫格。", effects: ["热搜 +18", "队友信任 -8"], decisions: [{ label: "发长文祝贺", delta: { trust: 8, fans: 3, pressure: -3 } }, { label: "晒自己的训练腹肌", delta: { ego: 10, trust: -10, madness: 6, fame: 5 } }], followups: ["祝贺长文被公关部逐字检查，最后只留下三个感叹号还算真诚。", "腹肌照点赞很高，但队友群里没人接话，只有体能教练回了个已读。"] },
  { year: [2013, 2018], era: "royal", icon: "厨", title: "食堂鸡胸肉战争", heat: "cool", source: "队内饮食传说", text: "他要求食堂把鸡胸肉切成数字 7。厨师说可以，但番茄也会因此失去尊严。", effects: ["自律 +8", "后勤压力 +6"], decisions: [{ label: "改回正常切法", delta: { club: 5, trust: 3 } }, { label: "推出七号套餐", delta: { sponsor: 7, money: 4, madness: 5 } }], followups: ["后勤组松了口气，餐盘终于不再像数字命理现场。", "七号套餐卖爆了，但年轻球员开始把所有蔬菜摆成他的庆祝姿势。"] },
  { year: [2018, 2022], era: "wander", icon: "门", title: "训练场提前离开", heat: "hot", source: "训练基地门口", text: "替补训练还没结束，他背包已经上肩。保安问去哪，他说去找尊重。", effects: ["俱乐部关系 -18", "热搜 +26"], decisions: [{ label: "第二天提前到场", delta: { club: 9, trust: 4, pressure: -5 } }, { label: "发黑白背影照", delta: { club: -14, madness: 10, fame: 7 } }], followups: ["第二天他真的第一个到，摄影师也第一个到，双方都假装偶遇。", "黑白背影照被做成手机壁纸，也被做成离职申请模板。"] },
  { year: [2019, 2023], era: "wander", icon: "瓶", title: "发布会移走赞助饮料", heat: "warm", source: "赛前发布会", text: "他把桌上的气泡饮料推开，换上水。赞助经理的笑容从商业合作变成商业灾难。", effects: ["赞助商 -10", "自律人设 +12"], decisions: [{ label: "补拍赞助短片", delta: { sponsor: 8, money: 2 } }, { label: "现场开健康讲座", delta: { sponsor: -12, fame: 5, madness: 5 } }], followups: ["短片里他勉强拿着瓶子，眼神像被迫参加点球大战。", "健康讲座冲上热搜，赞助商连夜把合同里的饮料改成“液体资产”。"] },
  { year: [2021, 2024], era: "wander", icon: "更", title: "更衣室投票泄露", heat: "hot", source: "队内匿名截图", text: "队内匿名投票题目是“谁最需要少开一次发布会”。他以压倒性票数当选。", effects: ["队友信任 -18", "压力 +18"], decisions: [{ label: "请队友匿名喝酒", delta: { trust: 8, pressure: -4, money: -1 } }, { label: "要求查出谁投票", delta: { trust: -18, club: -10, madness: 12 } }], followups: ["喝酒局没人承认投票，但大家都承认酒不错。", "调查没有结果，除了让所有人确认匿名投票非常必要。"] },
  { year: [2023, 2028], era: "desert", icon: "沙", title: "沙漠广告骑骆驼入场", heat: "warm", source: "商业拍摄现场", text: "广告导演想拍史诗感，他要求骑骆驼入场并慢镜亲吻合同。骆驼拒绝配合，成为唯一清醒角色。", effects: ["资产 +8", "疯魔 +5"], decisions: [{ label: "删掉亲吻合同镜头", delta: { sponsor: 6, madness: -3 } }, { label: "给骆驼也签肖像权", delta: { money: 6, madness: 8, sponsor: -3 } }], followups: ["删掉后广告正常许多，只剩下两秒钟过于虔诚的合同特写。", "骆驼经纪团队不存在，但法务还是认真开了会。"] },
  { year: [2024, 2030], era: "desert", icon: "哨", title: "友谊赛申请个人 VAR", heat: "hot", source: "巡演赛", text: "他认为每次自己倒地都应该单独回看。裁判说 VAR 是系统，不是情绪客服。", effects: ["热搜 +22", "裁判关系 -10"], decisions: [{ label: "接受裁判解释", delta: { pressure: -5, fans: 4 } }, { label: "要求慢放到满意", delta: { pressure: 8, madness: 11, fans: -7 } }], followups: ["他点了点头，但全场都看见他在草皮上画了一个隐形屏幕。", "慢放没有到满意，直播间倒是满意了，切片素材够用一整周。"] },
  { year: [2026, 2032], era: "desert", icon: "子", title: "青训小将传球不够崇敬", heat: "warm", source: "训练营开放日", text: "小将给他传球力度稍大，他说这不是传球，这是对历史的不尊重。孩子当场学会沉默。", effects: ["年轻球员 -12", "疯魔 +8"], decisions: [{ label: "送小将球鞋", delta: { fans: 6, trust: 4, madness: -4 } }, { label: "开尊重课程", delta: { trust: -10, madness: 10, fame: 4 } }], followups: ["小将收下球鞋，说谢谢前先看了看有没有镜头。", "尊重课程第一章叫《传球前先理解伟大》，青训主管开始头疼。"] },
  { year: [2031, 2038], era: "myth", icon: "梦", title: "宣布梦中进球也算纪录", heat: "hot", source: "晚年发布会", text: "他说昨晚梦里打进三球，应该计入精神总进球。记者没有反驳，只是确认录音开着。", effects: ["疯魔 +18", "热搜 +35"], decisions: [{ label: "改称只是玩笑", delta: { pressure: -8, madness: -6, fans: 5 } }, { label: "提交梦境报告", delta: { madness: 18, sponsor: -8, fame: 8 } }], followups: ["玩笑说法暂时止血，但网友已经开始整理他的梦境射手榜。", "梦境报告长达七页，唯一严谨的是页码。"] },
  { year: [2033, 2040], era: "myth", icon: "台", title: "发布会自带掌声按钮", heat: "hot", source: "新闻厅异常设备", text: "他说媒体太冷淡，于是带了一个掌声按钮。每次问题尖锐，现场就响起三秒欢呼。", effects: ["媒体关系 -16", "疯魔 +16"], decisions: [{ label: "把按钮送给主持人", delta: { pressure: -5, fans: 4 } }, { label: "升级成欢呼音效板", delta: { madness: 14, fans: -6, fame: 5 } }], followups: ["主持人收下按钮，下一场发布会用它打断了他的长篇自夸。", "音效板新增“历史最佳”按钮，公关团队新增高血压病例。"] },
  { year: [2035, 2045], era: "after", icon: "店", title: "酒店早餐必须七点零七分", heat: "warm", source: "自家酒店试营业", text: "他规定早餐 7:07 开始供应，迟到者只能吃“替补麦片”。住客以为这是沉浸式逃生游戏。", effects: ["资产 +5", "口碑 -8"], decisions: [{ label: "改为普通自助餐", delta: { fans: 5, sponsor: 4 } }, { label: "推出替补麦片周边", delta: { money: 8, madness: 7, fans: -5 } }], followups: ["普通自助餐拯救了评分，除了煎蛋台还偷偷摆成 7。", "替补麦片卖给了收藏家，正常住客则留下了非常不正常的差评。"] },
  { year: [2039, 2050], era: "after", icon: "访", title: "回忆录每章都叫我", heat: "warm", source: "出版编辑会", text: "编辑建议章节名多样化，他坚持每章标题都要包含“我”。出版社说这书不该叫回忆录，应该叫回音室。", effects: ["疯魔 +8", "资产 +6"], decisions: [{ label: "接受编辑建议", delta: { sponsor: 5, madness: -4 } }, { label: "出版七个封面版本", delta: { money: 9, madness: 9, fame: 4 } }], followups: ["编辑终于拿回了部分人类语言控制权。", "七个封面版本让粉丝抢疯，也让书店员工理解了什么叫陈列灾难。"] },
);

const eventFactory = [
  {
    era: "academy",
    year: [2002, 2005],
    icons: ["鞋", "训", "照", "餐", "签", "镜"],
    sources: ["青训宿舍", "训练场边", "食堂小票", "注册办公室", "青年队群聊"],
    subjects: ["宿舍闹钟", "蛋白粉罐", "训练背心", "证件照", "签名卡", "跑圈记录", "发胶小包", "队友鞋柜", "青年队合影", "食堂鸡胸肉"],
    actions: ["变成传奇预告", "引发小范围沉默", "被贴上公告栏", "成为队友暗号", "被教练写进备注", "冲上校园论坛", "触发宿舍圆桌会", "变成训练惩罚", "制造第一波小瓜", "让助教开始头疼"],
    repair: ["低调收回", "请队友吃加餐", "向助教解释", "改成队内玩笑"],
    chaos: ["宣布这是伟大开端", "要求全队配合仪式", "把照片贴满走廊", "写成自传第一章"],
    repairDelta: { trust: 5, club: 3, pressure: -3, madness: -1 },
    chaosDelta: { ego: 6, madness: 5, trust: -5, fame: 2, pressure: 4 },
  },
  {
    era: "red",
    year: [2003, 2009],
    icons: ["眨", "摔", "抢", "墙", "哭", "靴"],
    sources: ["边线摄像机", "更衣室录音", "杯赛慢镜头", "训练基地录像", "球迷论坛"],
    subjects: ["踩单车教学", "边线毛巾", "任意球人墙", "替补席眼泪", "空门补射", "小将传球", "庆祝动作", "赛后眨眼", "球鞋广告", "队友单刀"],
    actions: ["演成连续剧", "被剪成二十个角度", "引发队友白眼", "变成酒吧辩论题", "让主教练按住太阳穴", "成为早期黑历史", "冲进报纸边栏", "点燃更衣室小火苗", "制造第一场公关考试", "被球迷做成表情包"],
    repair: ["赛后主动拥抱", "承认动作夸张", "请队友吃饭", "把锅推给年轻气盛"],
    chaos: ["继续强调天命", "发布受力分析", "要求镜头还原真相", "把它做成个人 logo"],
    repairDelta: { trust: 6, fans: 4, pressure: -4, madness: -2 },
    chaosDelta: { ego: 8, madness: 6, trust: -8, fans: -4, fame: 4, pressure: 7 },
  },
  {
    era: "royal",
    year: [2009, 2018],
    icons: ["税", "奖", "厨", "饼", "赞", "冠"],
    sources: ["颁奖后台", "商业拍摄棚", "财务会议室", "白衣训练基地", "豪门食堂"],
    subjects: ["肖像权文件", "金色王座", "奖杯合影", "鸡胸肉套餐", "空门倒钩", "广告牙膏", "队友奖项", "私人厨师", "训练腹肌照", "纪录片旁白"],
    actions: ["变成商业副本", "让老板群聊安静", "刺痛队友神经", "被赞助商包装", "制造法务迷宫", "冲上全球热搜", "让食堂失去尊严", "变成名场面切片", "被球迷反复考古", "触发豪门暗流"],
    repair: ["交给团队灭火", "发长文祝贺", "补拍正常版本", "暂停商业活动"],
    chaos: ["要求重剪主角线", "开发布会硬刚", "把争议做成联名", "追加个人纪录条款"],
    repairDelta: { sponsor: 6, trust: 5, pressure: -5, club: 3 },
    chaosDelta: { ego: 9, madness: 7, sponsor: -8, trust: -7, fame: 5, pressure: 8 },
  },
  {
    era: "wander",
    year: [2018, 2024],
    icons: ["麦", "机", "椅", "瓶", "门", "更"],
    sources: ["电视专访", "训练基地门口", "赛后通道", "替补席镜头", "匿名更衣室截图"],
    subjects: ["爆炸采访", "通道手机", "饮料瓶", "替补席凝视", "黑白背影照", "训练提前离开", "队内投票", "食堂吐槽", "袖标争议", "赛后沉默"],
    actions: ["把合同烧成灰", "让公关部通宵", "点燃更衣室投票", "被做成短视频模板", "制造赞助商胃痛", "让小将学会沉默", "变成离队倒计时", "冲上凌晨热搜", "引发老板紧急会议", "让记者笑出职业病"],
    repair: ["公开道歉补救", "第二天提前到场", "赔偿并邀请看球", "收回一半措辞"],
    chaos: ["推出导演剪辑版", "说对方越位在先", "发黑白背影照", "要求调查匿名者"],
    repairDelta: { club: 7, trust: 5, fans: 5, pressure: -6, madness: -3 },
    chaosDelta: { club: -12, trust: -10, sponsor: -8, madness: 11, fame: 7, pressure: 10 },
  },
  {
    era: "desert",
    year: [2023, 2032],
    icons: ["钱", "沙", "哨", "像", "怒", "子"],
    sources: ["巡演赛直播", "商业发布会", "训练营开放日", "沙漠广告棚", "豪华酒店大堂"],
    subjects: ["天价合同", "个人 VAR", "铜像揭幕", "骆驼广告", "小将传球", "尊重课程", "庆祝动作教学", "沙漠巡演", "空门补射", "合同亲吻镜头"],
    actions: ["被算法二次加工", "让联赛官方沉默", "变成赞助商噩梦", "被剪成晚年迷惑集", "点燃评论区计算器", "制造青训心理阴影", "让合同页数增加", "变成巡演主线任务", "被主持人圆场失败", "冲上跨国热搜"],
    repair: ["删掉离谱镜头", "送小将球鞋", "接受裁判解释", "自嘲化解"],
    chaos: ["要求慢放到满意", "开尊重课程", "给骆驼签肖像权", "追加王座条款"],
    repairDelta: { sponsor: 5, fans: 5, pressure: -5, madness: -3 },
    chaosDelta: { sponsor: -7, fans: -8, trust: -8, madness: 12, money: 5, pressure: 8 },
  },
  {
    era: "myth",
    year: [2031, 2040],
    icons: ["冠", "梦", "台", "退", "雕", "诏"],
    sources: ["晚年发布会", "私人训练馆", "新闻厅异常设备", "复出仪式", "自传编辑会"],
    subjects: ["梦中进球", "掌声按钮", "永久首发", "陛下口号", "复出倒计时", "王座合同", "精神射手榜", "自我加冕", "队规雕刻", "历史最佳证明书"],
    actions: ["让现实开始让路", "把发布会变成仪式", "击穿公关底线", "被媒体当成行为艺术", "让队友集体低头喝水", "变成晚年神话脚注", "触发赞助商撤退演练", "让律师开始研究哲学", "冲上离谱榜第一", "制造王座孤岛"],
    repair: ["改称只是玩笑", "取消仪式条款", "把按钮送人", "休息一个季度"],
    chaos: ["提交梦境报告", "升级欢呼音效板", "印成队规", "三个月后复出"],
    repairDelta: { pressure: -8, madness: -7, fans: 5, club: 4 },
    chaosDelta: { madness: 17, club: -14, trust: -14, sponsor: -8, fame: 8, pressure: 12 },
  },
  {
    era: "after",
    year: [2039, 2055],
    icons: ["店", "访", "播", "像", "书", "馆"],
    sources: ["酒店试营业", "播客录音棚", "回忆录编辑会", "元宇宙展馆", "真人秀后台"],
    subjects: ["早餐时间表", "付费骂人频道", "回忆录标题", "元宇宙纪念馆", "替补麦片", "七个封面", "真人秀王座", "自律香水", "旧闻复盘", "退休复出投票"],
    actions: ["把口碑做成过山车", "让粉丝又笑又累", "被书店员工记恨", "变成商业怪谈", "冲上怀旧热搜", "触发差评海啸", "让编辑失去语言", "被做成博物馆语音包", "制造最后一波公关灾难", "成为晚年循环梗"],
    repair: ["接受普通方案", "请年轻人连线", "开放免费参观", "听编辑建议"],
    chaos: ["推出七个版本", "按庆祝次数收费", "开付费骂人频道", "把差评做成海报"],
    repairDelta: { fans: 6, sponsor: 5, pressure: -4, madness: -4 },
    chaosDelta: { money: 8, madness: 9, fans: -8, sponsor: -5, fame: 5, pressure: 6 },
  },
];

function buildFactoryEvent(blueprint, serial, subject, action) {
  const icon = blueprint.icons[serial % blueprint.icons.length];
  const source = blueprint.sources[(serial + subject.length) % blueprint.sources.length];
  const heat = blueprint.era === "myth" || serial % 5 === 0 ? "hot" : serial % 3 === 0 ? "warm" : "cool";
  const repairLabel = blueprint.repair[serial % blueprint.repair.length];
  const chaosLabel = blueprint.chaos[(serial + action.length) % blueprint.chaos.length];
  const title = `${subject}${action}`;
  return {
    year: blueprint.year,
    era: blueprint.era,
    icon,
    title,
    heat,
    source,
    text: `${subject}在${source}突然${action}。旁观者先是沉默，随后开始确认摄像机有没有开。公关团队把这件事标成“季度重点风险”，队友则把它标成“又来了”。`,
    effects: [`${heat === "hot" ? "热搜" : "舆论"} +${heat === "hot" ? 30 : heat === "warm" ? 18 : 9}`, `疯魔 +${heat === "hot" ? 10 : 4}`, `关系扰动 +${serial % 9}`],
    decisions: [
      { label: repairLabel, delta: blueprint.repairDelta },
      { label: chaosLabel, delta: blueprint.chaosDelta },
    ],
    followups: [
      `${repairLabel}暂时压住了火势，但球迷仍在逐帧分析他的表情。更衣室把这件事记进季度黑板，旁边画了一个小小的叹号。`,
      `${chaosLabel}让事件进入第二阶段。媒体开始做时间线，赞助商开始做压力测试，队友开始做深呼吸。`,
    ],
  };
}

function expandEventDeckTo(targetCount) {
  const titles = new Set(eventDeck.map((event) => event.title));
  let serial = 1;
  while (eventDeck.length < targetCount) {
    for (const blueprint of eventFactory) {
      for (const subject of blueprint.subjects) {
        for (const action of blueprint.actions) {
          if (eventDeck.length >= targetCount) return;
          const title = `${subject}${action}`;
          if (titles.has(title)) continue;
          const event = buildFactoryEvent(blueprint, serial, subject, action);
          titles.add(event.title);
          eventDeck.push(event);
          serial += 1;
        }
      }
    }
  }
}

expandEventDeckTo(250);
window.__Q7_EVENT_COUNT__ = eventDeck.length;

const state = {
  year: 2002,
  month: 8,
  quarter: 3,
  fame: 24,
  money: 0.2,
  goals: 0,
  assists: 0,
  apps: 0,
  rating: 6.4,
  pressure: 15,
  madness: 8,
  trust: 70,
  club: 72,
  sponsor: 62,
  fans: 68,
  ego: 42,
  heat: 0,
  paused: false,
  compactTimeline: false,
  speed: 1,
  disasterMode: 1.75,
  seed: 20060205,
  events: [],
  trends: [],
  aftermath: [],
  effects: ["训练狂热 +10", "媒体关注 +0", "财务结构：简单"],
  seenEvents: [],
  unlocked: [],
  ending: null,
  lastTick: 0,
  fps: 60,
};

let random = mulberry32(state.seed);
let selectedEra = eras[0];

function mulberry32(seed) {
  let t = Number(seed) || 1;
  return () => {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), t | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function moneyLabel(value) {
  if (value >= 1000) return `¥${(value / 1000).toFixed(1)}B`;
  return `¥${value.toFixed(1)}M`;
}

function getEra() {
  if (state.year < 2004) return eras[0];
  if (state.year < 2010) return eras[1];
  if (state.year < 2019) return eras[2];
  if (state.year < 2023) return eras[3];
  if (state.year < 2031) return eras[4];
  if (state.year < 2039) return eras[5];
  return eras[6];
}

function availableEvents() {
  const era = getEra().id;
  return eventDeck.filter((event) => {
    const inYear = state.year >= event.year[0] && state.year <= event.year[1];
    return inYear && (event.era === era || (era === "after" && event.era === "myth"));
  });
}

function change(delta = {}) {
  state.pressure = clamp(state.pressure + (delta.pressure || 0), 0, 100);
  state.madness = clamp(state.madness + (delta.madness || 0), 0, 100);
  state.fame = clamp(state.fame + (delta.fame || 0), 0, 100);
  state.money = Math.max(0, state.money + (delta.money || 0));
  state.trust = clamp(state.trust + (delta.trust || 0), 0, 100);
  state.club = clamp(state.club + (delta.club || 0), 0, 100);
  state.sponsor = clamp(state.sponsor + (delta.sponsor || 0), 0, 100);
  state.fans = clamp(state.fans + (delta.fans || 0), 0, 100);
  state.ego = clamp(state.ego + (delta.ego || 0), 0, 100);
}

function addTrend(title, heat = 10) {
  const tags = ["热", "爆", "离谱", "神图", "复盘", "长文"];
  state.heat += heat;
  state.trends.unshift({
    title: `#${title}#`,
    heat: Math.round(heat + state.fame * 0.4 + state.madness * 0.5),
    tag: tags[Math.floor(random() * tags.length)],
  });
  state.trends = state.trends.slice(0, 8);
}

function spawnEvent(forceHot = false) {
  const currentPool = availableEvents();
  const pool = forceHot ? eventDeck : currentPool.length ? currentPool : eventDeck.filter((event) => event.era === getEra().id);
  if (!pool.length) return;
  const recentTitles = state.seenEvents.slice(-8);
  const inactivePool = pool.filter((event) => !state.events.some((active) => active.title === event.title));
  const freshPool = inactivePool.filter((event) => !recentTitles.includes(event.title));
  const sourcePool = freshPool.length ? freshPool : inactivePool.length ? inactivePool : pool;
  const base = sourcePool[Math.floor(random() * sourcePool.length)];
  const event = structuredClone(base);
  event.id = crypto.randomUUID();
  if (forceHot) event.heat = "hot";
  state.events.unshift(event);
  state.events = state.events.slice(0, 4);
  state.seenEvents.push(event.title);
  state.pressure = clamp(state.pressure + (event.heat === "hot" ? 10 : event.heat === "warm" ? 6 : 3), 0, 100);
  state.madness = clamp(state.madness + (selectedEra.id === "myth" ? 4 : 1), 0, 100);
  state.effects = event.effects.slice(0, 4);
  addTrend(event.title, event.heat === "hot" ? 32 : event.heat === "warm" ? 18 : 8);
  unlockAchievements();
}

function currentQuarter() {
  return Math.floor((state.month - 1) / 3) + 1;
}

function advanceQuarterClock() {
  state.month += 3;
  if (state.month > 12) {
    state.month -= 12;
    state.year += 1;
  }
  state.quarter = currentQuarter();
}

function progressQuarter() {
  const drama = state.disasterMode;
  const current = getEra();
  advanceQuarterClock();
  state.apps += Math.round(3 + random() * 8);
  const ageDrag = state.year > 2030 ? Math.max(0.25, 1 - (state.year - 2030) * 0.055) : 1;
  state.goals += Math.round((current.id === "academy" ? 1 + random() * 3 : 4 + random() * 9) * ageDrag);
  state.assists += Math.round(random() * 4 * ageDrag);
  state.rating = clamp(state.rating + 0.02 + random() * 0.07 - (state.year > 2034 ? 0.035 : 0), 5.3, 8.9);
  state.fame = clamp(state.fame + 0.8 + random() * 2.4, 0, 100);
  state.money += current.id === "desert" ? 8 + random() * 9 : current.id === "myth" ? 3 + random() * 5 : 0.3 + state.fame * 0.018;
  state.pressure = clamp(state.pressure + (random() * 9 - 2.5) * drama + state.fame * 0.018 + state.madness * 0.022, 0, 100);
  state.ego = clamp(state.ego + random() * 2.2 + (state.year > 2030 ? 1 : 0), 0, 100);
  state.madness = clamp(state.madness + (state.year > 2028 ? 1.7 : 0.65) + Math.max(0, state.ego - 70) * 0.025, 0, 100);
  state.club = clamp(state.club - (state.madness > 65 ? 1.5 : 0.4), 0, 100);
  state.sponsor = clamp(state.sponsor - (state.pressure > 75 ? 1.3 : 0) + (state.fame > 80 ? 0.4 : 0), 0, 100);
  selectedEra = getEra();
  const guaranteedEvents = selectedEra.id === "myth" || selectedEra.id === "after" ? 3 : selectedEra.id === "desert" ? 2 : 2;
  for (let i = 0; i < guaranteedEvents; i += 1) spawnEvent();
  if (random() < 0.78 || [2006, 2016, 2022, 2024, 2032, 2035].includes(state.year)) spawnEvent();
  if (random() < Math.max(0.16, (drama - 1) * 0.38)) spawnEvent();
  if (state.pressure > 86 || state.madness > 86) {
    state.effects = ["状态波动 +25", "赞助商惊恐 +18", "更衣室低温预警", "公关排班爆炸"];
    addTrend("七号又开始了", 20);
  }
  unlockAchievements();
  render();
}

function relationLabel(value) {
  if (value >= 80) return "蜜月";
  if (value >= 60) return "稳定";
  if (value >= 40) return "裂缝";
  if (value >= 20) return "冰点";
  return "爆炸";
}

function getEnding() {
  if (state.year < 2034 && state.pressure < 95 && state.madness < 95) {
    return { title: "结局尚未锁定", tone: "neutral", text: "故事还在推进。继续模拟，晚年会越来越不讲道理。" };
  }
  if (state.madness >= 92 && state.club <= 25) return { title: "王座孤岛结局", tone: "bad", text: "他赢下了无数镜头，也把更衣室变成回音室。最后一场复出发布会没人敢问问题，因为问题都被写进了队规。" };
  if (state.fans >= 80 && state.trust >= 55 && state.pressure < 70) return { title: "离谱但可爱结局", tone: "good", text: "他依然爱表演，偶尔离谱，但懂得道歉和补救。球迷把那些荒唐瞬间做成梗，也把进球集锦排在前面。" };
  if (state.money >= 600 && state.sponsor >= 55) return { title: "钞能力永动机结局", tone: "gold", text: "竞技争议已经不重要，他把每一次争议都做成联名产品。纪录片拍到第七季，标题叫《我从未真正离开》。" };
  if (state.pressure >= 90) return { title: "公关部熔毁结局", tone: "bad", text: "热搜没有停，律师没有睡，赞助商没有笑。最后公关总监辞职时只留下七个字：别再开直播了。" };
  return { title: "褪色传奇结局", tone: "neutral", text: "他还是传奇，但传奇边缘贴满了小票、律师函、碎屏膜和没传出去的空门机会。" };
}

function buildFollowup(event, decision, index) {
  const media = [
    "媒体把这次选择拆成三帧慢放，第一帧讲态度，第二帧讲微表情，第三帧直接上升到时代症候。",
    "短视频平台迅速出现二创，标题比事件本身更像事件。公关团队一边删邮件一边假装冷静。",
    "球迷论坛开了十七个帖子，最后吵到没人记得原事件是什么，只记得他又赢了热度。",
  ];
  const room = [
    "更衣室没有当场爆炸，但沉默很有重量。队友路过他的柜子时，脚步都比平时更轻。",
    "助教把这件事写进训练日志，措辞非常中性，中性到像一份事故报告。",
    "赞助商发来一封主题为“快速同步”的邮件，附件名叫 risk_final_final_v7。",
  ];
  const pool = index === 0 ? room : media;
  return `${pool[Math.floor(random() * pool.length)]} 后续影响：${decision.label} 让“${event.title}”没有结束，只是换了一个战场继续发酵。`;
}

function unlockAchievements() {
  for (const item of achievements) {
    if (!state.unlocked.includes(item.id) && item.check(state)) {
      state.unlocked.push(item.id);
      addTrend(`解锁成就：${item.title}`, 12);
    }
  }
}

function savePayload() {
  const clean = { ...state };
  delete clean.lastTick;
  delete clean.fps;
  return { version: 2, savedAt: new Date().toISOString(), state: clean };
}

function loadPayload(payload) {
  if (!payload?.state) throw new Error("存档格式不正确");
  Object.assign(state, payload.state);
  state.events ||= [];
  state.trends ||= [];
  state.aftermath ||= [];
  state.effects ||= [];
  state.seenEvents ||= [];
  state.unlocked ||= [];
  state.quarter = currentQuarter();
  random = mulberry32(state.seed);
  render();
}

function renderTimeline() {
  $("timeline").classList.toggle("compact", state.compactTimeline);
  $("timeline").innerHTML = eras
    .map((era) => `
      <li class="${era.id === selectedEra.id ? "active" : ""}">
        <h3>${era.title}</h3>
        <p>${era.years} ｜ ${era.age}</p>
        <p>${era.summary}</p>
        <strong>目标：${era.goal}</strong>
      </li>
    `)
    .join("");
}

function renderEvents() {
  $("eventCount").textContent = state.events.length;
  $("eventStack").innerHTML = state.events.length
    ? state.events.map((event) => `
      <article class="event-card ${event.heat}">
        <div class="event-title"><span>${event.icon}</span><h3>${event.title}</h3></div>
        <p>${event.text}</p>
        <div class="event-meta"><b>${event.heat === "hot" ? "热搜爆炸" : event.heat === "warm" ? "热度上升" : "小范围传播"}</b><span>${event.source}</span></div>
        <div class="decision-row">
          ${event.decisions.map((decision, index) => `<button data-event="${event.id}" data-decision="${index}">${decision.label}</button>`).join("")}
        </div>
      </article>
    `).join("")
    : `<article class="event-card"><div class="event-title"><span>训</span><h3>风平浪静</h3></div><p>今天没有大瓜，只有训练、比赛和偶尔照镜子。推进一年看看命运会不会突然加戏。</p></article>`;
}

function renderTrends() {
  $("trendHeat").textContent = `热度 ${Math.round(state.heat)}`;
  $("trends").innerHTML = state.trends.length
    ? state.trends.map((trend, index) => `<li><b>${index + 1}</b><span>${trend.title}</span><em>${trend.tag} ${trend.heat}</em></li>`).join("")
    : `<li><b>1</b><span>#青训小孩还没塌房#</span><em>冷 7</em></li>`;
}

function renderAftermath() {
  $("aftermathCount").textContent = state.aftermath.length;
  $("aftermathLog").innerHTML = state.aftermath.length
    ? state.aftermath.map((item) => `
      <article>
        <strong>${item.title}</strong>
        <p>${item.text}</p>
        <span>${item.time}</span>
      </article>
    `).join("")
    : `<article><strong>暂无后续</strong><p>选择事件决策后，这里会记录更衣室、媒体、赞助商和球迷的反应。</p><span>等待第一口瓜落地</span></article>`;
}

function renderRelations() {
  const items = [
    ["俱乐部", state.club],
    ["队友", state.trust],
    ["赞助商", state.sponsor],
    ["球迷", state.fans],
  ];
  $("relations").innerHTML = items.map(([name, value]) => `
    <div class="relation">
      <div><strong>${name}</strong><span>${relationLabel(value)}</span></div>
      <meter min="0" max="100" value="${value}"></meter>
      <b>${Math.round(value)}</b>
    </div>
  `).join("");
}

function renderAchievements() {
  $("achievementCount").textContent = `${state.unlocked.length}/${achievements.length}`;
  $("achievements").innerHTML = achievements.map((item) => {
    const unlocked = state.unlocked.includes(item.id);
    return `<article class="${unlocked ? "unlocked" : ""}"><strong>${item.title}</strong><span>${unlocked ? "已解锁" : item.desc}</span></article>`;
  }).join("");
}

function renderEnding() {
  const ending = state.ending || getEnding();
  $("endingBox").className = `ending-box ${ending.tone}`;
  $("endingBox").innerHTML = `<strong>${ending.title}</strong><p>${ending.text}</p>`;
}

function render() {
  selectedEra = getEra();
  $("eraLabel").textContent = selectedEra.title;
  $("fameStat").textContent = Math.round(state.fame);
  $("moneyStat").textContent = moneyLabel(state.money);
  $("goalsStat").textContent = state.goals;
  $("pressureStat").textContent = `${Math.round(state.pressure)}%`;
  $("madnessStat").textContent = `${Math.round(state.madness)}%`;
  $("pressureBig").textContent = `${Math.round(state.pressure)}%`;
  $("seasonLabel").textContent = `${state.year} Q${currentQuarter()}`;
  $("appsStat").textContent = state.apps;
  $("assistsStat").textContent = state.assists;
  $("ratingStat").textContent = state.rating.toFixed(1);
  $("healthStat").textContent = state.pressure > 82 || state.madness > 82 ? "高危" : state.pressure > 62 ? "紧绷" : "健康";
  $("mediaChip").textContent = `媒体关注 +${Math.round(state.fame * 0.35 + state.heat * 0.05)}%`;
  $("egoChip").textContent = `个人野心 +${Math.round(state.ego * 0.45 + state.madness * 0.35)}%`;
  $("clubChip").textContent = `俱乐部目标：${selectedEra.goal}`;
  $("riskLabel").textContent = state.madness > 84 ? "疯魔外溢" : state.pressure > 80 ? "极高风险" : state.pressure > 58 ? "中高风险" : "低风险";
  $("riskLabel").style.color = state.pressure > 80 || state.madness > 84 ? "var(--red)" : state.pressure > 58 ? "var(--gold)" : "var(--green)";
  $("pressureBar").style.width = `${state.pressure}%`;
  $("pressureNeedle").style.left = `${state.pressure}%`;
  $("activeEffects").innerHTML = state.effects.map((effect) => `<li>${effect}</li>`).join("");
  $("quoteLine").textContent = `“${selectedEra.quote}”`;
  $("dateLine").textContent = `当前时间：${state.year}年${String(state.month).padStart(2, "0")}月 Q${currentQuarter()} ｜ 手动季度模拟`;
  $("pauseBtn").textContent = state.paused ? "继续" : "暂停";
  renderTimeline();
  renderEvents();
  renderTrends();
  renderAftermath();
  renderRelations();
  renderAchievements();
  renderEnding();
}

function reset() {
  const seed = state.seed;
  Object.assign(state, {
    year: 2002, month: 8, quarter: 3, fame: 24, money: 0.2, goals: 0, assists: 0, apps: 0, rating: 6.4,
    pressure: 15, madness: 8, trust: 70, club: 72, sponsor: 62, fans: 68, ego: 42, heat: 0,
    paused: false, compactTimeline: false, speed: 1, disasterMode: 1.75, seed, events: [], trends: [], aftermath: [], seenEvents: [], unlocked: [],
    effects: ["训练狂热 +10", "媒体关注 +0", "财务结构：简单"], ending: null,
  });
  random = mulberry32(state.seed);
  spawnEvent();
  render();
}

function bindControls() {
  $("pauseBtn").addEventListener("click", () => { state.paused = !state.paused; render(); });
  $("resetBtn").addEventListener("click", reset);
  $("nextYear").addEventListener("click", progressQuarter);
  $("timelineMode").addEventListener("click", () => { state.compactTimeline = !state.compactTimeline; render(); });
  $("rollSeed").addEventListener("click", () => {
    state.seed = Math.floor(10000000 + Math.random() * 89999999);
    $("seedInput").value = state.seed;
    random = mulberry32(state.seed);
  });
  $("seedInput").addEventListener("change", (event) => {
    state.seed = event.target.value;
    random = mulberry32(state.seed);
  });
  $("speedControls").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-speed]");
    if (!button) return;
    state.speed = Number(button.dataset.speed);
    document.querySelectorAll("#speedControls button").forEach((item) => item.classList.toggle("active", item === button));
  });
  document.querySelector(".cheats").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-cheat]");
    if (!button) return;
    if (button.dataset.cheat === "fame") change({ fame: 10, pressure: 3 });
    if (button.dataset.cheat === "calm") change({ pressure: -15, madness: -6, fans: 3 });
    if (button.dataset.cheat === "cash") change({ money: 1 });
    if (button.dataset.cheat === "bomb") spawnEvent(true);
    unlockAchievements();
    render();
  });
  $("eventStack").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-event]");
    if (!button) return;
    const item = state.events.find((entry) => entry.id === button.dataset.event);
    const decision = item?.decisions[Number(button.dataset.decision)];
    if (!decision) return;
    change(decision.delta);
    state.events = state.events.filter((entry) => entry.id !== item.id);
    state.effects = [`决策：${decision.label}`, `队友 ${Math.round(state.trust)}`, `俱乐部 ${Math.round(state.club)}`, `疯魔 ${Math.round(state.madness)}%`];
    const followup = item.followups?.[Number(button.dataset.decision)] || buildFollowup(item, decision, Number(button.dataset.decision));
    state.aftermath.unshift({
      title: `${item.title}：${decision.label}`,
      text: followup,
      time: `${state.year}年Q${currentQuarter()}`,
    });
    state.aftermath = state.aftermath.slice(0, 8);
    addTrend(`${decision.label} 后续`, 9);
    unlockAchievements();
    render();
  });
  $("endingBtn").addEventListener("click", () => { state.ending = getEnding(); renderEnding(); });
  $("saveLocal").addEventListener("click", () => {
    localStorage.setItem("q7-sim-save", JSON.stringify(savePayload()));
    addTrend("经纪团队塞进本地存档", 4);
    render();
  });
  $("loadLocal").addEventListener("click", () => {
    const raw = localStorage.getItem("q7-sim-save");
    if (!raw) return addTrend("本地没有存档", 2), render();
    loadPayload(JSON.parse(raw));
  });
  $("exportSave").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(savePayload(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `q7-save-${state.year}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
  $("importSave").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    loadPayload(JSON.parse(await file.text()));
    event.target.value = "";
  });
}

const canvas = $("pitch");
const ctx = canvas.getContext("2d");

function drawPitch(time) {
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  const madnessTint = state.madness / 100;
  const grd = ctx.createLinearGradient(0, 0, 0, height);
  grd.addColorStop(0, `rgb(${36 + madnessTint * 55}, ${74 - madnessTint * 20}, ${37 - madnessTint * 20})`);
  grd.addColorStop(1, "#0e2314");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 12; i += 1) {
    ctx.fillStyle = i % 2 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.055)";
    ctx.fillRect((width / 12) * i, 0, width / 12, height);
  }

  ctx.strokeStyle = "rgba(240,234,217,0.34)";
  ctx.lineWidth = 3;
  ctx.strokeRect(44, 36, width - 88, height - 72);
  ctx.beginPath();
  ctx.moveTo(width / 2, 36);
  ctx.lineTo(width / 2, height - 36);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(width / 2, height / 2, 78, 0, Math.PI * 2);
  ctx.stroke();

  const crowd = Number($("fans").value);
  const journalists = Number($("journalists").value);
  for (let i = 0; i < Math.min(crowd / 48, 190); i += 1) {
    ctx.fillStyle = i % 4 === 0 ? "rgba(242,201,76,0.7)" : "rgba(240,234,217,0.25)";
    ctx.fillRect((i * 37) % width, 8 + ((i * 13) % 20), 4, 4);
  }
  for (let i = 0; i < journalists / 9; i += 1) {
    const x = 90 + ((i * 87 + time * 0.025) % (width - 180));
    ctx.fillStyle = "rgba(124,200,255,0.75)";
    ctx.fillRect(x, height - 30 - (i % 2) * 18, 8, 6);
  }

  const pulse = Math.sin(time * 0.004) * (7 + state.madness * 0.08);
  const jitter = state.madness > 75 ? Math.sin(time * 0.05) * 8 : 0;
  const x = width / 2 + Math.sin(time * 0.0012 * state.speed) * 130 + jitter;
  const y = height / 2 + Math.cos(time * 0.0016 * state.speed) * 34;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 56, 54, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = state.madness > 80 ? "#5b1212" : "#d31f1f";
  ctx.fillRect(-24, -36, 48, 62);
  ctx.fillStyle = "#f0ead9";
  ctx.font = "700 32px system-ui";
  ctx.textAlign = "center";
  ctx.fillText("7", 0, 7);
  ctx.fillStyle = "#111";
  ctx.beginPath();
  ctx.arc(0, -52, 22 + pulse * 0.04, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = state.madness > 75 ? "rgba(255,75,62,0.95)" : "rgba(109,224,79,0.55)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 70 + state.pressure * 0.24 + state.madness * 0.28 + pulse, 0, Math.PI * 2);
  ctx.stroke();
  if (state.madness > 88) {
    ctx.strokeStyle = "rgba(242,201,76,0.8)";
    ctx.strokeRect(-52, -86, 104, 132);
  }
  ctx.restore();

  ctx.fillStyle = "rgba(240,234,217,0.9)";
  ctx.font = "700 20px system-ui";
  ctx.fillText(`${selectedEra.title} / ${state.year}`, 32, height - 42);
}

function loop(time) {
  if (state.lastTick) state.fps = Math.round(1000 / Math.max(1, time - state.lastTick));
  state.lastTick = time;
  drawPitch(time);
  $("fps").textContent = `FPS ${state.fps}`;
  requestAnimationFrame(loop);
}

bindControls();
unlockAchievements();
spawnEvent();
render();
requestAnimationFrame(loop);
