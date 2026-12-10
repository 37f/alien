(() => {
    "use strict";

    // =========================================================================
    // Four Touhou-Inspired Difficulty Tiers
    // =========================================================================
    const DIFFICULTIES = [
        {
            key: "easy",
            label: "简单",
            en: "EASY",
            color: "#4ade80",
            lives: 4,
            bombs: 3,
            density: 0.68,
            bulletSpeed: 0.78,
            bossHp: 0.78,
            enemySpeed: 0.85,
            spawnScale: 1.15,
            scoreMult: 0.8,
            desc: "4 护盾 · 3 灵击 · 节奏适中、弹道清晰，适合上手与赏弹"
        },
        {
            key: "normal",
            label: "普通",
            en: "NORMAL",
            color: "#38e8ff",
            lives: 3,
            bombs: 3,
            density: 1.0,
            bulletSpeed: 0.96,
            bossHp: 1.0,
            enemySpeed: 0.98,
            spawnScale: 1.0,
            scoreMult: 1.0,
            desc: "3 护盾 · 3 灵击 · 标准东方正作均衡难度，引导微操均可稳定通关"
        },
        {
            key: "hard",
            label: "困难",
            en: "HARD",
            color: "#ff9d3f",
            lives: 3,
            bombs: 2,
            density: 1.28,
            bulletSpeed: 1.10,
            bossHp: 1.22,
            enemySpeed: 1.08,
            spawnScale: 0.90,
            scoreMult: 1.4,
            desc: "3 护盾 · 2 灵击 · 复合弹幕与预警激光，考验精准低速穿弹"
        },
        {
            key: "lunatic",
            label: "地狱",
            en: "LUNATIC",
            color: "#ff4d6d",
            lives: 2,
            bombs: 2,
            density: 1.54,
            bulletSpeed: 1.22,
            bossHp: 1.42,
            enemySpeed: 1.16,
            spawnScale: 0.82,
            scoreMult: 2.0,
            desc: "2 护盾 · 2 灵击 · 高密正作级狂气弹幕，留有清晰生路 · 2.0× 得分"
        }
    ];
    const DIFFICULTY_MAP = Object.fromEntries(DIFFICULTIES.map((d) => [d.key, d]));

    // =========================================================================
    // Playable Fighters (Classic Rocket + 13 Iconic Hisoutensoku Characters!)
    // =========================================================================
    const FIGHTERS = [
        {
            key: "rocket",
            name: "火星战机 R-10",
            short: "R-10",
            title: "原版星际截击机",
            sprite: "assets/player.png",
            cutin: null,
            color: "#38e8ff",
            bulletStyle: "normal",
            bombName: "星穹魔炮「极限火花」",
            bombColor: "#38e8ff"
        },
        {
            key: "reimu",
            name: "博丽灵梦",
            short: "灵梦",
            title: "乐园的巫女",
            sprite: "assets/soku/sprites/reimu.png",
            cutin: "assets/soku/cutin/reimu.png",
            color: "#ff4d6d",
            bulletStyle: "crimson",
            bombName: "灵符「梦想封印」",
            bombColor: "#ff4d6d"
        },
        {
            key: "marisa",
            name: "雾雨魔理沙",
            short: "魔理沙",
            title: "普通的魔法使",
            sprite: "assets/soku/sprites/marisa.png",
            cutin: "assets/soku/cutin/marisa.png",
            color: "#ffd466",
            bulletStyle: "overdrive",
            bombName: "恋符「Master Spark」",
            bombColor: "#ffd466"
        },
        {
            key: "sakuya",
            name: "十六夜咲夜",
            short: "咲夜",
            title: "红魔馆女仆长",
            sprite: "assets/soku/sprites/sakuya.png",
            cutin: "assets/soku/cutin/sakuya.png",
            color: "#7dd3fc",
            bulletStyle: "normal",
            bombName: "幻世「The World · 银刃」",
            bombColor: "#7dd3fc"
        },
        {
            key: "sanae",
            name: "东风谷早苗",
            short: "早苗",
            title: "风祝的现人神",
            sprite: "assets/soku/sprites/sanae.png",
            cutin: "assets/soku/cutin/sanae.png",
            color: "#4ade80",
            bulletStyle: "emerald",
            bombName: "秘术「忘却之祭仪」",
            bombColor: "#4ade80"
        },
        {
            key: "utsuho",
            name: "灵乌路空",
            short: "阿空",
            title: "地底核融合鸟",
            sprite: "assets/soku/sprites/utsuho.png",
            cutin: "assets/soku/cutin/utsuho.png",
            color: "#ff9233",
            bulletStyle: "overdrive",
            bombName: "核热「核反应失控」",
            bombColor: "#ff6a33"
        },
        {
            key: "remilia",
            name: "蕾米莉亚",
            short: "蕾米",
            title: "永远鲜红的幼月",
            sprite: "assets/soku/sprites/remilia.png",
            cutin: "assets/soku/cutin/remilia.png",
            color: "#f43f5e",
            bulletStyle: "crimson",
            bombName: "红符「不夜城红色」",
            bombColor: "#f43f5e"
        },
        {
            key: "youmu",
            name: "魂魄妖梦",
            short: "妖梦",
            title: "半人半灵庭师",
            sprite: "assets/soku/sprites/youmu.png",
            cutin: "assets/soku/cutin/youmu.png",
            color: "#34d399",
            bulletStyle: "emerald",
            bombName: "人鬼「未来永劫斩」",
            bombColor: "#34d399"
        },
        {
            key: "yuyuko",
            name: "西行寺幽幽子",
            short: "幽幽子",
            title: "白玉楼亡灵公主",
            sprite: "assets/soku/sprites/yuyuko.png",
            cutin: "assets/soku/cutin/yuyuko.png",
            color: "#f472b6",
            bulletStyle: "magenta",
            bombName: "死蝶「华胥的永眠」",
            bombColor: "#f472b6"
        },
        {
            key: "yukari",
            name: "八云紫",
            short: "八云紫",
            title: "境界的妖怪",
            sprite: "assets/soku/sprites/yukari.png",
            cutin: "assets/soku/cutin/yukari.png",
            color: "#c084fc",
            bulletStyle: "violet",
            bombName: "境符「四重结界」",
            bombColor: "#c084fc"
        },
        {
            key: "chirno",
            name: "琪露诺",
            short: "琪露诺",
            title: "湖上的冰精",
            sprite: "assets/soku/sprites/chirno.png",
            cutin: "assets/soku/cutin/chirno.png",
            color: "#38e8ff",
            bulletStyle: "normal",
            bombName: "冻符「完美冻结」",
            bombColor: "#38e8ff"
        },
        {
            key: "udonge",
            name: "铃仙·优昙华院",
            short: "铃仙",
            title: "狂气的月兔",
            sprite: "assets/soku/sprites/udonge.png",
            cutin: "assets/soku/cutin/udonge.png",
            color: "#a78bfa",
            bulletStyle: "violet",
            bombName: "狂符「幻胧月睨」",
            bombColor: "#a78bfa"
        },
        {
            key: "tenshi",
            name: "比那名居天子",
            short: "天子",
            title: "非想非非想天之女",
            sprite: "assets/soku/sprites/tenshi.png",
            cutin: "assets/soku/cutin/tenshi.png",
            color: "#ff9d3f",
            bulletStyle: "overdrive",
            bombName: "「全人类的绯想天」",
            bombColor: "#ff9d3f"
        },
        {
            key: "suwako",
            name: "泄矢诹访子",
            short: "诹访子",
            title: "土著神的顶点",
            sprite: "assets/soku/sprites/suwako.png",
            cutin: "assets/soku/cutin/suwako.png",
            color: "#a3e635",
            bulletStyle: "emerald",
            bombName: "土著神「泄矢的铁环」",
            bombColor: "#a3e635"
        }
    ];
    const FIGHTER_MAP = Object.fromEntries(FIGHTERS.map((f) => [f.key, f]));

    // =========================================================================
    // 21 Real Official 非想天则 / 绯想天 Boss BGM Tracks + Procedural Synth Fallbacks
    // =========================================================================
    const BOSS_THEMES = [
        { key: "soku_remilia", label: "亡き王女の為のセプテット", subtitle: "蕾米莉亚 · 非想天则原版", source: "assets/soku/bgm/remilia.ogg", kind: "ogg", accent: "#ff4d6d" },
        { key: "soku_yuyuko", label: "幽雅に咲かせ、墨染の桜", subtitle: "幽幽子 · Border of Life", source: "assets/soku/bgm/yuyuko.ogg", kind: "ogg", accent: "#f472b6" },
        { key: "soku_youmu", label: "広有射怪鳥事 ～ Till When?", subtitle: "魂魄妖梦 · 绯想天原版", source: "assets/soku/bgm/youmu.ogg", kind: "ogg", accent: "#34d399" },
        { key: "soku_marisa", label: "恋色マジック", subtitle: "魔理沙 · 非想天则原版", source: "assets/soku/bgm/marisa.ogg", kind: "ogg", accent: "#ffd466" },
        { key: "soku_sakuya", label: "フラワリングナイト", subtitle: "咲夜 · Flowering Night", source: "assets/soku/bgm/sakuya.ogg", kind: "ogg", accent: "#38e8ff" },
        { key: "soku_patchouli", label: "ラクトガール ～ 少女密室", subtitle: "帕秋莉 · 绯想天原版", source: "assets/soku/bgm/patchouli.ogg", kind: "ogg", accent: "#c084fc" },
        { key: "soku_alice", label: "ブクレシュティの人形師", subtitle: "爱丽丝 · 绯想天原版", source: "assets/soku/bgm/alice.ogg", kind: "ogg", accent: "#ffd466" },
        { key: "soku_meirin", label: "上海紅茶館 ～ Chinese Tea", subtitle: "红美铃 · 非想天则原版", source: "assets/soku/bgm/meirin.ogg", kind: "ogg", accent: "#ff4d6d" },
        { key: "soku_tenshi", label: "有頂天変 ～ Wonderful Heaven", subtitle: "比那名居天子 · 绯想天原版", source: "assets/soku/bgm/tenshi.ogg", kind: "ogg", accent: "#ff9d3f" },
        { key: "soku_suika", label: "砕月", subtitle: "伊吹萃香 · 绯想天原版", source: "assets/soku/bgm/suika.ogg", kind: "ogg", accent: "#fb923c" },
        { key: "soku_aya", label: "風神少女", subtitle: "射命丸文 · 绯想天原版", source: "assets/soku/bgm/aya.ogg", kind: "ogg", accent: "#38e8ff" },
        { key: "soku_utsuho", label: "霊知の太陽信仰 ～ Nuclear Fusion", subtitle: "灵乌路空 · 非想天则原版", source: "assets/soku/bgm/utsuho.ogg", kind: "ogg", accent: "#fb7185" },
        { key: "soku_sanae", label: "信仰は儚き人間の為に", subtitle: "东风谷早苗 · 非想天则原版", source: "assets/soku/bgm/sanae.ogg", kind: "ogg", accent: "#4ade80" },
        { key: "soku_suwako", label: "明日ハレの日、ケの昨日", subtitle: "泄矢诹访子 · 非想天则原版", source: "assets/soku/bgm/suwako.ogg", kind: "ogg", accent: "#a3e635" },
        { key: "soku_reisen", label: "狂気の瞳 ～ Invisible Full Moon", subtitle: "铃仙 · 非想天则原版", source: "assets/soku/bgm/reisen.ogg", kind: "ogg", accent: "#b88cff" },
        { key: "soku_yukari", label: "夜が降りてくる", subtitle: "八云紫 · Evening Star", source: "assets/soku/bgm/yukari.ogg", kind: "ogg", accent: "#c084fc" },
        { key: "soku_namazu", label: "空に浮かぶ物体Ｘ", subtitle: "太古大鲶鱼 · 隐藏Boss曲", source: "assets/soku/bgm/namazu.ogg", kind: "ogg", accent: "#f59e0b" },
        { key: "soku_hisoutensoku", label: "ぼくらの非想天則", subtitle: "非想天则 · 巨像主题曲", source: "assets/soku/bgm/hisoutensoku.ogg", kind: "ogg", accent: "#ffd466" },
        { key: "soku_unknownx", label: "アンノウンＸ ～ Unfound Adventure", subtitle: "非想天则 · 最终Boss曲", source: "assets/soku/bgm/unknownx.ogg", kind: "ogg", accent: "#ffd466" },
        { key: "soku_reimu", label: "二色蓮花蝶 ～ Ancients", subtitle: "博丽灵梦 · 非想天则原版", source: "assets/soku/bgm/reimu.ogg", kind: "ogg", accent: "#ff4d6d" },
        { key: "soku_cirno", label: "おてんば恋娘", subtitle: "琪露诺 · 非想天则原版", source: "assets/soku/bgm/cirno.ogg", kind: "ogg", accent: "#38e8ff" },
        // Built-in Web Audio Synth Bonus Themes
        { key: "scarlet", label: "合成·绯红华尔兹", subtitle: "Web Audio ZUN-pet Synth", kind: "synth", accent: "#ff4d6d" },
        { key: "lunatic", label: "合成·终焉幻想曲", subtitle: "Web Audio ZUN-pet Synth", kind: "synth", accent: "#38e8ff" }
    ];
    const BOSS_THEME_MAP = Object.fromEntries(BOSS_THEMES.map((t) => [t.key, t]));

    // =========================================================================
    // 21 Official Hisoutensoku Character & Hidden Boss Profiles
    // =========================================================================
    const SOKU_CHARS = {
        reimu:     { name: "博丽灵梦", title: "乐园的巫女", theme: "soku_reimu", signaturePattern: "curvingLotus" },
        marisa:    { name: "雾雨魔理沙", title: "普通的魔法使", theme: "soku_marisa", signaturePattern: "telegraphLaser" },
        sakuya:    { name: "十六夜咲夜", title: "红魔馆女仆长", theme: "soku_sakuya", signaturePattern: "knifeFreeze" },
        alice:     { name: "爱丽丝", title: "七色人偶使", theme: "soku_alice", signaturePattern: "aimedSnipe" },
        patchouli: { name: "帕秋莉", title: "不动的大图书馆", theme: "soku_patchouli", signaturePattern: "fixedLane" },
        youmu:     { name: "魂魄妖梦", title: "半人半灵庭师", theme: "soku_youmu", signaturePattern: "swordCross" },
        remilia:   { name: "蕾米莉亚", title: "永远鲜红的幼月", theme: "soku_remilia", signaturePattern: "ringExpand" },
        yuyuko:    { name: "西行寺幽幽子", title: "白玉楼亡灵公主", theme: "soku_yuyuko", signaturePattern: "butterflyWave" },
        yukari:    { name: "八云紫", title: "境界的妖怪", theme: "soku_yukari", signaturePattern: "telegraphLaser" },
        suika:     { name: "伊吹萃香", title: "小小百鬼夜行", theme: "soku_suika", signaturePattern: "denseRandom" },
        udonge:    { name: "铃仙·优昙华院", title: "狂气的月兔", theme: "soku_reisen", signaturePattern: "denseRandom" },
        aya:       { name: "射命丸文", title: "传统幻想记者", theme: "soku_aya", signaturePattern: "aimedSnipe" },
        komachi:   { name: "小野冢小町", title: "三途河摆渡人", theme: "soku_yuyuko", signaturePattern: "ringExpand" },
        iku:       { name: "永江衣玖", title: "绯色云端龙宫使", theme: "soku_tenshi", signaturePattern: "seismicQuake" },
        tenshi:    { name: "比那名居天子", title: "非想非非想天之女", theme: "soku_tenshi", signaturePattern: "seismicQuake" },
        sanae:     { name: "东风谷早苗", title: "祭祀风之人", theme: "soku_sanae", signaturePattern: "starburst" },
        chirno:    { name: "琪露诺", title: "湖上的冰精", theme: "soku_cirno", signaturePattern: "icicleFall" },
        meirin:    { name: "红美铃", title: "华人小姑娘", theme: "soku_meirin", signaturePattern: "spiral" },
        utsuho:    { name: "灵乌路空", title: "炙热地狱鸦", theme: "soku_utsuho", signaturePattern: "fireworkSplit" },
        suwako:    { name: "泄矢诹访子", title: "土著神的顶点", theme: "soku_suwako", signaturePattern: "curvingLotus" },
        namazu:    { name: "太古大鲶鱼", title: "非想天则隐藏巨型异变兽", theme: "soku_namazu", signaturePattern: "seismicQuake", spellBg: "assets/soku/spellbg/namazu.jpg" }
    };

    const SURVIVAL_TOUHOU_BOSS_ORDER = [
        "meirin", "chirno", "youmu", "patchouli", "alice",
        "sakuya", "remilia", "marisa", "aya", "suika",
        "namazu", "iku", "tenshi", "sanae", "suwako",
        "udonge", "komachi", "utsuho", "yuyuko", "yukari",
        "reimu"
    ];

    // =========================================================================
    // 10 Chapters × 10 Stages = 100 Stages with Official Hisoutensoku Cast, BGs & BGMs
    // =========================================================================
    const CHAPTERS = [
        {
            index: 1,
            name: "红雾边境",
            en: "SCARLET DEVIL MANSION",
            bg: "assets/soku/bg/ch1.jpg",
            spellBg: "assets/soku/spellbg/ch1.jpg",
            theme: "soku_remilia",
            color: "#ff4d6d",
            bulletPalette: ["crimson", "amber"],
            patterns: ["aimedFan", "aimedSnipe", "ringExpand", "spiral"],
            cast: ["meirin", "meirin", "patchouli", "patchouli", "sakuya", "meirin", "patchouli", "sakuya", "remilia", "remilia"],
            stageNames: [
                "红魔馆门前", "彩光门卫战", "红雾回廊", "大图书馆秘室", "银刃迎击",
                "赤色回声", "元素魔导阵", "绯红长阶", "猩红之夜", "永远鲜红的幼月"
            ],
            spellPrefixes: ["红符", "彩符", "火符", "夜符"],
            spellTitles: [
                "彩雨极光阵", "华光玉散射", "皇家烈焰", "贤者之石幕", "幻影飞刀雨",
                "红雾螺旋流", "日水复合弹", "猩红十字星", "神枪冈格尼尔", "红魔·不夜城红色"
            ]
        },
        {
            index: 2,
            name: "幽冥星雪",
            en: "HAKUGYOKUROU SNOW",
            bg: "assets/soku/bg/ch2.jpg",
            spellBg: "assets/soku/spellbg/ch2.jpg",
            theme: "soku_yuyuko",
            color: "#7dd3fc",
            bulletPalette: ["cyan", "violet"],
            patterns: ["butterflyWave", "swordCross", "icicleFall", "fixedLane"],
            cast: ["chirno", "chirno", "youmu", "youmu", "yuyuko", "komachi", "youmu", "komachi", "yuyuko", "yuyuko"],
            stageNames: [
                "寒雾花原", "冰晶风暴", "白玉楼石阶", "楼观剑闪", "冥界初雪",
                "三途彼岸", "现世妄执斩", "魂魄回廊", "西行妖之下", "墨染之樱·反魂蝶"
            ],
            spellPrefixes: ["雪符", "剑符", "蝶符", "幽符"],
            spellTitles: [
                "完美冻结阵", "钻石星尘雨", "未来永劫斩", "人界剑双弧", "幽雅蝶翼幕",
                "彼岸渡河雨", "樱花闪闪阵", "无间之狭缝", "死蝶华尔兹", "反魂蝶·八分咲"
            ]
        },
        {
            index: 3,
            name: "魔法之森",
            en: "FOREST OF MAGIC",
            bg: "assets/soku/bg/ch3.jpg",
            spellBg: "assets/soku/spellbg/ch3.jpg",
            theme: "soku_marisa",
            color: "#ffd466",
            bulletPalette: ["gold", "violet"],
            patterns: ["telegraphLaser", "starburst", "aimedFan", "ringExpand"],
            cast: ["alice", "alice", "patchouli", "marisa", "marisa", "alice", "patchouli", "marisa", "alice", "marisa"],
            stageNames: [
                "魔法之森入口", "上海人偶阵", "蘑菇魔雾", "星屑帚星", "魔炮试射场",
                "七色傀儡剧", "月曜魔法书", "流星雨夜空", "蓬莱人偶演舞", "恋色·极限星穹火花"
            ],
            spellPrefixes: ["魔符", "星符", "恋符", "操符"],
            spellTitles: [
                "人偶齐射阵", "侦查人偶线", "金木水火弹", "星屑幻想曲", "非定向激光",
                "博爱法兰西", "贤者星云幕", "彗星闪耀夜", "诅咒蓬莱人偶", "究极·Master Spark"
            ]
        },
        {
            index: 4,
            name: "时计钟楼",
            en: "SCARLET CLOCK TOWER",
            bg: "assets/soku/bg/ch4.jpg",
            spellBg: "assets/soku/spellbg/ch4.jpg",
            theme: "soku_sakuya",
            color: "#38e8ff",
            bulletPalette: ["cyan", "crimson"],
            patterns: ["knifeFreeze", "aimedSnipe", "fixedLane", "spiral"],
            cast: ["sakuya", "meirin", "sakuya", "patchouli", "sakuya", "remilia", "sakuya", "remilia", "sakuya", "sakuya"],
            stageNames: [
                "钟楼齿轮层", "赤色警卫线", "银刃回廊", "时空折射室", "停滞的一秒",
                "猩红月影", "杀人玩偶剧", "红魔双影", "永恒钟摆", "幻世·The World"
            ],
            spellPrefixes: ["时符", "银符", "幻符", "奇术"],
            spellTitles: [
                "奇术误导阵", "彩光交叉刃", "银色之刃", "元素时计环", "私人广场",
                "红雾蝙蝠群", "永夜返飞刀", "血月时停斩", "咲夜之世界", "幻世·时空终结刃"
            ]
        },
        {
            index: 5,
            name: "绯想天域",
            en: "SCARLET WEATHER HEAVEN",
            bg: "assets/soku/bg/ch5.jpg",
            spellBg: "assets/soku/spellbg/ch5.jpg",
            theme: "soku_tenshi",
            color: "#ff9d3f",
            bulletPalette: ["amber", "crimson"],
            patterns: ["fireworkSplit", "telegraphLaser", "ringExpand", "curvingLotus"],
            cast: ["iku", "iku", "aya", "suika", "tenshi", "iku", "suika", "aya", "tenshi", "tenshi"],
            stageNames: [
                "绯色云海", "雷电龙宫使", "天狗疾风阵", "鬼神碎月夜", "要石初降",
                "雷云羽衣舞", "百万鬼夜行", "幻想风靡", "有顶天之巅", "全人类之绯想天"
            ],
            spellPrefixes: ["天符", "雷符", "鬼符", "要石"],
            spellTitles: [
                "光龙之吐息", "雷云棘鱼阵", "天狗立山风", "伊吹瓢星雨", "天地开开辟",
                "龙鱼羽衣幕", "密与疏双阵", "疾风骤雨弹", "非想之剑光", "全人类之绯想天"
            ]
        },
        {
            index: 6,
            name: "地底核炉",
            en: "SUBTERRANEAN NUCLEAR CORE",
            bg: "assets/soku/bg/ch6.jpg",
            spellBg: "assets/soku/spellbg/ch6.jpg",
            theme: "soku_utsuho",
            color: "#fb7185",
            bulletPalette: ["crimson", "gold"],
            patterns: ["fireworkSplit", "seismicQuake", "telegraphLaser", "denseRandom"],
            cast: ["utsuho", "suika", "utsuho", "komachi", "utsuho", "namazu", "utsuho", "utsuho", "utsuho", "utsuho"],
            stageNames: [
                "旧地狱入口", "灼热鬼火道", "核能冷却廊", "怨灵熔炉", "八咫乌觉醒",
                "地底大地震", "人工太阳炉", "超高温反应堆", "核聚变临界", "地狱极乐熔炉"
            ],
            spellPrefixes: ["核符", "爆符", "焰符", "地狱"],
            spellTitles: [
                "核聚变火花", "鬼火分裂弹", "百万耀斑", "死神火焰轮", "巨型耀斑星",
                "地核大崩裂", "人工太阳落", "亚地下太阳", "控制棒临界", "地狱的人工太阳"
            ]
        },
        {
            index: 7,
            name: "守矢神社",
            en: "MORIYA SHRINE",
            bg: "assets/soku/bg/ch7.jpg",
            spellBg: "assets/soku/spellbg/ch7.jpg",
            theme: "soku_sanae",
            color: "#4ade80",
            bulletPalette: ["emerald", "gold"],
            patterns: ["curvingLotus", "fixedLane", "ringExpand", "butterflyWave"],
            cast: ["sanae", "aya", "suwako", "sanae", "suwako", "aya", "sanae", "suwako", "sanae", "suwako"],
            stageNames: [
                "妖怪之山麓", "天狗哨站", "青蛙池畔", "守矢鸟居", "土著神试炼",
                "山巅疾风", "摩西之奇迹", "铁环神域", "风祝的祈愿", "坤神·泄矢铁轮"
            ],
            spellPrefixes: ["秘术", "开海", "土著神", "奇迹"],
            spellTitles: [
                "客星之辉光", "风神木叶隐", "手长足长阵", "五芒星阵", "青蛙休眠幕",
                "幻想风神扇", "摩西之海裂", "泄矢的铁环", "白昼客星雨", "祟符·御社宫司"
            ]
        },
        {
            index: 8,
            name: "迷雾湖畔",
            en: "MISTY LAKE & LUNATIC",
            bg: "assets/soku/bg/ch8.jpg",
            spellBg: "assets/soku/spellbg/ch8.jpg",
            theme: "soku_reisen",
            color: "#b88cff",
            bulletPalette: ["violet", "magenta"],
            patterns: ["icicleFall", "aimedSnipe", "denseRandom", "knifeFreeze"],
            cast: ["chirno", "udonge", "chirno", "udonge", "namazu", "patchouli", "udonge", "chirno", "udonge", "udonge"],
            stageNames: [
                "雾之湖岸", "赤瞳幻视", "冰瀑急袭", "狂气波长", "不可视满月",
                "月兔迷宫", "幻胧月睨", "最强冰精阵", "国士无双药", "狂气之瞳·终极幻视"
            ],
            spellPrefixes: ["狂符", "波符", "幻符", "冻符"],
            spellTitles: [
                "冰雹散射幕", "幻视调律", "完美冰晶花", "赤眼催眠波", "生神停止",
                "月面折射阵", "幻胧月睨幕", "最强⑨重奏", "远视月面弹", "狂梦·不可视满月"
            ]
        },
        {
            index: 9,
            name: "隙间境界",
            en: "BORDER OF PHANTASM",
            bg: "assets/soku/bg/ch9.jpg",
            spellBg: "assets/soku/spellbg/ch9.jpg",
            theme: "soku_yukari",
            color: "#c084fc",
            bulletPalette: ["violet", "cyan"],
            patterns: ["boundaryRain", "telegraphLaser", "fixedLane", "denseRandom"],
            cast: ["yukari", "yuyuko", "yukari", "reimu", "yukari", "tenshi", "yukari", "yuyuko", "yukari", "yukari"],
            stageNames: [
                "隙间裂隙", "生死之境", "二重波粒", "博丽大结界", "光与暗之网",
                "天界隙间门", "废线列车道", "妖幻蝶境", "四重结界", "弹幕结界·生与死"
            ],
            spellPrefixes: ["境符", "结界", "式神", "罔象"],
            spellTitles: [
                "四重结界网", "墨染幽蝶雨", "波与粒境界", "阴阳二重玉", "光与暗的网目",
                "天人隙间弹", "无人废线车", "幻想蝶梦境", "八云紫星门", "深弹幕结界·梦幻泡影"
            ]
        },
        {
            index: 10,
            name: "幻想终焉",
            en: "HISOUTENSOKU FINALE",
            bg: "assets/soku/bg/ch10.jpg",
            spellBg: "assets/soku/spellbg/ch10.jpg",
            theme: "soku_unknownx",
            color: "#ffd466",
            bulletPalette: ["gold", "crimson", "cyan"],
            patterns: ["ringExpand", "telegraphLaser", "aimedSnipe", "fixedLane", "denseRandom", "seismicQuake"],
            cast: ["sanae", "chirno", "sakuya", "marisa", "remilia", "namazu", "tenshi", "yuyuko", "yukari", "reimu"],
            stageNames: [
                "博丽神社黄昏", "冰与星前奏", "时停终曲", "星穹魔炮阵", "猩红命运夜",
                "太古巨鲶震天", "绯想天崩", "反魂樱海", "境界终末", "非想天则·幻想终章"
            ],
            spellPrefixes: ["神符", "灵符", "终符", "梦符"],
            spellTitles: [
                "九字刺星阵", "极寒星屑雨", "永恒银刃轮", "双星魔炮阵", "不夜城终曲",
                "地狱耀斑海", "非想非非想剑", "西行寺无余涅槃", "梦幻泡影终幕", "梦想天生·非想天则"
            ]
        }
    ];

    // Chapter 10 cast already uses valid char keys ("chirno", "namazu", etc.)

    function buildWeights(level) {
        if (level === 1) return { scout: 1.0 };
        if (level <= 3) return { scout: 0.78, armored: 0.22 };
        if (level <= 6) return { scout: 0.56, armored: 0.24, raider: 0.20 };
        if (level <= 15) return { scout: 0.42, armored: 0.24, raider: 0.22, elite: 0.12 };
        if (level <= 40) return { scout: 0.32, armored: 0.24, raider: 0.24, elite: 0.20 };
        if (level <= 70) return { scout: 0.24, armored: 0.26, raider: 0.26, elite: 0.24 };
        return { scout: 0.18, armored: 0.27, raider: 0.27, elite: 0.28 };
    }

    // =========================================================================
    // Pure Original Sci-Fi Theme: 10 Space Sectors × 10 Stages = 100 Missions
    // (ZERO Touhou names/characters/elements — preserves original alien theme!)
    // =========================================================================
    const CLASSIC_CHAPTERS = [
        {
            index: 1, name: "边境预警", en: "BORDER ALERT", color: "#38e8ff",
            theme: "soku_remilia", bulletPalette: ["amber", "crimson"],
            patterns: ["aimedFan", "aimedSnipe", "ringExpand"],
            stageNames: ["边境预警", "轨道试探", "陨石伏击", "双线进攻", "赤色风暴", "深空包围", "虫群来袭", "基地危机", "最后防线", "外星母潮"],
            bossNames: ["先锋异形体", "轨道侦察母体", "陨带重甲兽", "双核猎杀者", "赤色风暴主宰", "深空包围官", "虫群指挥官", "基地突袭巨兽", "防线破城体", "外星母潮领主"],
            attackNames: ["脉冲散射", "离子星环", "高能扇幕", "轨道回旋炮", "赤色交叉弹", "双旋粒子流", "聚变分裂弹", "等离子齐射", "重压弹幕网", "母潮超载风暴"]
        },
        {
            index: 2, name: "小行星带", en: "ASTEROID BELT", color: "#7dd3fc",
            theme: "soku_yuyuko", bulletPalette: ["cyan", "amber"],
            patterns: ["butterflyWave", "swordCross", "icicleFall", "curvingLotus"],
            stageNames: ["碎石航道", "矿区求援", "冰陨风暴", "暗影哨站", "裂谷突围", "双翼拦截", "重力盲区", "幽蓝陨海", "核心矿井", "陨带巨兽母舰"],
            bossNames: ["碎石哨卫", "矿区掠夺者", "冰陨甲壳兽", "暗影狙击体", "裂谷督军", "双翼巡航体", "引力扭曲兽", "幽蓝巨虫", "矿井守望者", "陨带霸主母体"],
            attackNames: ["碎岩散弹", "寒冰射线", "双翼波浪炮", "弧光回旋阵", "引力漩涡弹", "离子斩击波", "冰晶折射幕", "陨石波频弹", "极寒齐射", "星带毁灭冲击"]
        },
        {
            index: 3, name: "火星轨道", en: "MARS ORBIT", color: "#ffd466",
            theme: "soku_marisa", bulletPalette: ["gold", "cyan"],
            patterns: ["telegraphLaser", "starburst", "aimedFan"],
            stageNames: ["同步轨道", "卫星失联", "红星前哨", "磁暴走廊", "太阳风带", "轨道电梯", "大气边缘", "星环防线", "轨道炮台", "火星穹顶主宰"],
            bossNames: ["轨道侵入者", "电磁干扰体", "红星突击兽", "磁暴领航者", "太阳风骑士", "电梯破坏者", "大气俯冲兽", "星环统帅", "重炮堡垒体", "火星轨道主宰"],
            attackNames: ["星尘粒子炮", "电磁脉冲环", "高能激光束", "轨道双旋弹", "太阳耀斑幕", "交错光子炮", "卫星五联射", "磁暴星雨", "轨道压制弹", "超新星过载炮"]
        },
        {
            index: 4, name: "红砂要塞", en: "CRIMSON CITADEL", color: "#38e8ff",
            theme: "soku_sakuya", bulletPalette: ["cyan", "crimson"],
            patterns: ["knifeFreeze", "fixedLane", "aimedSnipe"],
            stageNames: ["外墙警戒", "砂暴侦查", "合金通道", "时滞力场", "地下机库", "雷达中枢", "能量闸门", "装甲大厅", "核心塔台", "红砂要塞司令"],
            bossNames: ["哨塔守卫", "砂暴潜行体", "合金重装兽", "力场构筑者", "机库占领者", "雷达破坏体", "闸门巨兽", "装甲骑士", "塔台指挥官", "红砂要塞司令"],
            attackNames: ["穿甲弹齐射", "力场停滞弹", "高速激光刃", "折射脉冲阵", "锁定追击弹", "交叉防御网", "离子牢笼", "高能穿刺束", "永恒矩阵弹", "要塞终极火网"]
        },
        {
            index: 5, name: "脉冲星云", en: "PULSAR NEBULA", color: "#ff9d3f",
            theme: "soku_tenshi", bulletPalette: ["amber", "crimson"],
            patterns: ["fireworkSplit", "starburst", "curvingLotus"],
            stageNames: ["电离云雾", "高压雷暴", "辐射裂空", "耀斑航线", "震荡波带", "恒星残骸", "高能云墙", "脉冲风暴", "星云圣环", "脉冲星云领主"],
            bossNames: ["电离斥候", "高压雷击兽", "辐射战将", "耀斑炮手", "震荡巨虫", "残骸吞噬者", "云墙统领", "风暴督军", "星环元帅", "脉冲星云主宰"],
            attackNames: ["高压爆裂弹", "脉冲散花弹", "电弧分裂环", "恒星弧光阵", "赤色能量爆", "风暴螺旋流", "星云陨石雨", "双弧交叉炮", "雷霆过载阵", "全频脉冲毁灭"]
        },
        {
            index: 6, name: "熔核殖民地", en: "THERMAL COLONY", color: "#fb7185",
            theme: "soku_utsuho", bulletPalette: ["crimson", "gold"],
            patterns: ["fireworkSplit", "spiral", "boundaryRain"],
            stageNames: ["地热矿口", "熔岩管道", "核聚车间", "灼热深井", "高温裂谷", "反应炉外围", "熔核中枢", "临界冷却池", "地心防线", "核聚变母巢"],
            bossNames: ["地热潜伏体", "熔岩行者", "聚变炮艇", "深井巨兽", "裂谷领主", "反应堆卫士", "熔核巨像", "临界操控体", "地心督军", "核聚变母巢体"],
            attackNames: ["聚变火花炮", "熔岩分裂球", "高温螺旋流", "热核弹雨", "微型恒星弹", "临界震荡波", "熔炉火环", "坍缩聚变阵", "双核交响弹", "恒星熔炉爆发"]
        },
        {
            index: 7, name: "深空虫巢", en: "DEEP SPACE HIVE", color: "#4ade80",
            theme: "soku_sanae", bulletPalette: ["emerald", "gold"],
            patterns: ["curvingLotus", "starburst", "butterflyWave"],
            stageNames: ["孢子迷雾", "生物星云", "菌丝航道", "翠绿虫环", "酸液云海", "工蜂编队", "孵化光门", "母虫走廊", "巢穴核心", "深空虫巢女皇"],
            bossNames: ["孢子先驱", "酸液喷射兽", "菌丝编织体", "工蜂队长", "翠甲巨虫", "孵化守护者", "生物战舰", "虫巢卫士", "亲卫大将", "深空虫巢女皇"],
            attackNames: ["酸液弧光幕", "孢子星瀑", "翠绿回旋弹", "双翼蜂群弹", "生物光雨", "脉冲万花阵", "毒液散射", "巢穴绽放炮", "超频生物波", "虫巢全面倾泻"]
        },
        {
            index: 8, name: "引力裂隙", en: "GRAVITY RIFT", color: "#b88cff",
            theme: "soku_reisen", bulletPalette: ["violet", "magenta"],
            patterns: ["denseRandom", "ringExpand", "knifeFreeze"],
            stageNames: ["视界边缘", "曲率航道", "暗能潮汐", "空间裂口", "静默星域", "紫光星瀑", "黑洞前哨", "引力透镜", "奇点防线", "引力奇点主宰"],
            bossNames: ["视界哨兵", "曲率影卫", "暗能猎手", "裂隙游侠", "静默执行官", "紫光术体", "黑洞领航", "透镜督军", "奇点守卫", "引力奇点主宰"],
            attackNames: ["暗能光弹幕", "奇点螺旋海", "曲率交叉刃", "引力狂潮", "双星锁环", "暗物质星雨", "裂隙传送弹", "空间震荡波", "多维聚焦阵", "视界塌缩地狱"]
        },
        {
            index: 9, name: "泰坦防线", en: "TITAN DEFENCE", color: "#c084fc",
            theme: "soku_yukari", bulletPalette: ["violet", "cyan"],
            patterns: ["boundaryRain", "butterflyWave", "knifeFreeze"],
            stageNames: ["外环哨戒", "超空间门", "量子走廊", "护盾阵列", "折叠星域", "跃迁迷阵", "观测要塞", "双子星海", "终末防线", "泰坦超空间核心"],
            bossNames: ["外环巡守", "量子先锋", "跃迁猎手", "护盾编织者", "折跃舰长", "重装泰坦", "要塞守门", "星域仲裁体", "双子统帅", "泰坦超空间核心"],
            attackNames: ["跃迁门弹雨", "量子双螺旋", "波粒二象炮", "高能激光网", "虚实交错弹", "超频波浪幕", "四重护盾网", "折叠空间雨", "泰坦全炮齐发", "超空间终末矩阵"]
        },
        {
            index: 10, name: "母星决战", en: "MOTHERSHIP CORE", color: "#ffd466",
            theme: "soku_unknownx", bulletPalette: ["gold", "crimson", "cyan"],
            patterns: ["ringExpand", "telegraphLaser", "fixedLane", "aimedSnipe", "denseRandom"],
            stageNames: ["母星外轨", "星河决战", "饱和火网", "星舰黄昏", "银河崩裂", "终极圣战", "核心共振", "命运终点", "最终突击", "外星母潮·终极核芯"],
            bossNames: ["母星先驱", "星河战神", "火网构筑体", "裁决战舰", "崩裂巨兽", "亲卫巨像", "共振核心", "终极观测体", "母星守护神", "终极外星母潮主宰"],
            attackNames: ["饱和星海幕", "银河双螺旋", "恒星爆裂炮", "重压回旋阵", "终焉十字光", "全频离子雨", "时滞高能刃", "星界万花炮", "究极火网交响", "外星母潮·终极过载"]
        }
    ];

    function buildPhaseCount(level, isMidBoss, isChapterFinale, isGrandFinale) {
        if (isGrandFinale) return 6;
        if (level >= 91) return 5;
        if (level >= 61) return isChapterFinale ? 5 : 4;
        if (level >= 31) return isChapterFinale ? 4 : 3;
        if (level >= 11) return isChapterFinale ? 3 : 2;
        return (isChapterFinale || isMidBoss) ? 2 : 1;
    }

    function buildBaseBossHp(level, isChapterFinale, isGrandFinale) {
        return Math.round(
            32 +
            level * 2.5 +
            Math.pow(level, 1.48) * 0.44 +
            (isChapterFinale ? 38 + level * 1.0 : 0) +
            (isGrandFinale ? 160 : 0)
        );
    }

    const PHASE_COLORS = ["#ff4d6d", "#ff9d3f", "#ffd466", "#4ade80", "#38e8ff", "#c084fc"];

    function generateClassicLevels() {
        const levels = [];
        const phaseLabels = ["", "二阶·", "三阶·", "四阶·", "五阶·", "终极·"];
        for (let chIdx = 0; chIdx < CLASSIC_CHAPTERS.length; chIdx += 1) {
            const ch = CLASSIC_CHAPTERS[chIdx];
            for (let sub = 0; sub < 10; sub += 1) {
                const level = chIdx * 10 + sub + 1;
                const progress = (level - 1) / 99;
                const isMidBoss = sub === 4;
                const isChapterFinale = sub === 9;
                const isGrandFinale = level === 100;

                const target = Math.round(7 + sub * 1.05 + chIdx * 1.15);
                const spawn = Number(Math.max(0.36, 1.18 - progress * 0.72).toFixed(2));
                const speedBonus = Math.round(progress * 145);
                const driftScale = Number((0.72 + progress * 0.92).toFixed(2));

                const phaseCount = buildPhaseCount(level, isMidBoss, isChapterFinale, isGrandFinale);
                const baseBossHp = buildBaseBossHp(level, isChapterFinale, isGrandFinale);

                const spells = [];
                for (let p = 0; p < phaseCount; p += 1) {
                    const patIndex = (sub + p) % ch.patterns.length;
                    const primaryPattern = ch.patterns[patIndex];
                    const secondaryPattern = ch.patterns[(patIndex + 1) % ch.patterns.length];
                    const atkTitle = ch.attackNames[(sub + p * 2) % 10];
                    spells.push({
                        name: `${phaseLabels[p] || "超载·"}${atkTitle}`,
                        hp: Math.round(baseBossHp * (1 + p * 0.14)),
                        barColor: PHASE_COLORS[(phaseCount - 1 - p) % PHASE_COLORS.length],
                        primaryPattern,
                        secondaryPattern: (level >= 12 || p > 0) ? secondaryPattern : null,
                        fireInterval: Number(Math.max(0.56, 1.48 - progress * 0.65 - Math.min(0.22, p * 0.045)).toFixed(2)),
                        palette: ch.bulletPalette,
                        bonus: Math.round((800 + level * 75) * (1 + p * 0.5))
                    });
                }

                levels.push({
                    level,
                    chapter: ch.index,
                    chapterName: ch.name,
                    chapterColor: ch.color,
                    bg: null,
                    spellBg: null,
                    name: ch.stageNames[sub],
                    target,
                    spawn,
                    speedBonus,
                    driftScale,
                    isMidBoss,
                    isChapterFinale,
                    isGrandFinale,
                    weights: buildWeights(level),
                    boss: {
                        charKey: null,
                        name: ch.bossNames[sub],
                        title: isChapterFinale ? `第 ${ch.index} 星域母舰级领主` : `第 ${level} 关外星领主`,
                        sprite: "assets/alien.png",
                        cutin: null,
                        spellBg: null,
                        theme: ch.theme,
                        magicColor: ch.color,
                        spells
                    }
                });
            }
        }
        return levels;
    }

    function generateCampaignLevels() {
        const levels = [];
        for (let chIdx = 0; chIdx < CHAPTERS.length; chIdx += 1) {
            const ch = CHAPTERS[chIdx];
            for (let sub = 0; sub < 10; sub += 1) {
                const level = chIdx * 10 + sub + 1;
                const progress = (level - 1) / 99;
                const isMidBoss = sub === 4;
                const isChapterFinale = sub === 9;
                const isGrandFinale = level === 100;

                const charKey = ch.cast[sub];
                const charInfo = SOKU_CHARS[charKey] || SOKU_CHARS.reimu;

                const target = Math.round(7 + sub * 1.05 + chIdx * 1.15);
                const spawn = Number(Math.max(0.36, 1.18 - progress * 0.72).toFixed(2));
                const speedBonus = Math.round(progress * 145);
                const driftScale = Number((0.72 + progress * 0.92).toFixed(2));

                const phaseCount = buildPhaseCount(level, isMidBoss, isChapterFinale, isGrandFinale);
                const baseBossHp = buildBaseBossHp(level, isChapterFinale, isGrandFinale);
                const PHASE_PREFIXES = ["", "真·", "极·", "秘·", "神·", "终焉·"];

                const spells = [];
                for (let p = 0; p < phaseCount; p += 1) {
                    const patIndex = (sub + p) % ch.patterns.length;
                    const primaryPattern = (p === 0 && charInfo.signaturePattern)
                        ? charInfo.signaturePattern
                        : ch.patterns[patIndex];
                    const secondaryPattern = ch.patterns[(patIndex + 1) % ch.patterns.length];
                    const prefix = charKey === "namazu"
                        ? "鲶符"
                        : ch.spellPrefixes[(sub + p) % ch.spellPrefixes.length];
                    const titleSource = charKey === "namazu"
                        ? ["太古大地震", "浮空物体X", "地底雷鸣波", "末日鲶尾击", "大鲶鱼天灾"][p % 5]
                        : ch.spellTitles[(sub + p * 2) % 10];
                    const baseTitle = (isGrandFinale && p === phaseCount - 1)
                        ? "梦想天生·非想天则终章"
                        : `${PHASE_PREFIXES[p] || "绝·"}${titleSource}`;

                    const phaseHpMult = 1 + p * 0.14;
                    spells.push({
                        name: `${prefix}「${baseTitle}」`,
                        hp: Math.round(baseBossHp * phaseHpMult),
                        barColor: PHASE_COLORS[(phaseCount - 1 - p) % PHASE_COLORS.length],
                        primaryPattern,
                        secondaryPattern: (level >= 12 || p > 0) ? secondaryPattern : null,
                        fireInterval: Number(Math.max(0.56, 1.48 - progress * 0.65 - Math.min(0.22, p * 0.045)).toFixed(2)),
                        palette: charKey === "namazu" ? ["amber", "gold", "crimson"] : ch.bulletPalette,
                        bonus: Math.round((800 + level * 75) * (1 + p * 0.5))
                    });
                }

                const resolvedTheme = isGrandFinale
                    ? "soku_unknownx"
                    : (isChapterFinale && ch.index === 10)
                        ? "soku_unknownx"
                        : (charInfo.theme || ch.theme);

                levels.push({
                    level,
                    chapter: ch.index,
                    chapterName: ch.name,
                    chapterColor: ch.color,
                    bg: ch.bg,
                    spellBg: charInfo.spellBg || ch.spellBg,
                    name: ch.stageNames[sub],
                    target,
                    spawn,
                    speedBonus,
                    driftScale,
                    isMidBoss,
                    isChapterFinale,
                    isGrandFinale,
                    weights: buildWeights(level),
                    boss: {
                        charKey,
                        name: charInfo.name,
                        title: isChapterFinale ? `第 ${ch.index} 章大领主 · ${charInfo.title}` : charInfo.title,
                        sprite: `assets/soku/sprites/${charKey}.png`,
                        cutin: `assets/soku/cutin/${charKey}.png`,
                        spellBg: charInfo.spellBg || ch.spellBg,
                        theme: resolvedTheme,
                        magicColor: charKey === "namazu" ? "#f59e0b" : ch.color,
                        spells
                    }
                });
            }
        }
        return levels;
    }

    const CAMPAIGN_LEVELS = generateCampaignLevels();
    const CLASSIC_LEVELS = generateClassicLevels();

    window.TouhouGameData = {
        DIFFICULTIES,
        DIFFICULTY_MAP,
        FIGHTERS,
        FIGHTER_MAP,
        SOKU_CHARS,
        SURVIVAL_TOUHOU_BOSS_ORDER,
        BOSS_THEMES,
        BOSS_THEME_MAP,
        CHAPTERS,
        CLASSIC_CHAPTERS,
        CAMPAIGN_LEVELS,
        CLASSIC_LEVELS
    };
})();
