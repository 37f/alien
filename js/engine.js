(() => {
    "use strict";

    const {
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
    } = window.TouhouGameData;

    const CONFIG = {
        width: 1024,
        height: 768,
        defenseLineY: 728,
        maxLivesCap: 6,
        maxBombsCap: 6,
        maxPower: 4.0,
        piecesPerLife: 5,
        piecesPerBomb: 5,
        playerMaxSpeed: 580,
        playerFocusSpeed: 235,
        playerAccel: 4400,
        playerFriction: 15,
        bulletSpeed: 900,
        initialSpawnDelay: 0.65,
        baseSpawnInterval: 1.12,
        minSpawnInterval: 0.34,
        baseEnemySpeed: 94,
        scorePerLevel: 1400,
        overdriveDuration: 8.5,
        doubleScoreDuration: 10.0,
        barrierDuration: 7.5,
        freezeBulletsDuration: 5.5,
        freezeBossDuration: 4.8,
        laserCannonDuration: 7.0,
        homingDuration: 9.0,
        invincibleDuration: 6.5,
        eraseShieldDuration: 7.5,
        reflectDuration: 7.0,
        deflectDuration: 7.5,
        timeStopDuration: 5.0,
        absorberDuration: 7.5,
        absorberMaxCount: 24,
        slowMoDuration: 7.5,
        grazePerBomb: 40
    };

    const TRACKS = [
        { key: "soku_reimu", label: "二色蓮花蝶 ～ Ancients", subtitle: "博丽灵梦 · 非想天则原版", source: "assets/soku/bgm/reimu.ogg" },
        { key: "soku_cirno", label: "おてんば恋娘", subtitle: "琪露诺 · 非想天则原版", source: "assets/soku/bgm/cirno.ogg" },
        { key: "original", label: "原版背景音乐", subtitle: "Classic Mars Theme", source: "assets/bgm.mp3" },
        { key: "service", label: "Service Games 2005", subtitle: "Arcade Synth", source: "assets/music-service-games-2005.mp3" },
        { key: "id", label: "id", subtitle: "Deep Orbit Pulse", source: "assets/music-id.mp3" },
        { key: "unrest", label: "Unrest", subtitle: "Final Assault", source: "assets/music-unrest.mp3" }
    ];
    const TRACK_MAP = Object.fromEntries(TRACKS.map((t) => [t.key, t]));

    const ENDING_TRACKS = [
        { key: "default", label: "巨大な影と小さな結末", subtitle: "非想天则原版结尾曲（默认）", source: "assets/soku/bgm/ending.ogg" },
        { key: "symphony", label: "凯旋交响终章", subtitle: "华丽弦乐变奏结尾曲", source: "assets/soku/bgm/ending-alt.ogg" }
    ];
    const ENDING_TRACK_MAP = Object.fromEntries(ENDING_TRACKS.map((t) => [t.key, t]));

    const POWERUP_META = {
        // Core Touhou Square Items (Power / Point / Full Power / Life Piece / Bomb Piece)
        power:         { label: "火力道具", classicLabel: "武器充能", short: "P", color: "#ff4d6d", shape: "square" },
        point:         { label: "得分道具", classicLabel: "高分芯片", short: "点", color: "#38bdf8", shape: "square" },
        fullPower:     { label: "满火力道具", classicLabel: "全武器满载", short: "F", color: "#fbbf24", shape: "square" },
        lifePiece:     { label: "残机碎片", classicLabel: "装甲碎片", short: "命", color: "#fb7185", shape: "square" },
        bombPiece:     { label: "炸弹碎片", classicLabel: "核弹碎片", short: "灵", color: "#4ade80", shape: "square" },
        // Offensive & Utility Combat Power-ups
        laserCannon:   { label: "激光炮道具", classicLabel: "穿甲激光炮", short: "激", color: "#22d3ee" },
        homing:        { label: "追踪符", classicLabel: "追踪导弹", short: "追", color: "#f472b6" },
        invincible:    { label: "无敌符", classicLabel: "相位无敌盾", short: "无", color: "#fde047" },
        eraseShield:   { label: "消弹护盾", classicLabel: "消弹力场", short: "消", color: "#34d399" },
        reflect:       { label: "反弹符", classicLabel: "反伤护盾", short: "反", color: "#fb923c" },
        deflect:       { label: "反射结界", classicLabel: "偏折力场", short: "折", color: "#60a5fa" },
        timeStop:      { label: "时间停止", classicLabel: "时滞奇点", short: "时", color: "#a78bfa" },
        absorber:      { label: "弹幕吸收器", classicLabel: "能量吸收器", short: "吸", color: "#c084fc" },
        bulletBreak:   { label: "破弹符", classicLabel: "破弹脉冲", short: "破", color: "#f97316" },
        slowMo:        { label: "减速道具", classicLabel: "时空减速器", short: "缓", color: "#818cf8" },
        // Classic & Freeze Power-ups
        overdrive:     { label: "火力过载", classicLabel: "火力过载", short: "火", color: "#ff9d3f" },
        shield:        { label: "护盾修复", classicLabel: "护盾修复", short: "盾", color: "#4ade80" },
        emp:           { label: "电磁清屏", classicLabel: "电磁清屏", short: "电", color: "#38e8ff" },
        double:        { label: "双倍得分", classicLabel: "双倍得分", short: "×2", color: "#ffd466" },
        bomb:          { label: "灵击符卡", classicLabel: "超能核炮", short: "符", color: "#e879f9" },
        freezeBullets: { label: "弹幕冻结", classicLabel: "弹幕冻结", short: "冰", color: "#e0f7ff" },
        freezeBoss:    { label: "冻结领主", classicLabel: "冻结领主", short: "停", color: "#60a5fa" }
    };

    const DANMAKU_COLORS = {
        crimson: { main: "#ff3860", glow: "rgba(255, 56, 96, 0.72)" },
        cyan: { main: "#38e8ff", glow: "rgba(56, 232, 255, 0.72)" },
        gold: { main: "#ffd447", glow: "rgba(255, 212, 71, 0.74)" },
        violet: { main: "#b87cff", glow: "rgba(184, 124, 255, 0.72)" },
        emerald: { main: "#4ade80", glow: "rgba(74, 222, 128, 0.72)" },
        amber: { main: "#ff9233", glow: "rgba(255, 146, 51, 0.72)" },
        magenta: { main: "#f472b6", glow: "rgba(244, 114, 182, 0.74)" },
        white: { main: "#f0fbff", glow: "rgba(205, 242, 255, 0.92)" }
    };

    const STORAGE_KEYS = {
        legacyBest: "rocket-alien-best-score-v4",
        survivalBest: "rocket-alien-survival-best-v5",
        campaignBest: "rocket-alien-campaign-best-v5",
        unlockedLevel: "rocket-alien-unlocked-level-v6",
        legacyUnlocked: "rocket-alien-unlocked-level-v5",
        levelStars: "rocket-alien-level-stars-v6",
        legacyStars: "rocket-alien-level-stars-v5",
        difficulty: "rocket-alien-difficulty-v6",
        fighter: "rocket-alien-fighter-v8",
        themeMode: "rocket-alien-theme-v8",
        bossBgmEnabled: "rocket-alien-boss-bgm-v6",
        bossThemeOverride: "rocket-alien-boss-theme-v7",
        sound: "rocket-alien-sound-v4",
        volume: "rocket-alien-volume-v5",
        music: "rocket-alien-music-v7",
        endingTrack: "rocket-alien-ending-track-v1"
    };

    function clamp(value, min, max) {
        return Math.min(max, Math.max(min, value));
    }

    function randomBetween(min, max) {
        return min + Math.random() * (max - min);
    }

    function safeGet(key, fallback = null) {
        try {
            const val = localStorage.getItem(key);
            return val !== null ? val : fallback;
        } catch {
            return fallback;
        }
    }

    function safeSet(key, value) {
        try {
            localStorage.setItem(key, String(value));
        } catch {
            // Optional persistence
        }
    }

    function readInt(key, fallback = 0) {
        const parsed = Number.parseInt(safeGet(key, String(fallback)), 10);
        return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
    }

    function roundedRect(context, x, y, width, height, radius) {
        const r = Math.min(radius, width / 2, height / 2);
        context.beginPath();
        context.moveTo(x + r, y);
        context.lineTo(x + width - r, y);
        context.quadraticCurveTo(x + width, y, x + width, y + r);
        context.lineTo(x + width, y + height - r);
        context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
        context.lineTo(x + r, y + height);
        context.quadraticCurveTo(x, y + height, x, y + height - r);
        context.lineTo(x, y + r);
        context.quadraticCurveTo(x, y, x + r, y);
        context.closePath();
    }

    function drawStarPath(context, cx, cy, spikes, outerR, innerR) {
        let rot = (Math.PI / 2) * 3;
        const step = Math.PI / spikes;
        context.beginPath();
        context.moveTo(cx, cy - outerR);
        for (let i = 0; i < spikes; i += 1) {
            context.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
            rot += step;
            context.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
            rot += step;
        }
        context.closePath();
    }

    function getBaseWeaponTier(level) {
        if (level >= 25) return 4;
        if (level >= 10) return 3;
        if (level >= 4) return 2;
        return 1;
    }

    function pickWeightedType(weights) {
        let total = 0;
        for (const k in weights) total += weights[k];
        let roll = Math.random() * total;
        for (const k in weights) {
            roll -= weights[k];
            if (roll <= 0) return k;
        }
        return "scout";
    }

    // =========================================================================
    // Engine Factory
    // =========================================================================
    function createAlienEngine(store) {
        const WIDTH = CONFIG.width;
        const HEIGHT = CONFIG.height;
        const DEFENSE_LINE_Y = CONFIG.defenseLineY;
        const REDUCED_MOTION = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || false;

        let canvas = null;
        let ctx = null;
        let rafId = null;
        let previousTime = performance.now();
        let cutinSeq = 0;
        let cutinTimer = null;

        // Hydrate persisted progress & preferences
        const legacyBest = readInt(STORAGE_KEYS.legacyBest, 0);
        store.progress.survivalBest = Math.max(legacyBest, readInt(STORAGE_KEYS.survivalBest, 0));
        store.progress.campaignBest = readInt(STORAGE_KEYS.campaignBest, 0);
        const migratedUnlocked = Math.max(
            readInt(STORAGE_KEYS.legacyUnlocked, 1),
            readInt(STORAGE_KEYS.unlockedLevel, 1)
        );
        store.progress.unlockedLevel = clamp(migratedUnlocked, 1, CAMPAIGN_LEVELS.length);
        try {
            const raw = safeGet(STORAGE_KEYS.levelStars, null) || safeGet(STORAGE_KEYS.legacyStars, "{}");
            const parsed = JSON.parse(raw);
            store.progress.levelStars = parsed && typeof parsed === "object" ? parsed : {};
        } catch {
            store.progress.levelStars = {};
        }

        const savedDiff = safeGet(STORAGE_KEYS.difficulty, "normal");
        store.difficulty = DIFFICULTY_MAP[savedDiff] ? savedDiff : "normal";
        const savedTheme = safeGet(STORAGE_KEYS.themeMode, "dual");
        store.themeMode = ["dual", "classic", "touhou"].includes(savedTheme) ? savedTheme : "dual";
        const savedFighter = safeGet(STORAGE_KEYS.fighter, "rocket");
        store.fighter = (store.themeMode === "classic" || !FIGHTER_MAP[savedFighter]) ? "rocket" : savedFighter;

        function isClassic() {
            return store.themeMode === "classic";
        }

        function getActiveLevels() {
            return isClassic() ? CLASSIC_LEVELS : CAMPAIGN_LEVELS;
        }

        store.selectedLevel = store.progress.unlockedLevel;
        store.selectedChapter = Math.ceil(store.selectedLevel / 10);

        store.audio.enabled = safeGet(STORAGE_KEYS.sound, "on") !== "off";
        store.audio.volume = clamp(readInt(STORAGE_KEYS.volume, 75), 0, 100);
        const defaultTrack = store.themeMode === "classic" ? "original" : "soku_reimu";
        const savedTrack = safeGet(STORAGE_KEYS.music, defaultTrack);
        const validSavedTrack = TRACK_MAP[savedTrack] ? savedTrack : defaultTrack;
        store.audio.track = (store.themeMode === "classic" && validSavedTrack.startsWith("soku_")) ? "original" : validSavedTrack;
        store.audio.bossBgmEnabled = safeGet(STORAGE_KEYS.bossBgmEnabled, "on") !== "off";
        const savedBossTheme = safeGet(STORAGE_KEYS.bossThemeOverride, "auto");
        store.audio.bossThemeOverride = (savedBossTheme === "auto" || BOSS_THEME_MAP[savedBossTheme]) ? savedBossTheme : "auto";
        const savedEnding = safeGet(STORAGE_KEYS.endingTrack, "default");
        store.audio.endingTrack = ENDING_TRACK_MAP[savedEnding] ? savedEnding : "default";

        function getDiff() {
            return DIFFICULTY_MAP[store.difficulty] || DIFFICULTY_MAP.normal;
        }

        function getFighter() {
            if (isClassic()) return FIGHTER_MAP.rocket;
            return FIGHTER_MAP[store.fighter] || FIGHTER_MAP.rocket;
        }

        function saveBestForMode(mode, score) {
            if (mode === "campaign") {
                if (score > store.progress.campaignBest) {
                    store.progress.campaignBest = score;
                    safeSet(STORAGE_KEYS.campaignBest, score);
                }
            } else if (score > store.progress.survivalBest) {
                store.progress.survivalBest = score;
                safeSet(STORAGE_KEYS.survivalBest, score);
                safeSet(STORAGE_KEYS.legacyBest, score);
            }
        }

        function saveCampaignClear(level, stars) {
            const prev = Number(store.progress.levelStars[level] || 0);
            if (stars > prev) {
                store.progress.levelStars = { ...store.progress.levelStars, [level]: stars };
                safeSet(STORAGE_KEYS.levelStars, JSON.stringify(store.progress.levelStars));
            }
            if (level < CAMPAIGN_LEVELS.length && level + 1 > store.progress.unlockedLevel) {
                store.progress.unlockedLevel = level + 1;
                safeSet(STORAGE_KEYS.unlockedLevel, store.progress.unlockedLevel);
            }
        }

        function announce(message) {
            store.announcement = "";
            window.setTimeout(() => {
                store.announcement = message;
            }, 20);
        }

        function triggerCutIn({ side = "right", image, name, title, spellName, color = "#ff4d6d", duration = 2200 }) {
            if (!image) return;
            if (cutinTimer) window.clearTimeout(cutinTimer);
            cutinSeq += 1;
            store.hud.cutin = { id: cutinSeq, side, image, name, title, spellName, color };
            cutinTimer = window.setTimeout(() => {
                store.hud.cutin = null;
                cutinTimer = null;
            }, duration);
        }

        // =====================================================================
        // Audio Engine (Real Hisoutensoku OGG Boss & Stage BGM + Synth Fallback + SFX)
        // =====================================================================
        const bossSynth = window.createTouhouBossSynth();

        const AudioEngine = (() => {
            const music = new Audio(TRACK_MAP[store.audio.track].source);
            music.loop = true;
            music.preload = "auto";

            const bossAudio = new Audio();
            bossAudio.loop = true;
            bossAudio.preload = "auto";
            let currentBossAudioSrc = "";

            const victorySound = new Audio("assets/victory.mp3");
            victorySound.preload = "auto";

            const endingAudio = new Audio(ENDING_TRACK_MAP[store.audio.endingTrack].source);
            endingAudio.loop = false;
            endingAudio.preload = "auto";
            let currentEndingAudioSrc = ENDING_TRACK_MAP[store.audio.endingTrack].source;

            const explosionPool = Array.from({ length: 6 }, () => {
                const audio = new Audio("assets/explosion.mp3");
                audio.preload = "auto";
                return audio;
            });
            let explosionIdx = 0;
            let audioCtx = null;
            let lastShootAt = 0;
            let lastArmorAt = 0;
            let lastGrazeAt = 0;
            let previewTimer = null;

            function vol() {
                return store.audio.volume / 100;
            }

            function ensureCtx() {
                if (!audioCtx) {
                    const Ctor = window.AudioContext || window.webkitAudioContext;
                    if (Ctor) audioCtx = new Ctor();
                }
                if (audioCtx && audioCtx.state === "suspended") {
                    audioCtx.resume().catch(() => {});
                }
                return audioCtx;
            }

            function applyVolume() {
                const v = vol();
                music.volume = clamp(0.28 * v, 0, 1);
                bossAudio.volume = clamp(0.32 * v, 0, 1);
                victorySound.volume = clamp(0.36 * v, 0, 1);
                endingAudio.volume = clamp(0.36 * v, 0, 1);
                bossSynth.setVolume(v);
                bossSynth.setEnabled(store.audio.enabled);
                const expVol = clamp(0.46 * v, 0, 1);
                for (const clip of explosionPool) clip.volume = expVol;
            }

            function stopBossChannels() {
                bossAudio.pause();
                bossSynth.stop();
                store.audio.bossBgmPlaying = false;
                store.audio.activeBossThemeLabel = "";
            }

            function startBossThemeChannel(themeKey) {
                const meta = BOSS_THEME_MAP[themeKey] || BOSS_THEMES[0];
                music.pause();
                if (meta.kind === "ogg" && meta.source) {
                    bossSynth.stop();
                    if (currentBossAudioSrc !== meta.source) {
                        bossAudio.pause();
                        bossAudio.src = meta.source;
                        bossAudio.currentTime = 0;
                        bossAudio.load();
                        currentBossAudioSrc = meta.source;
                    }
                    applyVolume();
                    bossAudio.play()
                        .then(() => {
                            store.audio.musicPlaying = true;
                            store.audio.bossBgmPlaying = true;
                            store.audio.activeBossThemeLabel = meta.label;
                        })
                        .catch(() => {
                            store.audio.bossBgmPlaying = false;
                        });
                } else {
                    bossAudio.pause();
                    const ac = ensureCtx();
                    bossSynth.setVolume(vol());
                    bossSynth.setEnabled(true);
                    bossSynth.start(meta.key, ac);
                    store.audio.musicPlaying = true;
                    store.audio.bossBgmPlaying = true;
                    store.audio.activeBossThemeLabel = meta.label;
                }
            }

            function tone({ type = "sine", startFreq, endFreq, duration, gain = 0.12, delay = 0 }) {
                if (!store.audio.enabled || vol() <= 0) return;
                const ac = ensureCtx();
                if (!ac) return;
                const now = ac.currentTime + delay;
                const osc = ac.createOscillator();
                const amp = ac.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(startFreq, now);
                if (endFreq && endFreq !== startFreq) {
                    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
                }
                amp.gain.setValueAtTime(Math.max(0.0001, gain * vol()), now);
                amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
                osc.connect(amp);
                amp.connect(ac.destination);
                osc.start(now);
                osc.stop(now + duration + 0.01);
            }

            applyVolume();

            return {
                unlock: ensureCtx,
                applyVolume,
                stopPreview() {
                    if (previewTimer) {
                        window.clearTimeout(previewTimer);
                        previewTimer = null;
                    }
                    if (sim.status !== "running" || !sim.bossSpawned || sim.bossDefeated) {
                        stopBossChannels();
                    }
                },
                previewBossTheme(themeKey) {
                    if (!store.audio.enabled) return;
                    startBossThemeChannel(themeKey);
                    if (previewTimer) window.clearTimeout(previewTimer);
                    previewTimer = window.setTimeout(() => {
                        previewTimer = null;
                        if (sim.status !== "running" || !sim.bossSpawned || sim.bossDefeated) {
                            stopBossChannels();
                        }
                    }, 12000);
                },
                playStageMusic() {
                    this.stopPreview();
                    stopBossChannels();
                    if (!store.audio.enabled || sim.status !== "running") {
                        store.audio.musicPlaying = false;
                        return;
                    }
                    applyVolume();
                    music.play()
                        .then(() => { store.audio.musicPlaying = true; })
                        .catch(() => { store.audio.musicPlaying = false; });
                },
                playBossMusic(themeKey) {
                    if (!store.audio.bossBgmEnabled) {
                        this.playStageMusic();
                        return;
                    }
                    if (!store.audio.enabled || sim.status !== "running") {
                        store.audio.bossBgmPlaying = false;
                        return;
                    }
                    const chosen = store.audio.bossThemeOverride !== "auto"
                        ? store.audio.bossThemeOverride
                        : themeKey;
                    startBossThemeChannel(chosen);
                },
                resumeActiveMusic() {
                    if (sim.status !== "running" || !store.audio.enabled) return;
                    const boss = sim.enemies.find((e) => e.isBoss);
                    if (boss && store.audio.bossBgmEnabled) {
                        this.playBossMusic(boss.theme);
                    } else {
                        this.playStageMusic();
                    }
                },
                pauseMusic() {
                    music.pause();
                    bossAudio.pause();
                    bossSynth.stop();
                    endingAudio.pause();
                    store.audio.musicPlaying = false;
                    store.audio.bossBgmPlaying = false;
                },
                playEndingMusic(isPreview = false) {
                    this.stopPreview();
                    music.pause();
                    bossAudio.pause();
                    bossSynth.stop();
                    victorySound.pause();
                    store.audio.bossBgmPlaying = false;
                    const meta = ENDING_TRACK_MAP[store.audio.endingTrack] || ENDING_TRACK_MAP.default;
                    if (currentEndingAudioSrc !== meta.source) {
                        endingAudio.pause();
                        endingAudio.src = meta.source;
                        endingAudio.load();
                        currentEndingAudioSrc = meta.source;
                    }
                    if (!store.audio.enabled) {
                        store.audio.musicPlaying = false;
                        return;
                    }
                    applyVolume();
                    try {
                        endingAudio.currentTime = 0;
                        endingAudio.play()
                            .then(() => {
                                store.audio.musicPlaying = true;
                                store.audio.bossBgmPlaying = true;
                                store.audio.activeBossThemeLabel = `${meta.label} (Ending)`;
                            })
                            .catch(() => {
                                store.audio.musicPlaying = false;
                            });
                    } catch {
                        // Ignore autoplay error
                    }
                    if (isPreview) {
                        if (previewTimer) window.clearTimeout(previewTimer);
                        previewTimer = window.setTimeout(() => {
                            previewTimer = null;
                            if (store.view !== "ending") {
                                this.stopEndingMusic();
                            }
                        }, 12000);
                    }
                },
                stopEndingMusic() {
                    endingAudio.pause();
                    try { endingAudio.currentTime = 0; } catch { /* ignore */ }
                    store.audio.musicPlaying = false;
                    store.audio.bossBgmPlaying = false;
                    store.audio.activeBossThemeLabel = "";
                },
                changeEndingTrack(key) {
                    if (!ENDING_TRACK_MAP[key]) return;
                    store.audio.endingTrack = key;
                    safeSet(STORAGE_KEYS.endingTrack, key);
                    const meta = ENDING_TRACK_MAP[key];
                    if (store.view === "ending") {
                        this.playEndingMusic(false);
                    } else if (store.audio.enabled) {
                        this.playEndingMusic(true);
                    }
                    announce(`第 100 关结尾曲已切换为：${meta.label}。`);
                },
                changeTrack(key) {
                    if (!TRACK_MAP[key] || key === store.audio.track) return;
                    store.audio.track = key;
                    safeSet(STORAGE_KEYS.music, key);
                    music.pause();
                    music.src = TRACK_MAP[key].source;
                    music.currentTime = 0;
                    music.load();
                    if (!(sim.bossSpawned && !sim.bossDefeated && store.audio.bossBgmEnabled)) {
                        this.playStageMusic();
                    }
                    announce(`道中背景音乐已切换为 ${TRACK_MAP[key].label}。`);
                },
                playExplosion(scale = 1) {
                    if (!store.audio.enabled || vol() <= 0) return;
                    const clip = explosionPool[explosionIdx];
                    explosionIdx = (explosionIdx + 1) % explosionPool.length;
                    clip.volume = clamp(0.45 * vol() * scale, 0, 1);
                    try {
                        clip.currentTime = 0;
                        clip.play().catch(() => {});
                    } catch {
                        // Ignore
                    }
                },
                playVictory() {
                    stopBossChannels();
                    if (!store.audio.enabled || vol() <= 0) return;
                    victorySound.volume = clamp(0.36 * vol(), 0, 1);
                    victorySound.currentTime = 0;
                    victorySound.play().catch(() => {});
                },
                stopVictory() {
                    victorySound.pause();
                    victorySound.currentTime = 0;
                },
                pauseAll() {
                    music.pause();
                    stopBossChannels();
                    endingAudio.pause();
                    victorySound.pause();
                    store.audio.musicPlaying = false;
                    for (const clip of explosionPool) clip.pause();
                },
                playShoot(tier = 1, isOverdrive = false, isRapid = false) {
                    const now = performance.now();
                    if (now - lastShootAt < (isRapid ? 64 : 50)) return;
                    lastShootAt = now;
                    tone({
                        type: isOverdrive ? "sawtooth" : "triangle",
                        startFreq: isOverdrive ? 760 : 620 + tier * 35,
                        endFreq: 210,
                        duration: 0.06,
                        gain: isRapid ? 0.04 : 0.058
                    });
                },
                playGraze() {
                    const now = performance.now();
                    if (now - lastGrazeAt < 40) return;
                    lastGrazeAt = now;
                    tone({ type: "sine", startFreq: 1680, endFreq: 2200, duration: 0.032, gain: 0.055 });
                },
                playArmorHit() {
                    const now = performance.now();
                    if (now - lastArmorAt < 45) return;
                    lastArmorAt = now;
                    tone({ type: "square", startFreq: 310, endFreq: 145, duration: 0.05, gain: 0.05 });
                },
                playDamage() {
                    tone({ type: "sawtooth", startFreq: 190, endFreq: 52, duration: 0.24, gain: 0.16 });
                    tone({ type: "triangle", startFreq: 110, endFreq: 38, duration: 0.28, gain: 0.14, delay: 0.04 });
                },
                playPowerup() {
                    tone({ type: "triangle", startFreq: 523, endFreq: 587, duration: 0.09, gain: 0.10, delay: 0 });
                    tone({ type: "triangle", startFreq: 659, endFreq: 784, duration: 0.09, gain: 0.10, delay: 0.065 });
                    tone({ type: "sine", startFreq: 1046, endFreq: 1175, duration: 0.15, gain: 0.11, delay: 0.13 });
                },
                playSpellDeclare() {
                    tone({ type: "sawtooth", startFreq: 330, endFreq: 990, duration: 0.28, gain: 0.11 });
                    tone({ type: "triangle", startFreq: 660, endFreq: 1320, duration: 0.34, gain: 0.09, delay: 0.07 });
                },
                playSpellBonus() {
                    [587, 784, 987, 1175, 1568].forEach((f, idx) => {
                        tone({ type: "sine", startFreq: f, endFreq: f * 1.01, duration: 0.14, gain: 0.095, delay: idx * 0.055 });
                    });
                },
                playMasterSpark() {
                    tone({ type: "sawtooth", startFreq: 160, endFreq: 520, duration: 0.18, gain: 0.16 });
                    tone({ type: "sawtooth", startFreq: 520, endFreq: 75, duration: 0.85, gain: 0.15, delay: 0.14 });
                    tone({ type: "triangle", startFreq: 880, endFreq: 220, duration: 0.7, gain: 0.10, delay: 0.1 });
                },
                playEmp() {
                    tone({ type: "sawtooth", startFreq: 480, endFreq: 48, duration: 0.45, gain: 0.14 });
                    tone({ type: "sine", startFreq: 960, endFreq: 160, duration: 0.35, gain: 0.10, delay: 0.05 });
                },
                playLevelUp() {
                    [523, 659, 784, 1046].forEach((freq, idx) => {
                        tone({ type: "triangle", startFreq: freq, endFreq: freq * 1.02, duration: 0.12, gain: 0.09, delay: idx * 0.06 });
                    });
                },
                playFreezeBullets() {
                    // Crystalline Cirno Perfect-Freeze shimmer
                    [1318, 1568, 2093, 1760].forEach((freq, idx) => {
                        tone({ type: "sine", startFreq: freq, endFreq: freq * 0.96, duration: 0.18, gain: 0.085, delay: idx * 0.045 });
                    });
                },
                playFreezeBoss() {
                    // Sakuya Time-Stop clock drop + ice lock
                    tone({ type: "sawtooth", startFreq: 680, endFreq: 95, duration: 0.36, gain: 0.13 });
                    tone({ type: "sine", startFreq: 1480, endFreq: 740, duration: 0.28, gain: 0.09, delay: 0.05 });
                    tone({ type: "triangle", startFreq: 1975, endFreq: 987, duration: 0.22, gain: 0.07, delay: 0.14 });
                },
                playSummon() {
                    tone({ type: "triangle", startFreq: 420, endFreq: 840, duration: 0.22, gain: 0.08 });
                }
            };
        })();

        // =====================================================================
        // Offscreen Sprite & Dynamic Hisoutensoku Asset Cache
        // =====================================================================
        const SpriteCache = (() => {
            const cache = {
                bgDefault: null,
                chapterBgs: {},
                spellBgs: {},
                sokuSprites: {},
                sokuSheets: {},
                player: null,
                aliens: {},
                bullets: {},
                danmaku: {},
                glows: {}
            };

            function makeCanvas(w, h) {
                const c = document.createElement("canvas");
                c.width = w;
                c.height = h;
                return c;
            }

            function buildCoverBg(image, darkenTop = 0.54, darkenMid = 0.34, darkenBot = 0.68) {
                const c = makeCanvas(WIDTH, HEIGHT);
                const cctx = c.getContext("2d");
                const imgRatio = image.naturalWidth / image.naturalHeight;
                const tgtRatio = WIDTH / HEIGHT;
                let sw = image.naturalWidth;
                let sh = image.naturalHeight;
                let sx = 0;
                let sy = 0;
                if (imgRatio > tgtRatio) {
                    sw = image.naturalHeight * tgtRatio;
                    sx = (image.naturalWidth - sw) / 2;
                } else {
                    sh = image.naturalWidth / tgtRatio;
                    sy = (image.naturalHeight - sh) / 2;
                }
                cctx.drawImage(image, sx, sy, sw, sh, 0, 0, WIDTH, HEIGHT);

                const shade = cctx.createLinearGradient(0, 0, 0, HEIGHT);
                shade.addColorStop(0, `rgba(3, 8, 20, ${darkenTop})`);
                shade.addColorStop(0.5, `rgba(3, 8, 20, ${darkenMid})`);
                shade.addColorStop(1, `rgba(3, 7, 18, ${darkenBot})`);
                cctx.fillStyle = shade;
                cctx.fillRect(0, 0, WIDTH, HEIGHT);
                return c;
            }

            function buildTintedAlien(image, tint, alpha) {
                const size = 220;
                const c = makeCanvas(size, size);
                const cctx = c.getContext("2d");
                cctx.drawImage(image, 0, 0, size, size);
                if (tint && alpha > 0) {
                    cctx.globalCompositeOperation = "source-atop";
                    cctx.fillStyle = tint;
                    cctx.globalAlpha = alpha;
                    cctx.fillRect(0, 0, size, size);
                    cctx.globalAlpha = 1;
                    cctx.globalCompositeOperation = "source-over";
                }
                return c;
            }

            function buildAliens(image) {
                cache.aliens.scout = buildTintedAlien(image, null, 0);
                cache.aliens.armored = buildTintedAlien(image, "#ff8b2b", 0.36);
                cache.aliens.raider = buildTintedAlien(image, "#38e8ff", 0.38);
                cache.aliens.elite = buildTintedAlien(image, "#c063ff", 0.42);
                cache.aliens.boss = buildTintedAlien(image, "#ff2e55", 0.44);
                cache.aliens.hit = buildTintedAlien(image, "#ffffff", 0.72);
            }

            function buildPlayerBullet(core, mid, outer, w = 34, h = 56) {
                const c = makeCanvas(w, h);
                const cctx = c.getContext("2d");
                const cx = w / 2;
                const cy = h / 2;
                const halo = cctx.createRadialGradient(cx, cy, 2, cx, cy, w * 0.48);
                halo.addColorStop(0, outer);
                halo.addColorStop(1, "rgba(0,0,0,0)");
                cctx.fillStyle = halo;
                cctx.fillRect(0, 0, w, h);

                const grad = cctx.createLinearGradient(0, cy + 16, 0, cy - 18);
                grad.addColorStop(0, "rgba(255,255,255,0)");
                grad.addColorStop(0.45, mid);
                grad.addColorStop(1, core);
                cctx.fillStyle = grad;
                roundedRect(cctx, cx - 3.6, cy - 17, 7.2, 34, 3.6);
                cctx.fill();
                return c;
            }

            function buildDanmakuSprite(shape, colorKey) {
                const pal = DANMAKU_COLORS[colorKey] || DANMAKU_COLORS.crimson;
                if (shape === "orb") {
                    const c = makeCanvas(32, 32);
                    const g = c.getContext("2d");
                    const rad = g.createRadialGradient(16, 16, 2, 16, 16, 15);
                    rad.addColorStop(0, "#ffffff");
                    rad.addColorStop(0.42, pal.main);
                    rad.addColorStop(0.75, pal.glow);
                    rad.addColorStop(1, "rgba(0,0,0,0)");
                    g.fillStyle = rad;
                    g.fillRect(0, 0, 32, 32);
                    g.fillStyle = "#ffffff";
                    g.beginPath();
                    g.arc(16, 16, 4.4, 0, Math.PI * 2);
                    g.fill();
                    return c;
                }
                if (shape === "bigOrb") {
                    const c = makeCanvas(56, 56);
                    const g = c.getContext("2d");
                    const rad = g.createRadialGradient(28, 28, 4, 28, 28, 27);
                    rad.addColorStop(0, "#ffffff");
                    rad.addColorStop(0.46, pal.main);
                    rad.addColorStop(0.78, pal.glow);
                    rad.addColorStop(1, "rgba(0,0,0,0)");
                    g.fillStyle = rad;
                    g.fillRect(0, 0, 56, 56);
                    g.fillStyle = "#ffffff";
                    g.beginPath();
                    g.arc(28, 28, 9.5, 0, Math.PI * 2);
                    g.fill();
                    return c;
                }
                if (shape === "needle") {
                    const c = makeCanvas(28, 42);
                    const g = c.getContext("2d");
                    const rad = g.createRadialGradient(14, 21, 2, 14, 21, 16);
                    rad.addColorStop(0, pal.glow);
                    rad.addColorStop(1, "rgba(0,0,0,0)");
                    g.fillStyle = rad;
                    g.fillRect(0, 0, 28, 42);
                    g.fillStyle = pal.main;
                    g.beginPath();
                    g.moveTo(14, 5);
                    g.quadraticCurveTo(20, 21, 14, 37);
                    g.quadraticCurveTo(8, 21, 14, 5);
                    g.fill();
                    g.fillStyle = "#ffffff";
                    g.beginPath();
                    g.moveTo(14, 9);
                    g.quadraticCurveTo(17, 21, 14, 32);
                    g.quadraticCurveTo(11, 21, 14, 9);
                    g.fill();
                    return c;
                }
                if (shape === "star") {
                    const c = makeCanvas(38, 38);
                    const g = c.getContext("2d");
                    const rad = g.createRadialGradient(19, 19, 2, 19, 19, 18);
                    rad.addColorStop(0, pal.glow);
                    rad.addColorStop(1, "rgba(0,0,0,0)");
                    g.fillStyle = rad;
                    g.fillRect(0, 0, 38, 38);
                    drawStarPath(g, 19, 19, 5, 13, 5.8);
                    g.fillStyle = pal.main;
                    g.fill();
                    drawStarPath(g, 19, 19, 5, 7.2, 3.2);
                    g.fillStyle = "#ffffff";
                    g.fill();
                    return c;
                }
                const c = makeCanvas(28, 36);
                const g = c.getContext("2d");
                const rad = g.createRadialGradient(14, 18, 2, 14, 18, 16);
                rad.addColorStop(0, pal.glow);
                rad.addColorStop(1, "rgba(0,0,0,0)");
                g.fillStyle = rad;
                g.fillRect(0, 0, 28, 36);
                g.fillStyle = pal.main;
                roundedRect(g, 7, 6, 14, 24, 3);
                g.fill();
                g.fillStyle = "#ffffff";
                roundedRect(g, 9.5, 9, 9, 18, 2);
                g.fill();
                return c;
            }

            function buildGlow(color) {
                const c = makeCanvas(40, 40);
                const cctx = c.getContext("2d");
                const g = cctx.createRadialGradient(20, 20, 1, 20, 20, 20);
                g.addColorStop(0, "#ffffff");
                g.addColorStop(0.32, color);
                g.addColorStop(1, "rgba(0,0,0,0)");
                cctx.fillStyle = g;
                cctx.fillRect(0, 0, 40, 40);
                return c;
            }

            cache.bullets.normal = buildPlayerBullet("#ffffff", "#38e8ff", "rgba(56, 232, 255, 0.56)");
            cache.bullets.rapid = buildPlayerBullet("#ffffff", "#b88cff", "rgba(184, 140, 255, 0.58)");
            cache.bullets.overdrive = buildPlayerBullet("#fffef0", "#ffb84d", "rgba(255, 138, 51, 0.65)", 38, 60);
            cache.bullets.crimson = buildPlayerBullet("#ffffff", "#ff4d6d", "rgba(255, 77, 109, 0.60)");
            cache.bullets.emerald = buildPlayerBullet("#ffffff", "#4ade80", "rgba(74, 222, 128, 0.60)");
            cache.bullets.violet = buildPlayerBullet("#ffffff", "#c084fc", "rgba(192, 132, 252, 0.62)");
            cache.bullets.magenta = buildPlayerBullet("#ffffff", "#f472b6", "rgba(244, 114, 182, 0.62)");

            for (const col of ["#38e8ff", "#ff9d3f", "#ffffff", "#ff4d6d", "#b88cff", "#ffd466", "#4ade80", "#e879f9"]) {
                cache.glows[col] = buildGlow(col);
            }

            function load(src, fn) {
                const img = new Image();
                img.addEventListener("load", () => {
                    if (img.naturalWidth > 0) fn(img);
                });
                img.src = src;
            }

            load("assets/battlefield.png", (img) => { cache.bgDefault = buildCoverBg(img, 0.58, 0.24, 0.68); });
            load("assets/player.png", (img) => {
                const c = makeCanvas(164, 164);
                c.getContext("2d").drawImage(img, 0, 0, 164, 164);
                cache.player = c;
            });
            load("assets/alien.png", buildAliens);

            return {
                cache,
                getChapterBg(path) {
                    if (!path) return cache.bgDefault;
                    const entry = cache.chapterBgs[path];
                    if (entry === undefined) {
                        cache.chapterBgs[path] = null;
                        load(path, (img) => {
                            cache.chapterBgs[path] = buildCoverBg(img, 0.54, 0.42, 0.72);
                        });
                        return cache.bgDefault;
                    }
                    return entry || cache.bgDefault;
                },
                getSpellBg(path) {
                    if (!path) return null;
                    const entry = cache.spellBgs[path];
                    if (entry === undefined) {
                        cache.spellBgs[path] = null;
                        load(path, (img) => {
                            cache.spellBgs[path] = img;
                        });
                        return null;
                    }
                    return entry;
                },
                getSokuSprite(path) {
                    if (!path) return null;
                    const entry = cache.sokuSprites[path];
                    if (entry === undefined) {
                        cache.sokuSprites[path] = null;
                        load(path, (img) => {
                            cache.sokuSprites[path] = img;
                        });
                        return null;
                    }
                    return entry;
                },
                getSokuSheet(charKey) {
                    const animMeta = window.SokuAnims?.[charKey];
                    if (!animMeta) return null;
                    const entry = cache.sokuSheets[charKey];
                    if (entry === undefined) {
                        cache.sokuSheets[charKey] = null;
                        load(animMeta.sheet, (img) => {
                            cache.sokuSheets[charKey] = img;
                        });
                        return null;
                    }
                    return entry;
                },
                getGlow(color) {
                    if (!cache.glows[color]) cache.glows[color] = buildGlow(color);
                    return cache.glows[color];
                },
                getDanmaku(shape, colorKey) {
                    const k = `${shape}:${colorKey}`;
                    if (!cache.danmaku[k]) {
                        cache.danmaku[k] = buildDanmakuSprite(shape, colorKey);
                    }
                    return cache.danmaku[k];
                }
            };
        })();

        // =====================================================================
        // Stars & Input
        // =====================================================================
        const stars = Array.from({ length: 72 }, (_, idx) => {
            const layer = idx % 3;
            return {
                x: Math.random() * WIDTH,
                y: Math.random() * HEIGHT,
                radius: layer === 0 ? 0.8 : layer === 1 ? 1.25 : 1.8,
                speedY: layer === 0 ? 18 : layer === 1 ? 42 : 76,
                phase: Math.random() * Math.PI * 2,
                twinkle: Math.random() * 1.6 + 0.6,
                tint: layer === 2 ? "255, 226, 185" : "190, 234, 255"
            };
        });

        const input = {
            keys: new Set(),
            touchLeft: false,
            touchRight: false,
            touchUp: false,
            touchDown: false,
            touchFire: false,
            touchFocus: false,
            pointerActive: false,
            pointerId: null,
            pointerX: WIDTH / 2,
            pointerY: HEIGHT - 84
        };

        function resetInput() {
            input.keys.clear();
            input.touchLeft = false;
            input.touchRight = false;
            input.touchUp = false;
            input.touchDown = false;
            input.touchFire = false;
            input.touchFocus = false;
            input.pointerActive = false;
            input.pointerId = null;
        }

        // =====================================================================
        // Simulation State & Reactive Bridge
        // =====================================================================
        let sim = createSimState("ready");

        function createSimState(status, options = {}) {
            const mode = options.mode || null;
            const activeLevels = getActiveLevels();
            const campaignLevel = clamp(options.campaignLevel || 1, 1, activeLevels.length);
            const campaign = activeLevels[campaignLevel - 1];
            const diff = getDiff();
            const c = store.cheats;
            const anyCheat = c.invincible || c.rapidFire || c.autoFire || c.maxWeapon || c.infiniteBombs;

            // Pre-warm chapter background & animated sprite sheets (only when not pure classic)
            if (mode === "campaign" && !isClassic()) {
                SpriteCache.getChapterBg(campaign.bg);
                SpriteCache.getSpellBg(campaign.spellBg);
                SpriteCache.getSokuSheet(campaign.boss.charKey);
                SpriteCache.getSokuSprite(campaign.boss.sprite);
            }
            const fighter = getFighter();
            if (fighter.key !== "rocket") {
                SpriteCache.getSokuSheet(fighter.key);
                SpriteCache.getSokuSprite(fighter.sprite);
            }

            const resolveStageBg = () => {
                if (store.themeMode === "classic") return null; // Classic Mars Sci-Fi Battlefield
                if (store.themeMode === "touhou") return mode === "campaign" ? campaign.bg : CHAPTERS[0].bg;
                // Dual-Theme Fusion: Classic Mars Battlefield on odd stages & Survival start, Gensokyo on even stages!
                if (mode === "campaign") return campaignLevel % 2 === 0 ? campaign.bg : null;
                return null;
            };

            return {
                status,
                mode,
                difficulty: diff.key,
                bgPath: resolveStageBg(),
                spellBgPath: mode === "campaign" ? campaign.spellBg : null,
                score: options.score || 0,
                lives: diff.lives,
                maxLives: diff.lives,
                bombs: diff.bombs,
                power: mode === "campaign" ? Math.min(3.0, 1.0 + Math.floor((campaignLevel - 1) / 10) * 0.25) : 1.0,
                lifePieces: 0,
                bombPieces: 0,
                absorberCount: 0,
                laserTickCooldown: 0,
                homingCooldown: 0,
                graze: 0,
                grazeMeter: 0,
                level: mode === "campaign" ? campaignLevel : 1,
                combo: 0,
                maxCombo: 0,
                shotsFired: 0,
                shotsHit: 0,
                kills: 0,
                elapsed: 0,
                spawnTimer: CONFIG.initialSpawnDelay,
                fireCooldown: 0,
                damageCooldown: 0,
                screenShake: 0,
                hitFlash: 0,
                flashColor: "255, 120, 80",
                cheatUsed: Boolean(options.cheatUsed || anyCheat),
                campaignLevel,
                campaignKills: 0,
                campaignTarget: campaign.target,
                levelStartScore: options.levelStartScore || 0,
                bossSpawned: false,
                bossDefeated: false,
                nextSurvivalBossLevel: 4,
                spellFailed: false,
                spellBonusScore: 0,
                masterSpark: null,
                buffs: {
                    overdrive: 0,
                    doubleScore: 0,
                    barrier: 0,
                    freezeBullets: 0,
                    freezeBoss: 0,
                    laserCannon: 0,
                    homing: 0,
                    invincible: 0,
                    eraseShield: 0,
                    reflect: 0,
                    deflect: 0,
                    timeStop: 0,
                    absorber: 0,
                    slowMo: 0
                },
                banner: null,
                player: {
                    x: WIDTH / 2,
                    y: HEIGHT - 84,
                    vx: 0,
                    vy: 0,
                    tilt: 0,
                    recoil: 0,
                    focused: false,
                    animState: "idle",
                    animTime: 0,
                    animLock: 0,
                    facing: 1,
                    width: 82,
                    height: 82,
                    invulnerable: 0
                },
                bullets: [],
                enemyBullets: [],
                lasers: [],
                enemies: [],
                powerups: [],
                particles: [],
                rings: [],
                floatingTexts: []
            };
        }

        function getEffectiveWeaponTier() {
            if (store.cheats.maxWeapon) return 4;
            const powerTier = Math.max(1, Math.min(4, Math.floor(sim.power)));
            const levelBase = getBaseWeaponTier(sim.mode === "campaign" ? sim.campaignLevel : sim.level);
            const tier = Math.max(powerTier, levelBase);
            return Math.min(4, tier + (sim.buffs.overdrive > 0 ? 1 : 0));
        }

        function getCampaignConfig() {
            return getActiveLevels()[sim.campaignLevel - 1];
        }

        function syncStoreHud() {
            const hud = store.hud;
            const boss = sim.enemies.find((e) => e.isBoss);
            hud.status = sim.status;
            hud.mode = sim.mode;
            hud.difficulty = sim.difficulty;
            hud.score = sim.score;
            hud.lives = sim.lives;
            hud.maxLives = sim.maxLives;
            hud.bombs = sim.bombs;
            hud.power = Number(sim.power.toFixed(2));
            hud.lifePieces = sim.lifePieces;
            hud.bombPieces = sim.bombPieces;
            hud.absorberCount = sim.absorberCount;
            hud.graze = sim.graze;
            hud.level = sim.level;
            hud.weaponTier = getEffectiveWeaponTier();
            hud.combo = sim.combo;
            hud.maxCombo = sim.maxCombo;
            hud.campaignLevel = sim.campaignLevel;
            hud.campaignKills = sim.campaignKills;
            hud.campaignTarget = sim.campaignTarget;
            hud.bossActive = Boolean(boss);
            hud.focused = sim.player.focused;
            hud.cheatUsed = sim.cheatUsed;
            hud.overdrive = sim.buffs.overdrive;
            hud.doubleScore = sim.buffs.doubleScore;
            hud.barrier = sim.buffs.barrier;
            hud.freezeBullets = sim.buffs.freezeBullets;
            hud.freezeBoss = sim.buffs.freezeBoss;
            hud.laserCannon = sim.buffs.laserCannon;
            hud.homing = sim.buffs.homing;
            hud.invincible = sim.buffs.invincible;
            hud.eraseShield = sim.buffs.eraseShield;
            hud.reflect = sim.buffs.reflect;
            hud.deflect = sim.buffs.deflect;
            hud.timeStop = sim.buffs.timeStop;
            hud.absorber = sim.buffs.absorber;
            hud.slowMo = sim.buffs.slowMo;
            hud.elapsed = sim.elapsed;
            hud.shotsFired = sim.shotsFired;
            hud.shotsHit = sim.shotsHit;

            if (boss) {
                const spell = boss.spells[boss.phaseIndex];
                const nextSpell = boss.spells[boss.phaseIndex + 1] || null;
                hud.activeSpell = {
                    bossName: boss.name,
                    bossTitle: boss.title,
                    spellName: spell.name,
                    phase: boss.phaseIndex + 1,
                    totalPhases: boss.spells.length,
                    remainingBars: boss.spells.length - boss.phaseIndex,
                    hp: Math.max(0, Math.ceil(boss.hp)),
                    maxHp: boss.maxHp,
                    barColor: spell.barColor || boss.magicColor,
                    nextBarColor: nextSpell ? (nextSpell.barColor || "rgba(255,255,255,0.16)") : null,
                    frozen: boss.frozenTimer > 0,
                    frozenTimer: boss.frozenTimer || 0,
                    bonus: sim.spellFailed ? 0 : Math.max(0, Math.round(sim.spellBonusScore)),
                    failed: sim.spellFailed,
                    color: boss.magicColor
                };
            } else {
                hud.activeSpell = null;
            }
        }

        function showBanner(eyebrow, title, accent = "#38e8ff", duration = 2.4) {
            sim.banner = { eyebrow, title, accent, age: 0, duration };
        }

        // =====================================================================
        // Public Flow Commands
        // =====================================================================
        function beginGame(mode, campaignLevel = 1, startingScore = 0, inheritedCheat = false) {
            AudioEngine.unlock();
            sim = createSimState("running", {
                mode,
                campaignLevel,
                score: startingScore,
                levelStartScore: startingScore,
                cheatUsed: inheritedCheat
            });
            resetInput();
            AudioEngine.stopVictory();
            store.view = "playing";
            store.cheatOpen = false;
            store.musicOpen = false;
            store.result = null;
            store.hud.cutin = null;
            previousTime = performance.now();
            canvas?.focus({ preventScroll: true });
            syncStoreHud();
            AudioEngine.playStageMusic();

            const diff = getDiff();
            if (mode === "campaign") {
                const cfg = getCampaignConfig();
                showBanner(
                    `STAGE ${String(campaignLevel).padStart(2, "0")}/100 · ${diff.en} · ${cfg.chapterName}`,
                    cfg.name,
                    cfg.chapterColor,
                    2.5
                );
                announce(`第 ${campaignLevel} 关，${cfg.name}，难度${diff.label}。`);
            } else {
                showBanner(
                    `SURVIVAL MODE · ${diff.en}`,
                    isClassic() ? "火星无限防线" : "幻想乡无限防线",
                    diff.color,
                    2.1
                );
                announce(`生存模式开始，难度${diff.label}。`);
            }
        }

        function startSurvival() {
            beginGame("survival", 1, 0, false);
        }

        function startCampaign(level = store.selectedLevel, startingScore = 0, inheritedCheat = false) {
            const safeLevel = clamp(level, 1, CAMPAIGN_LEVELS.length);
            store.selectedLevel = safeLevel;
            store.selectedChapter = Math.ceil(safeLevel / 10);
            beginGame("campaign", safeLevel, startingScore, inheritedCheat);
        }

        function restartCurrentTask() {
            if (sim.mode === "campaign") {
                startCampaign(sim.campaignLevel, sim.levelStartScore, false);
            } else {
                startSurvival();
            }
        }

        function showMainMenu() {
            AudioEngine.pauseMusic();
            AudioEngine.stopVictory();
            resetInput();
            store.cheatOpen = false;
            store.musicOpen = false;
            store.hud.cutin = null;
            sim = createSimState("ready");
            store.view = "menu";
            store.result = null;
            syncStoreHud();
        }

        function openCampaignSelect() {
            AudioEngine.pauseMusic();
            AudioEngine.stopVictory();
            resetInput();
            store.cheatOpen = false;
            store.musicOpen = false;
            store.hud.cutin = null;
            store.selectedLevel = clamp(store.selectedLevel, 1, store.progress.unlockedLevel);
            store.selectedChapter = Math.ceil(store.selectedLevel / 10);
            store.view = "campaignSelect";
            syncStoreHud();
        }

        function pauseGame() {
            if (sim.status !== "running") return;
            sim.status = "paused";
            resetInput();
            AudioEngine.pauseMusic();
            store.cheatOpen = false;
            store.view = "paused";
            syncStoreHud();
            announce("游戏已暂停。");
        }

        function resumeGame() {
            if (sim.status !== "paused") return;
            sim.status = "running";
            store.view = "playing";
            previousTime = performance.now();
            canvas?.focus({ preventScroll: true });
            syncStoreHud();
            AudioEngine.resumeActiveMusic();
            announce("继续任务。");
        }

        function togglePause() {
            if (sim.status === "running") pauseGame();
            else if (sim.status === "paused") resumeGame();
        }

        function buildResultSnapshot(extra = {}) {
            const accuracy = sim.shotsFired > 0
                ? `${Math.min(100, Math.round((sim.shotsHit / sim.shotsFired) * 100))}%`
                : "—";
            const mins = Math.floor(sim.elapsed / 60);
            const secs = Math.floor(sim.elapsed % 60);
            const activeLevels = getActiveLevels();
            const cfg = sim.mode === "campaign" ? getCampaignConfig() : null;
            return {
                mode: sim.mode,
                difficultyLabel: getDiff().label,
                difficultyEn: getDiff().en,
                level: sim.mode === "campaign" ? sim.campaignLevel : sim.level,
                levelName: cfg ? cfg.name : "",
                bossName: cfg ? cfg.boss.name : "",
                bossCutin: cfg ? cfg.boss.cutin : null,
                nextLevelName: cfg && sim.campaignLevel < activeLevels.length
                    ? activeLevels[sim.campaignLevel].name
                    : "",
                score: sim.score,
                levelStartScore: sim.levelStartScore,
                maxCombo: sim.maxCombo,
                graze: sim.graze,
                accuracy,
                timeStr: `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`,
                kills: sim.campaignKills,
                target: sim.campaignTarget,
                cheatUsed: sim.cheatUsed,
                ...extra
            };
        }

        function endGame() {
            sim.status = "over";
            resetInput();
            AudioEngine.pauseMusic();
            store.cheatOpen = false;
            store.hud.cutin = null;
            if (!sim.cheatUsed) {
                saveBestForMode(sim.mode, sim.score);
            }
            store.result = buildResultSnapshot({ outcome: "defeat", stars: 0, isFinalLevel: false });
            store.view = "result";
            syncStoreHud();
            announce(sim.mode === "campaign" ? `第 ${sim.campaignLevel} 关挑战失败。` : `生存模式结束，得分 ${sim.score}。`);
        }

        function completeCampaignLevel() {
            if (sim.status !== "running" || sim.mode !== "campaign") return;
            sim.status = "levelComplete";
            resetInput();
            AudioEngine.pauseMusic();
            store.cheatOpen = false;
            store.hud.cutin = null;

            const ratio = sim.lives / Math.max(1, sim.maxLives);
            const stars = ratio >= 0.99 ? 3 : ratio >= 0.5 ? 2 : 1;
            saveCampaignClear(sim.campaignLevel, stars);
            if (!sim.cheatUsed) {
                saveBestForMode("campaign", sim.score);
            }
            AudioEngine.playVictory();

            const isFinalLevel = sim.campaignLevel === CAMPAIGN_LEVELS.length;
            if (!isFinalLevel) {
                store.selectedLevel = sim.campaignLevel + 1;
                store.selectedChapter = Math.ceil(store.selectedLevel / 10);
            }
            store.result = buildResultSnapshot({
                outcome: "victory",
                stars,
                isFinalLevel,
                fighterName: getFighter().name
            });

            if (isFinalLevel) {
                // Stage 100 Grand Finale: Play Hisoutensoku Ending BGM + Slow Fade to Black + Credits!
                AudioEngine.playEndingMusic();
                store.view = "ending";
                syncStoreHud();
                announce("一百关全部通关！正在播放通关结局与制作人员名单，按 ESC 可跳过并弹出过关提示。");
            } else {
                AudioEngine.playVictory();
                store.view = "result";
                syncStoreHud();
                announce(`第 ${sim.campaignLevel} 关胜利，获得 ${stars} 星评价。`);
            }
        }

        function finishEndingSequence() {
            if (store.view !== "ending") return;
            AudioEngine.stopEndingMusic();
            AudioEngine.playVictory();
            store.view = "result";
            syncStoreHud();
            announce("一百关全部通关！幻想银河全面告捷！");
        }

        // =====================================================================
        // Touhou Boss Spawning & 8 Iconic Danmaku Pattern Executors
        // =====================================================================
        function spawnDanmaku({
            x, y, angle, speed, shape = "orb", color = "crimson",
            radius = null, angularVel = 0,
            freezeAt = 0, resumeAt = 0, reaimAfterFreeze = false,
            splitAt = 0, splitCount = 10, splitColor = "gold",
            waveAmp = 0, waveFreq = 0,
            skipNearPlayer = false
        }) {
            const diff = getDiff();
            const maxCap = diff.key === "easy" ? 260 : diff.key === "normal" ? 340 : diff.key === "hard" ? 410 : 470;
            if (sim.enemyBullets.length >= maxCap) return;
            // Fair Touhou spawn guard: never materialize a surprise bullet directly on top of the player
            if (skipNearPlayer && Math.hypot(x - sim.player.x, y - sim.player.y) < 92) return;

            const spd = clamp(speed * diff.bulletSpeed, 90, 420);
            // In pure classic mode, replace Touhou talisman/star shapes with sci-fi laser/plasma shapes
            const finalShape = isClassic()
                ? (shape === "amulet" ? "needle" : shape === "star" ? "orb" : shape)
                : shape;
            const defaultR = finalShape === "bigOrb" ? 13 : finalShape === "star" ? 7 : finalShape === "needle" ? 5.5 : 6.5;
            const isFrozenNow = sim.buffs.freezeBullets > 0;
            sim.enemyBullets.push({
                x, y, angle,
                speed: spd,
                vx: isFrozenNow ? randomBetween(-14, 14) : Math.cos(angle) * spd,
                vy: isFrozenNow ? randomBetween(46, 72) : Math.sin(angle) * spd,
                shape: finalShape,
                color: isFrozenNow ? "white" : color,
                radius: radius || defaultR,
                angularVel: isFrozenNow ? 0 : angularVel,
                freezeAt: isFrozenNow ? 0 : freezeAt,
                resumeAt: isFrozenNow ? 0 : resumeAt,
                reaimAfterFreeze: isFrozenNow ? false : reaimAfterFreeze,
                resumed: isFrozenNow,
                splitAt: isFrozenNow ? 0 : splitAt,
                splitCount, splitColor,
                waveAmp: isFrozenNow ? 0 : waveAmp,
                waveFreq,
                frozen: isFrozenNow,
                deflected: false,
                spin: Math.random() * Math.PI * 2,
                grazed: false,
                age: 0
            });
        }

        function spawnEnemyLaser({ x, y, angle, color = "cyan", warnDuration = 1.15, activeDuration = 0.72, width = 16 }) {
            if (sim.lasers.length >= 12) return;
            sim.lasers.push({
                x, y, angle,
                color: DANMAKU_COLORS[color]?.main || color || "#38e8ff",
                warnDuration,
                activeDuration,
                width,
                age: 0,
                grazed: false
            });
        }

        function cancelAllEnemyBullets(awardScore = true) {
            const count = sim.enemyBullets.length + sim.lasers.length;
            if (count === 0) return;
            let totalBonus = 0;
            for (const b of sim.enemyBullets) {
                if (sim.particles.length < 300) {
                    sim.particles.push({
                        x: b.x, y: b.y,
                        vx: randomBetween(-55, 55),
                        vy: randomBetween(-90, -20),
                        size: 11,
                        life: 0.36,
                        maxLife: 0.36,
                        color: "#ffd466"
                    });
                }
                if (awardScore) totalBonus += 25;
            }
            sim.enemyBullets = [];
            sim.lasers = [];
            if (awardScore && totalBonus > 0) {
                const gained = addScore(totalBonus);
                addFloatingText(WIDTH / 2, HEIGHT * 0.44, `消弹奖励 +${gained}`, "#ffd466", 20);
            }
        }

        function spawnBoss(bossCfg) {
            sim.bossSpawned = true;
            const diff = getDiff();
            const firstSpell = bossCfg.spells[0];
            const firstHp = Math.max(14, Math.round(firstSpell.hp * diff.bossHp));

            sim.spellFailed = false;
            sim.spellBonusScore = firstSpell.bonus * diff.scoreMult;
            if (bossCfg.spellBg) {
                sim.spellBgPath = bossCfg.spellBg;
                SpriteCache.getSpellBg(bossCfg.spellBg);
            }
            if (bossCfg.sprite) {
                SpriteCache.getSokuSprite(bossCfg.sprite);
            }
            if (bossCfg.charKey) {
                SpriteCache.getSokuSheet(bossCfg.charKey);
            }

            AudioEngine.playSpellDeclare();
            AudioEngine.playBossMusic(bossCfg.theme);

            if (!isClassic() && bossCfg.cutin) {
                triggerCutIn({
                    side: "right",
                    image: bossCfg.cutin,
                    name: bossCfg.name,
                    title: bossCfg.title,
                    spellName: firstSpell.name,
                    color: bossCfg.magicColor,
                    duration: 2400
                });
            } else {
                showBanner(
                    `WARNING · ${bossCfg.title}`,
                    `${bossCfg.name} — ${firstSpell.name}`,
                    bossCfg.magicColor,
                    2.4
                );
            }

            announce(isClassic()
                ? `警报！外星领主 ${bossCfg.name} 登场！`
                : `领主 ${bossCfg.name} 登场！符卡宣言：${firstSpell.name}！`);

            sim.enemies.push({
                type: "boss",
                charKey: bossCfg.charKey,
                spritePath: bossCfg.sprite,
                cutinPath: bossCfg.cutin,
                name: bossCfg.name,
                title: bossCfg.title,
                theme: bossCfg.theme,
                magicColor: bossCfg.magicColor,
                isBoss: true,
                spells: bossCfg.spells,
                phaseIndex: 0,
                baseX: WIDTH / 2,
                x: WIDTH / 2,
                prevX: WIDTH / 2,
                y: -115,
                targetY: 232,
                entered: false,
                radius: bossCfg.charKey === "namazu" ? 74 : 66,
                hp: firstHp,
                maxHp: firstHp,
                points: 1500,
                speed: 185,
                drift: WIDTH * 0.30,
                frequency: 0.68,
                phase: 0,
                rotation: 0,
                rotationSpeed: 0,
                hitFlash: 0,
                frozenTimer: 0,
                animState: "spell",
                animTime: 0,
                animLock: 1.25,
                facing: -1,
                fireTimer: 1.15,
                summonTimer: 6.2,
                patternTick: 0,
                droppedHalf: false
            });
            syncStoreHud();
        }

        function setBossAnim(boss, nextState, lockDuration = 0) {
            if (!boss) return;
            if (boss.animState !== nextState) {
                boss.animState = nextState;
                boss.animTime = 0;
            }
            if (lockDuration > 0) {
                boss.animLock = Math.max(boss.animLock, lockDuration);
            }
        }

        function setPlayerAnim(nextState, lockDuration = 0) {
            const p = sim.player;
            if (p.animState !== nextState) {
                p.animState = nextState;
                p.animTime = 0;
            }
            if (lockDuration > 0) {
                p.animLock = Math.max(p.animLock, lockDuration);
            }
        }

        function summonBossMinions(boss) {
            const activeMinions = sim.enemies.filter((e) => !e.isBoss).length;
            if (activeMinions >= 4) return;

            const isCampaign = sim.mode === "campaign";
            const lvl = isCampaign ? sim.campaignLevel : sim.level;
            const count = Math.min(4 - activeMinions, lvl >= 45 ? 3 : 2);
            const diff = getDiff();

            AudioEngine.playSummon();
            setBossAnim(boss, "spell", 0.85);
            addFloatingText(boss.x, boss.y - boss.radius - 14, isClassic() ? "召唤护卫!" : "召唤眷属!", boss.magicColor || "#38e8ff", 17);

            for (let i = 0; i < count; i += 1) {
                const offsetX = count === 1 ? 0 : (i - (count - 1) / 2) * 140;
                const sx = clamp(boss.x + offsetX, 64, WIDTH - 64);
                const sy = clamp(boss.y + 38, 120, 340);
                const type = lvl >= 30 && i === 1 ? "raider" : "scout";
                const radius = type === "raider" ? 31 : 36;
                const hp = lvl >= 55 ? 2 : 1;

                createRing(sx, sy, boss.magicColor || "#b88cff", 56, 0.36);
                createExplosion(sx, sy, boss.magicColor || "#b88cff", 10);

                sim.enemies.push({
                    type,
                    isBoss: false,
                    summoned: true,
                    baseX: sx,
                    x: sx,
                    y: sy,
                    radius,
                    hp,
                    maxHp: hp,
                    points: 160,
                    speed: (118 + Math.min(95, lvl * 1.1)) * diff.enemySpeed,
                    drift: randomBetween(24, 58),
                    frequency: randomBetween(1.1, 1.8),
                    phase: Math.random() * Math.PI * 2,
                    rotation: 0,
                    rotationSpeed: randomBetween(-0.4, 0.4),
                    hitFlash: 0,
                    frozenTimer: 0,
                    fireTimer: 0,
                    fireInterval: 0
                });
            }
        }

        function advanceBossPhase(boss) {
            const diff = getDiff();
            if (!sim.spellFailed) {
                const bonus = Math.round(sim.spellBonusScore);
                addScore(bonus);
                AudioEngine.playSpellBonus();
                addFloatingText(boss.x, boss.y - 60, isClassic() ? `无伤阶段奖励 +${bonus}!` : `GET SPELL BONUS +${bonus}!`, "#ffd466", 22);
            }

            cancelAllEnemyBullets(true);
            createRing(boss.x, boss.y, boss.magicColor, 260, 0.55);
            createExplosion(boss.x, boss.y, boss.magicColor, 36);

            boss.phaseIndex += 1;
            const nextSpell = boss.spells[boss.phaseIndex];
            const nextHp = Math.max(16, Math.round(nextSpell.hp * diff.bossHp));
            boss.hp = nextHp;
            boss.maxHp = nextHp;
            boss.fireTimer = 1.1;
            boss.patternTick = 0;
            boss.droppedHalf = false;
            boss.animLock = 0;
            setBossAnim(boss, "spell", 1.2);

            sim.spellFailed = false;
            sim.spellBonusScore = nextSpell.bonus * diff.scoreMult;

            AudioEngine.playSpellDeclare();
            maybeDropPowerup(boss);
            if (!isClassic() && boss.cutinPath) {
                triggerCutIn({
                    side: "right",
                    image: boss.cutinPath,
                    name: boss.name,
                    title: `SPELL CARD ${boss.phaseIndex + 1}/${boss.spells.length}`,
                    spellName: nextSpell.name,
                    color: boss.magicColor,
                    duration: 2100
                });
            } else {
                showBanner(
                    `PHASE ${boss.phaseIndex + 1}/${boss.spells.length}`,
                    nextSpell.name,
                    boss.magicColor,
                    2.0
                );
            }
            announce(isClassic() ? `${boss.name} 进入新阶段：${nextSpell.name}！` : `${boss.name} 展开新符卡：${nextSpell.name}！`);
            syncStoreHud();
        }

        function executeDanmakuPattern(boss, pattern, palette, tick) {
            const diff = getDiff();
            const d = diff.density;
            const c1 = palette[0] || "crimson";
            const c2 = palette[1] || "cyan";
            const c3 = palette[2] || "gold";
            const aim = Math.atan2(sim.player.y - boss.y, sim.player.x - boss.x);
            const lvlScale = sim.mode === "campaign" ? sim.campaignLevel / 100 : Math.min(1, sim.level / 40);

            if (pattern === "spiral") {
                const arms = Math.max(4, Math.round((5 + lvlScale * 4) * d));
                const baseAngle = tick * 0.34;
                const dir = tick % 2 === 0 ? 1 : -1;
                for (let i = 0; i < arms; i += 1) {
                    const a = baseAngle * dir + (Math.PI * 2 * i) / arms;
                    spawnDanmaku({
                        x: boss.x, y: boss.y, angle: a,
                        speed: 205 + lvlScale * 65,
                        shape: tick % 2 === 0 ? "orb" : "needle",
                        color: tick % 2 === 0 ? c1 : c2
                    });
                }
                return;
            }

            if (pattern === "aimedFan") {
                const ways = Math.max(3, Math.round((4 + lvlScale * 4) * d)) | 1;
                const step = 0.17;
                const start = -((ways - 1) * step) / 2;
                for (let i = 0; i < ways; i += 1) {
                    spawnDanmaku({
                        x: boss.x, y: boss.y + 20,
                        angle: aim + start + i * step,
                        speed: 255 + lvlScale * 60,
                        shape: "amulet",
                        color: c1
                    });
                }
                if (tick % 2 === 1) {
                    const ringN = Math.max(8, Math.round((10 + lvlScale * 8) * d));
                    for (let i = 0; i < ringN; i += 1) {
                        spawnDanmaku({
                            x: boss.x, y: boss.y,
                            angle: (Math.PI * 2 * i) / ringN + tick * 0.2,
                            speed: 185 + lvlScale * 40,
                            shape: "orb",
                            color: c2
                        });
                    }
                }
                return;
            }

            if (pattern === "starburst") {
                const count = Math.max(6, Math.round((8 + lvlScale * 7) * d));
                const offset = tick * 0.42;
                for (let i = 0; i < count; i += 1) {
                    const a = offset + (Math.PI * 2 * i) / count;
                    spawnDanmaku({
                        x: boss.x, y: boss.y, angle: a,
                        speed: 195 + (i % 3) * 32 + lvlScale * 45,
                        shape: "star",
                        color: i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3,
                        angularVel: (tick % 2 === 0 ? 1 : -1) * 0.16
                    });
                }
                return;
            }

            if (pattern === "curvingLotus") {
                const petals = Math.max(6, Math.round((8 + lvlScale * 6) * d));
                const curveDir = tick % 2 === 0 ? 1 : -1;
                for (let i = 0; i < petals; i += 1) {
                    const a = (Math.PI * 2 * i) / petals + tick * 0.15;
                    spawnDanmaku({
                        x: boss.x, y: boss.y, angle: a,
                        speed: 215 + lvlScale * 45,
                        shape: "amulet",
                        color: curveDir > 0 ? c1 : c2,
                        angularVel: curveDir * (0.48 + lvlScale * 0.22)
                    });
                }
                return;
            }

            if (pattern === "knifeFreeze") {
                const blades = Math.max(5, Math.round((6 + lvlScale * 5) * d));
                for (let i = 0; i < blades; i += 1) {
                    const spread = -1.15 + (2.3 * i) / Math.max(1, blades - 1);
                    spawnDanmaku({
                        x: boss.x, y: boss.y + 10,
                        angle: Math.PI / 2 + spread,
                        speed: 250 + lvlScale * 50,
                        shape: "needle",
                        color: i % 2 === 0 ? c1 : c2,
                        freezeAt: 0.48,
                        resumeAt: 1.05,
                        reaimAfterFreeze: true
                    });
                }
                return;
            }

            if (pattern === "butterflyWave") {
                const count = Math.max(5, Math.round((6 + lvlScale * 5) * d));
                for (const side of [-1, 1]) {
                    const originX = clamp(boss.x + side * 62, 60, WIDTH - 60);
                    for (let i = 0; i < count; i += 1) {
                        const a = Math.PI / 2 + side * (0.12 + i * 0.16);
                        spawnDanmaku({
                            x: originX, y: boss.y + 12, angle: a,
                            speed: 195 + lvlScale * 45,
                            shape: "star",
                            color: side < 0 ? c1 : c2,
                            waveAmp: 110,
                            waveFreq: 4.2
                        });
                    }
                }
                return;
            }

            if (pattern === "fireworkSplit") {
                const orbs = Math.max(2, Math.round((2 + lvlScale * 2) * d));
                const ringN = Math.max(6, Math.round((8 + lvlScale * 5) * d));
                for (let i = 0; i < orbs; i += 1) {
                    const offset = orbs === 1 ? 0 : -0.45 + (0.9 * i) / (orbs - 1);
                    spawnDanmaku({
                        x: boss.x, y: boss.y + 18,
                        angle: aim + offset,
                        speed: 225,
                        shape: "bigOrb",
                        color: c1,
                        splitAt: 0.78 + (i % 2) * 0.18,
                        splitCount: ringN,
                        splitColor: c2
                    });
                }
                return;
            }

            if (pattern === "icicleFall") {
                // Iconic Cirno "Icicle Fall": twin symmetric crisscrossing ice streams + frost crystals
                const bolts = Math.max(4, Math.round((5 + lvlScale * 4) * d));
                const sweep = 0.24 + (tick % 4) * 0.16;
                for (const side of [-1, 1]) {
                    const ox = clamp(boss.x + side * 68, 48, WIDTH - 48);
                    for (let i = 0; i < bolts; i += 1) {
                        const a = Math.PI / 2 - side * (sweep + i * 0.13);
                        spawnDanmaku({
                            x: ox, y: boss.y + 14,
                            angle: a,
                            speed: 215 + i * 16 + lvlScale * 45,
                            shape: "needle",
                            color: i % 2 === 0 ? "cyan" : "white"
                        });
                    }
                }
                if (tick % 2 === 0) {
                    const shards = Math.max(6, Math.round((7 + lvlScale * 5) * d));
                    for (let k = 0; k < shards; k += 1) {
                        spawnDanmaku({
                            x: boss.x, y: boss.y + 8,
                            angle: (Math.PI * 2 * k) / shards + tick * 0.25,
                            speed: 175 + lvlScale * 35,
                            shape: "star",
                            color: "cyan"
                        });
                    }
                }
                return;
            }

            if (pattern === "swordCross") {
                // Iconic Youmu / Aya rapid intersecting diagonal blade-slash waves
                const blades = Math.max(5, Math.round((6 + lvlScale * 5) * d));
                for (const side of [-1, 1]) {
                    const slashAngle = aim + side * 0.34;
                    for (let i = 0; i < blades; i += 1) {
                        const t = (i - (blades - 1) / 2);
                        spawnDanmaku({
                            x: clamp(boss.x + t * 24 * side, 36, WIDTH - 36),
                            y: boss.y + 12 + Math.abs(t) * 6,
                            angle: slashAngle + t * 0.04,
                            speed: 280 + i * 14 + lvlScale * 55,
                            shape: "needle",
                            color: side < 0 ? c1 : c2
                        });
                    }
                }
                if (tick % 2 === 1) {
                    for (let k = -2; k <= 2; k += 1) {
                        spawnDanmaku({
                            x: boss.x, y: boss.y + 16,
                            angle: aim + k * 0.16,
                            speed: 245 + lvlScale * 40,
                            shape: "amulet",
                            color: c3
                        });
                    }
                }
                return;
            }

            if (pattern === "aimedSnipe") {
                // 1. 自机狙（引导型连射）：先引导，再平移离开即可优雅规避
                const streams = Math.max(2, Math.round((2 + lvlScale * 2) * d));
                for (let s = 0; s < streams; s += 1) {
                    const offset = streams === 1 ? 0 : (s - (streams - 1) / 2) * 0.055;
                    for (let tier = 0; tier < 3; tier += 1) {
                        spawnDanmaku({
                            x: boss.x, y: boss.y + 18,
                            angle: aim + offset,
                            speed: 225 + tier * 34 + lvlScale * 38,
                            shape: tier === 0 ? "needle" : "orb",
                            color: tier === 1 ? c2 : c1
                        });
                    }
                }
                return;
            }

            if (pattern === "fixedLane") {
                // 2. 固定方向弹幕：规整几何通道，存在清晰稳定的固定安全空隙
                const cols = Math.max(6, Math.round((7 + lvlScale * 4) * d));
                const phaseShift = (tick % 2) * 0.5;
                const tilt = Math.sin(tick * 0.45) * 0.16;
                for (let i = 0; i < cols; i += 1) {
                    const gx = 56 + ((WIDTH - 112) * (i + phaseShift * 0.35)) / Math.max(1, cols - 0.5);
                    spawnDanmaku({
                        x: clamp(gx, 32, WIDTH - 32),
                        y: boss.y + 16,
                        angle: Math.PI / 2 + tilt,
                        speed: 185 + lvlScale * 42,
                        shape: i % 2 === 0 ? "amulet" : "orb",
                        color: i % 2 === 0 ? c1 : c2,
                        skipNearPlayer: true
                    });
                }
                return;
            }

            if (pattern === "ringExpand") {
                // 4. 环形扩散弹幕：由密到疏，观察扩散后的宽阔空隙穿行
                const ringN = Math.max(10, Math.round((12 + lvlScale * 8) * d));
                const baseA = tick * 0.27;
                for (let layer = 0; layer < 2; layer += 1) {
                    for (let i = 0; i < ringN; i += 1) {
                        const a = baseA + layer * (Math.PI / ringN) + (Math.PI * 2 * i) / ringN;
                        spawnDanmaku({
                            x: boss.x, y: boss.y + 6,
                            angle: a,
                            speed: (layer === 0 ? 175 : 218) + lvlScale * 35,
                            shape: layer === 0 ? "orb" : "star",
                            color: layer === 0 ? c1 : c2
                        });
                    }
                }
                return;
            }

            if (pattern === "telegraphLaser") {
                // 5. 预警激光：1.15s 细线预警路径（提前离开路径）→ 0.72s 高能激光贯通！
                const beamCount = diff.key === "easy" ? 2 : diff.key === "normal" ? 3 : 4;
                const spread = 0.28;
                const start = -((beamCount - 1) * spread) / 2;
                for (let i = 0; i < beamCount; i += 1) {
                    spawnEnemyLaser({
                        x: boss.x,
                        y: boss.y + 12,
                        angle: aim + start + i * spread,
                        color: i % 2 === 0 ? c1 : c2,
                        warnDuration: diff.key === "lunatic" ? 0.98 : 1.18,
                        activeDuration: 0.70,
                        width: 15
                    });
                }
                // Light supporting ring so the laser phase feels lively but fair
                const suppN = Math.max(6, Math.round((7 + lvlScale * 4) * d));
                for (let k = 0; k < suppN; k += 1) {
                    spawnDanmaku({
                        x: boss.x, y: boss.y + 10,
                        angle: (Math.PI * 2 * k) / suppN + tick * 0.3,
                        speed: 175 + lvlScale * 28,
                        shape: "orb",
                        color: c3
                    });
                }
                return;
            }

            if (pattern === "denseRandom") {
                // 6. 密集随机弹幕：可控中低速散射，考验小幅微调位置或灵击破局
                const pellets = Math.max(9, Math.round((11 + lvlScale * 8) * d));
                for (let i = 0; i < pellets; i += 1) {
                    const a = Math.PI * 0.14 + Math.random() * Math.PI * 0.72;
                    spawnDanmaku({
                        x: clamp(boss.x + randomBetween(-90, 90), 48, WIDTH - 48),
                        y: boss.y + randomBetween(-10, 26),
                        angle: a,
                        speed: randomBetween(142, 212) + lvlScale * 32,
                        shape: i % 3 === 0 ? "star" : i % 3 === 1 ? "orb" : "amulet",
                        color: i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3,
                        skipNearPlayer: true
                    });
                }
                return;
            }

            if (pattern === "seismicQuake") {
                // Iconic Namazu / Tenshi seismic shockwave + thunderous boulder burst!
                const tremors = Math.max(4, Math.round((5 + lvlScale * 4) * d));
                for (let i = 0; i < tremors; i += 1) {
                    const bx = 70 + ((WIDTH - 140) * i) / Math.max(1, tremors - 1) + randomBetween(-18, 18);
                    spawnDanmaku({
                        x: bx, y: boss.y + 24,
                        angle: Math.PI / 2 + randomBetween(-0.18, 0.18),
                        speed: 190 + (i % 2) * 35 + lvlScale * 45,
                        shape: i % 2 === 0 ? "bigOrb" : "star",
                        color: i % 2 === 0 ? "amber" : "gold",
                        waveAmp: 85,
                        waveFreq: 3.4
                    });
                }
                const shockN = Math.max(8, Math.round((10 + lvlScale * 6) * d));
                for (let k = 0; k < shockN; k += 1) {
                    spawnDanmaku({
                        x: boss.x, y: boss.y + 10,
                        angle: (Math.PI * 2 * k) / shockN + tick * 0.18,
                        speed: 225 + lvlScale * 45,
                        shape: "orb",
                        color: k % 2 === 0 ? "crimson" : "amber"
                    });
                }
                return;
            }

            const drops = Math.max(6, Math.round((7 + lvlScale * 6) * d));
            for (let i = 0; i < drops; i += 1) {
                const fromLeft = (i + tick) % 2 === 0;
                const px = fromLeft ? randomBetween(40, WIDTH * 0.45) : randomBetween(WIDTH * 0.55, WIDTH - 40);
                const py = randomBetween(85, 220);
                createRing(px, py, DANMAKU_COLORS[c2]?.main || "#b88cff", 26, 0.25);
                spawnDanmaku({
                    x: px, y: py,
                    angle: Math.PI / 2 + (fromLeft ? 0.24 : -0.24) + randomBetween(-0.14, 0.14),
                    speed: 220 + lvlScale * 55,
                    shape: "amulet",
                    color: fromLeft ? c1 : c2
                });
            }
        }

        // =====================================================================
        // Regular Enemies, Weapons, Bomb & Power-ups
        // =====================================================================
        function getSurvivalWeights(level) {
            if (level <= 1) return { scout: 1.0 };
            if (level === 2) return { scout: 0.78, armored: 0.22 };
            if (level <= 4) return { scout: 0.56, armored: 0.22, raider: 0.22 };
            return { scout: 0.34, armored: 0.24, raider: 0.22, elite: 0.20 };
        }

        function spawnEnemy(forcedType = null) {
            const isCampaign = sim.mode === "campaign";
            const cfg = isCampaign ? getCampaignConfig() : null;
            const diff = getDiff();
            const type = forcedType || pickWeightedType(isCampaign ? cfg.weights : getSurvivalWeights(sim.level));

            let radius = randomBetween(34, 45);
            let hp = 1;
            let speedMult = 1.0;
            let driftMult = 1.0;
            let points = 100;
            let fireInterval = 0;

            if (type === "armored") {
                radius = randomBetween(43, 50);
                hp = sim.level >= 25 ? 3 : 2;
                speedMult = 0.76;
                driftMult = 0.65;
                points = 220;
            } else if (type === "raider") {
                radius = randomBetween(29, 36);
                hp = 1;
                speedMult = 1.4;
                driftMult = 1.5;
                points = 150;
            } else if (type === "elite") {
                radius = 46;
                hp = sim.level >= 35 ? 4 : 3;
                speedMult = 0.68;
                driftMult = 0.88;
                points = 320;
                fireInterval = randomBetween(1.8, 2.5) * diff.spawnScale;
            }

            let baseSpeed;
            let driftMax;
            if (isCampaign) {
                baseSpeed = (CONFIG.baseEnemySpeed + cfg.speedBonus + randomBetween(0, 44)) * diff.enemySpeed;
                driftMax = Math.min(96, (18 + Math.min(20, sim.campaignLevel) * 3.5) * cfg.driftScale);
            } else {
                const boost = (sim.level - 1) * 12;
                baseSpeed = (CONFIG.baseEnemySpeed + boost + randomBetween(0, 48)) * diff.enemySpeed;
                driftMax = Math.min(84, 18 + sim.level * 5);
            }

            const safeMargin = radius + 24;
            const baseX = randomBetween(safeMargin, WIDTH - safeMargin);
            const phase = Math.random() * Math.PI * 2;
            const frequency = randomBetween(0.8, type === "raider" ? 2.1 : 1.5);
            const drift = randomBetween(8, Math.max(10, driftMax * driftMult));
            const initialX = clamp(baseX + Math.sin(sim.elapsed * frequency + phase) * drift, radius, WIDTH - radius);

            sim.enemies.push({
                type,
                isBoss: false,
                baseX, x: initialX, y: -radius - 18,
                radius, hp, maxHp: hp, points,
                speed: baseSpeed * speedMult,
                drift, frequency, phase,
                rotation: randomBetween(-0.08, 0.08),
                rotationSpeed: randomBetween(-0.35, 0.35),
                hitFlash: 0,
                frozenTimer: 0,
                fireTimer: fireInterval > 0 ? randomBetween(0.9, fireInterval) : 0,
                fireInterval
            });
        }

        function getSpawnInterval() {
            const diff = getDiff();
            if (sim.enemies.some((e) => e.isBoss)) return 3.2;
            if (sim.mode === "campaign") {
                return getCampaignConfig().spawn * diff.spawnScale * randomBetween(0.86, 1.14);
            }
            const scaled = CONFIG.baseSpawnInterval - (sim.level - 1) * 0.065;
            return Math.max(CONFIG.minSpawnInterval, scaled) * diff.spawnScale * randomBetween(0.86, 1.14);
        }

        function fire() {
            const p = sim.player;
            const fighter = getFighter();
            const tier = getEffectiveWeaponTier();
            const isOverdrive = sim.buffs.overdrive > 0;
            const focusFactor = p.focused ? 0.32 : 1.0;

            let angles;
            if (tier >= 4) angles = [-0.24, -0.11, 0, 0.11, 0.24];
            else if (tier === 3) angles = [-0.16, 0, 0.16];
            else if (tier === 2) angles = [-0.065, 0.065];
            else angles = [0];

            const style = store.cheats.rapidFire ? "rapid" : isOverdrive ? "overdrive" : fighter.bulletStyle;
            const speed = isOverdrive ? CONFIG.bulletSpeed * 1.12 : CONFIG.bulletSpeed;
            const powerDmgMult = 1 + Math.max(0, sim.power - 1) * 0.14;

            for (const rawAngle of angles) {
                const angle = rawAngle * focusFactor;
                const offsetX = p.focused
                    ? rawAngle * 72
                    : (angles.length === 2 ? Math.sign(rawAngle) * 14 : Math.sin(rawAngle) * 28);
                sim.bullets.push({
                    x: p.x + offsetX,
                    y: p.y - p.height * 0.44,
                    vx: Math.sin(angle) * speed,
                    vy: -Math.cos(angle) * speed,
                    radius: isOverdrive ? 8.5 : 7,
                    damage: (p.focused ? 1.15 : 1) * powerDmgMult,
                    style,
                    homing: false,
                    age: 0
                });
            }

            // 追踪符 / 追踪导弹：额外发射 2 枚自动追踪 Boss / 敌机的弹道
            if (sim.buffs.homing > 0 && sim.homingCooldown <= 0) {
                sim.homingCooldown = 0.22;
                for (const side of [-1, 1]) {
                    sim.bullets.push({
                        x: p.x + side * 26,
                        y: p.y - 16,
                        vx: side * 210,
                        vy: -480,
                        radius: 8,
                        damage: 1.35 * powerDmgMult,
                        style: "magenta",
                        homing: true,
                        speed: 740,
                        age: 0
                    });
                }
            }

            sim.shotsFired += angles.length;
            p.recoil = 5.5;
            if (p.animLock <= 0.15) {
                setPlayerAnim("cast", 0.24);
            }

            const baseCd = Math.max(0.09, 0.185 - tier * 0.015);
            sim.fireCooldown = store.cheats.rapidFire ? 0.048 : isOverdrive ? baseCd * 0.72 : baseCd;
            createMuzzleParticles(p.x, p.y - p.height * 0.44, style);
            AudioEngine.playShoot(tier, isOverdrive, store.cheats.rapidFire);
        }

        function triggerSpellBomb() {
            if (sim.status !== "running" || sim.masterSpark) return;
            if (!store.cheats.infiniteBombs && sim.bombs <= 0) {
                announce("灵击符卡不足！");
                return;
            }
            if (!store.cheats.infiniteBombs) {
                sim.bombs -= 1;
            }
            const fighter = getFighter();
            sim.spellFailed = true;
            sim.player.invulnerable = Math.max(sim.player.invulnerable, 2.3);
            sim.damageCooldown = Math.max(sim.damageCooldown, 2.0);
            sim.screenShake = REDUCED_MOTION ? 5 : 18;
            sim.hitFlash = REDUCED_MOTION ? 0.14 : 0.42;
            sim.flashColor = "255, 224, 120";

            sim.masterSpark = {
                x: sim.player.x,
                color: fighter.bombColor,
                age: 0,
                duration: 1.15
            };
            sim.player.animLock = 0;
            setPlayerAnim("spell", 1.15);

            AudioEngine.playMasterSpark();
            const bombLabel = isClassic() ? "超能脉冲炮 · 过载释放！" : fighter.bombName;
            if (!isClassic() && fighter.cutin) {
                triggerCutIn({
                    side: "left",
                    image: fighter.cutin,
                    name: fighter.name,
                    title: "PLAYER SPELL BOMB",
                    spellName: fighter.bombName,
                    color: fighter.bombColor,
                    duration: 1700
                });
            } else {
                showBanner(isClassic() ? "OVERDRIVE CANNON" : "SPELL BOMB", bombLabel, fighter.bombColor, 1.5);
            }

            createRing(sim.player.x, sim.player.y, fighter.bombColor, 460, 0.55);
            createRing(sim.player.x, sim.player.y, "#ffffff", 580, 0.65);
            cancelAllEnemyBullets(true);

            for (let i = sim.enemies.length - 1; i >= 0; i -= 1) {
                if (i >= sim.enemies.length) {
                    i = sim.enemies.length;
                    continue;
                }
                const e = sim.enemies[i];
                if (!e) continue;
                const dmg = e.isBoss ? Math.max(12, Math.round(e.maxHp * 0.28)) : 99;
                e.hp -= dmg;
                e.hitFlash = 0.25;
                if (e.hp <= 0) {
                    if (e.isBoss && e.phaseIndex < e.spells.length - 1) {
                        advanceBossPhase(e);
                    } else {
                        sim.enemies.splice(i, 1);
                        destroyEnemy(e, true);
                        if (sim.status !== "running") return;
                    }
                } else {
                    addFloatingText(e.x, e.y - e.radius, `-${dmg}`, "#ffd466", 20);
                }
            }
            syncStoreHud();
            announce(`释放灵击符卡：${fighter.bombName}！`);
        }

        function spawnPowerupItem(type, x, y, vy = 118) {
            const meta = POWERUP_META[type];
            if (!meta) return;
            sim.powerups.push({
                type,
                x: clamp(x, 38, WIDTH - 38),
                y,
                vy,
                radius: meta.shape === "square" ? 17 : 20,
                age: 0
            });
        }

        function maybeDropPowerup(enemy) {
            const bossPresent = sim.enemies.some((e) => e.isBoss);
            const stageNum = sim.mode === "campaign" ? sim.campaignLevel : sim.level;

            // Boss phase break or Boss defeat drops a rewarding shower of Touhou core + tactical items!
            if (enemy.isBoss) {
                spawnPowerupItem(sim.power < CONFIG.maxPower ? "power" : "point", enemy.x - 42, enemy.y + 8, 108);
                spawnPowerupItem("point", enemy.x + 42, enemy.y + 8, 108);
                spawnPowerupItem(Math.random() < 0.52 ? "lifePiece" : "bombPiece", enemy.x, enemy.y - 6, 104);
                const bossTactical = ["laserCannon", "homing", "eraseShield", "reflect", "deflect", "timeStop", "absorber", "bulletBreak", "invincible", "slowMo", "freezeBullets", "freezeBoss"];
                const picked = bossTactical[Math.floor(Math.random() * bossTactical.length)];
                spawnPowerupItem(picked, enemy.x + randomBetween(-28, 28), enemy.y + 22, 114);
                return;
            }

            // Regular enemies frequently drop iconic Touhou P / Point items, plus periodic tactical items
            const coreChance = enemy.summoned ? 0.46 : enemy.type === "elite" ? 0.72 : enemy.type === "armored" ? 0.44 : 0.24;
            if (Math.random() > coreChance) return;

            const weights = {
                power: sim.power < CONFIG.maxPower ? 0.55 : 0.08,
                point: 0.42,
                lifePiece: 0.13,
                bombPiece: 0.14,
                fullPower: sim.power < CONFIG.maxPower - 0.5 ? 0.06 : 0.01,
                overdrive: 0.14,
                double: 0.10,
                shield: sim.lives < sim.maxLives ? 0.13 : 0.05,
                bomb: sim.bombs < CONFIG.maxBombsCap ? 0.08 : 0.02,
                emp: 0.06,
                laserCannon: 0.14,
                homing: 0.15,
                eraseShield: 0.13,
                bulletBreak: bossPresent || sim.enemyBullets.length > 10 ? 0.16 : 0.07,
                slowMo: bossPresent || sim.enemyBullets.length > 8 ? 0.16 : 0.08
            };

            // Stage-progressive unlock of advanced tactical danmaku-counter tools
            if ((sim.mode === "campaign" && stageNum >= 2) || (sim.mode === "survival" && stageNum >= 2)) {
                weights.reflect = bossPresent ? 0.16 : 0.08;
                weights.deflect = bossPresent ? 0.16 : 0.08;
                weights.absorber = bossPresent ? 0.16 : 0.08;
            }
            if ((sim.mode === "campaign" && stageNum >= 3) || (sim.mode === "survival" && stageNum >= 2)) {
                weights.freezeBullets = bossPresent || sim.enemyBullets.length > 10 ? 0.22 : 0.11;
                weights.invincible = 0.10;
            }
            if ((sim.mode === "campaign" && stageNum >= 4) || (sim.mode === "survival" && stageNum >= 3)) {
                weights.timeStop = bossPresent ? 0.17 : 0.07;
            }
            if ((sim.mode === "campaign" && stageNum >= 5) || (sim.mode === "survival" && stageNum >= 4)) {
                weights.freezeBoss = bossPresent ? 0.20 : 0.06;
            }

            spawnPowerupItem(pickWeightedType(weights), enemy.x, enemy.y, 118);
        }

        function addScore(points) {
            const diffMult = getDiff().scoreMult;
            const doubleMult = sim.buffs.doubleScore > 0 ? 2 : 1;
            const gained = Math.round(points * diffMult * doubleMult);
            sim.score += gained;
            if (!sim.cheatUsed) {
                saveBestForMode(sim.mode, sim.score);
            }
            return gained;
        }

        function getPowerupLabel(type) {
            const meta = POWERUP_META[type];
            if (!meta) return "";
            return isClassic() ? (meta.classicLabel || meta.label) : meta.label;
        }

        function collectPowerup(item) {
            const meta = POWERUP_META[item.type];
            if (!meta) return;
            AudioEngine.playPowerup();
            createRing(item.x, item.y, meta.color, 64, 0.36);
            createExplosion(item.x, item.y, meta.color, 14);

            const t = item.type;
            if (t === "power") {
                const prevTier = Math.floor(sim.power);
                if (sim.power < CONFIG.maxPower) {
                    sim.power = Math.min(CONFIG.maxPower, Number((sim.power + 0.35).toFixed(2)));
                    const newTier = Math.floor(sim.power);
                    addFloatingText(item.x, item.y - 10, newTier > prevTier ? `POWER UP! ${sim.power.toFixed(2)}` : `P +0.35 (${sim.power.toFixed(2)})`, meta.color, newTier > prevTier ? 21 : 17);
                    if (newTier > prevTier) AudioEngine.playLevelUp();
                } else {
                    const g = addScore(600);
                    addFloatingText(item.x, item.y - 10, `MAX POWER +${g}`, "#ffd466", 18);
                }
            } else if (t === "point") {
                // Authentic Touhou PoC (Point of Collection): higher on screen = higher score up to MAX!
                const heightFactor = clamp(1 - (item.y - 120) / (HEIGHT - 200), 0, 1);
                const isPocMax = item.y < HEIGHT * 0.38;
                const rawPts = isPocMax ? 2000 : Math.round(500 + heightFactor * 1200);
                const g = addScore(rawPts);
                addFloatingText(item.x, item.y - 10, isPocMax ? `MAX POINT +${g}!` : `POINT +${g}`, isPocMax ? "#ffd466" : meta.color, isPocMax ? 20 : 17);
            } else if (t === "fullPower") {
                sim.power = CONFIG.maxPower;
                const g = addScore(800);
                AudioEngine.playLevelUp();
                createRing(item.x, item.y, "#fbbf24", 180, 0.45);
                addFloatingText(item.x, item.y - 12, `FULL POWER MAX! +${g}`, "#fbbf24", 22);
                announce("拾取满火力道具，武器威力已达最大 4.00！");
            } else if (t === "lifePiece") {
                sim.lifePieces += 1;
                if (sim.lifePieces >= CONFIG.piecesPerLife) {
                    sim.lifePieces = 0;
                    if (sim.lives < CONFIG.maxLivesCap) {
                        sim.lives += 1;
                        sim.maxLives = Math.max(sim.maxLives, sim.lives);
                        AudioEngine.playSpellBonus();
                        showBanner("EXTEND!", isClassic() ? "装甲碎片集齐 · 护盾 +1!" : "残机碎片集齐 · 残机 +1!", "#fb7185", 2.0);
                        addFloatingText(item.x, item.y - 14, "EXTEND +1 LIFE!", "#fb7185", 23);
                    } else {
                        const g = addScore(1800);
                        addFloatingText(item.x, item.y - 12, `残机已满 +${g}`, "#fb7185", 20);
                    }
                } else {
                    addFloatingText(item.x, item.y - 10, `${getPowerupLabel(t)} ${sim.lifePieces}/${CONFIG.piecesPerLife}`, meta.color, 18);
                }
            } else if (t === "bombPiece") {
                sim.bombPieces += 1;
                if (sim.bombPieces >= CONFIG.piecesPerBomb) {
                    sim.bombPieces = 0;
                    if (sim.bombs < CONFIG.maxBombsCap) {
                        sim.bombs += 1;
                        AudioEngine.playSpellBonus();
                        addFloatingText(item.x, item.y - 14, isClassic() ? "核弹碎片集齐 · 核炮 +1!" : "炸弹碎片集齐 · 灵击 +1!", "#4ade80", 21);
                    } else {
                        const g = addScore(1200);
                        addFloatingText(item.x, item.y - 12, `符卡已满 +${g}`, "#4ade80", 19);
                    }
                } else {
                    addFloatingText(item.x, item.y - 10, `${getPowerupLabel(t)} ${sim.bombPieces}/${CONFIG.piecesPerBomb}`, meta.color, 18);
                }
            } else if (t === "laserCannon") {
                sim.buffs.laserCannon = CONFIG.laserCannonDuration;
                addFloatingText(item.x, item.y - 12, `${getPowerupLabel(t)} 启动!`, meta.color, 21);
                announce(`激活${getPowerupLabel(t)}，持续贯通前方敌阵！`);
            } else if (t === "homing") {
                sim.buffs.homing = CONFIG.homingDuration;
                addFloatingText(item.x, item.y - 12, `${getPowerupLabel(t)} 自动追击!`, meta.color, 21);
                announce(`激活${getPowerupLabel(t)}，自动锁定领主与敌机！`);
            } else if (t === "invincible") {
                sim.buffs.invincible = CONFIG.invincibleDuration;
                createRing(sim.player.x, sim.player.y, "#fde047", 150, 0.45);
                addFloatingText(item.x, item.y - 12, `${getPowerupLabel(t)} 绝对防御!`, meta.color, 22);
                announce(`激活${getPowerupLabel(t)}，短时间免疫一切伤害！`);
            } else if (t === "eraseShield") {
                sim.buffs.eraseShield = CONFIG.eraseShieldDuration;
                addFloatingText(item.x, item.y - 12, `${getPowerupLabel(t)} 触弹即消!`, meta.color, 21);
                announce(`展开${getPowerupLabel(t)}，接触弹幕即可直接消除！`);
            } else if (t === "reflect") {
                sim.buffs.reflect = CONFIG.reflectDuration;
                addFloatingText(item.x, item.y - 12, `${getPowerupLabel(t)} 弹幕反击!`, meta.color, 21);
                announce(`展开${getPowerupLabel(t)}，将触碰弹幕反弹攻击领主！`);
            } else if (t === "deflect") {
                sim.buffs.deflect = CONFIG.deflectDuration;
                addFloatingText(item.x, item.y - 12, `${getPowerupLabel(t)} 偏折弹道!`, meta.color, 21);
                announce(`展开${getPowerupLabel(t)}，自动推开并改变来袭弹幕方向！`);
            } else if (t === "timeStop") {
                sim.buffs.timeStop = CONFIG.timeStopDuration;
                AudioEngine.playFreezeBoss();
                createRing(sim.player.x, sim.player.y, "#a78bfa", 560, 0.55);
                sim.hitFlash = REDUCED_MOTION ? 0.1 : 0.25;
                sim.flashColor = "167, 139, 250";
                addFloatingText(item.x, item.y - 12, `${getPowerupLabel(t)} ${CONFIG.timeStopDuration.toFixed(0)}s!`, meta.color, 22);
                announce("时间停止！全场弹幕与敌机时间已暂停！");
            } else if (t === "absorber") {
                sim.buffs.absorber = CONFIG.absorberDuration;
                sim.absorberCount = 0;
                addFloatingText(item.x, item.y - 12, `${getPowerupLabel(t)} 吸弹充能!`, meta.color, 21);
                announce("启动弹幕吸收器，吸收弹幕转化为火力与能量！");
            } else if (t === "bulletBreak") {
                activateBulletBreak(sim.player.x, sim.player.y);
            } else if (t === "slowMo") {
                sim.buffs.slowMo = CONFIG.slowMoDuration;
                createRing(sim.player.x, sim.player.y, "#818cf8", 420, 0.48);
                addFloatingText(item.x, item.y - 12, `${getPowerupLabel(t)} 弹幕缓速!`, meta.color, 21);
                announce("激活减速道具，所有来袭弹幕大幅减速！");
            } else if (t === "overdrive") {
                sim.buffs.overdrive = CONFIG.overdriveDuration;
                addFloatingText(item.x, item.y - 10, "火力过载!", meta.color, 20);
            } else if (t === "double") {
                sim.buffs.doubleScore = CONFIG.doubleScoreDuration;
                addFloatingText(item.x, item.y - 10, "双倍得分 ×2!", meta.color, 20);
            } else if (t === "bomb") {
                if (sim.bombs < CONFIG.maxBombsCap) {
                    sim.bombs += 1;
                    addFloatingText(item.x, item.y - 10, isClassic() ? "超能核炮 +1" : "灵击符卡 +1", meta.color, 20);
                } else {
                    const g = addScore(350);
                    addFloatingText(item.x, item.y - 10, isClassic() ? `核炮满 +${g}` : `符卡满 +${g}`, meta.color, 19);
                }
            } else if (t === "shield") {
                if (sim.lives < sim.maxLives) {
                    sim.lives += 1;
                    addFloatingText(item.x, item.y - 10, "护盾 +1", meta.color, 20);
                } else {
                    sim.buffs.barrier = CONFIG.barrierDuration;
                    const g = addScore(250);
                    addFloatingText(item.x, item.y - 10, `能量护罩 +${g}`, meta.color, 19);
                }
            } else if (t === "emp") {
                triggerEmpNova(item.x, item.y);
                addFloatingText(item.x, item.y - 10, "电磁清屏!", meta.color, 22);
            } else if (t === "freezeBullets") {
                activateFreezeBullets(item.x, item.y);
            } else if (t === "freezeBoss") {
                activateFreezeBoss(item.x, item.y);
            }
            syncStoreHud();
        }

        function activateBulletBreak(x, y) {
            const breakR = 360;
            AudioEngine.playEmp();
            createRing(x, y, "#f97316", breakR, 0.45);
            createRing(x, y, "#ffd466", breakR * 0.65, 0.35);
            let cleared = 0;
            for (let i = sim.enemyBullets.length - 1; i >= 0; i -= 1) {
                const b = sim.enemyBullets[i];
                if (Math.hypot(b.x - x, b.y - y) <= breakR) {
                    sim.enemyBullets.splice(i, 1);
                    cleared += 1;
                    if (sim.particles.length < 300) {
                        sim.particles.push({
                            x: b.x, y: b.y,
                            vx: randomBetween(-70, 70), vy: randomBetween(-90, 20),
                            size: 10, life: 0.3, maxLife: 0.3, color: "#fb923c"
                        });
                    }
                }
            }
            // Also shatter nearby active enemy lasers
            sim.lasers = sim.lasers.filter((l) => Math.hypot(l.x - x, l.y - y) > breakR * 0.9);
            const bonus = addScore(Math.max(150, cleared * 45));
            addFloatingText(x, y - 16, `${getPowerupLabel("bulletBreak")} 破弹 ${cleared} +${bonus}!`, "#f97316", 21);
            announce(`发动${getPowerupLabel("bulletBreak")}，摧毁周围 ${cleared} 发弹幕！`);
        }

        function activateFreezeBullets(x, y) {
            sim.buffs.freezeBullets = CONFIG.freezeBulletsDuration;
            AudioEngine.playFreezeBullets();
            createRing(x, y, "#e0f7ff", 520, 0.55);
            sim.hitFlash = REDUCED_MOTION ? 0.10 : 0.28;
            sim.flashColor = "205, 244, 255";

            for (const b of sim.enemyBullets) {
                b.frozen = true;
                b.color = "white";
                b.vx = randomBetween(-14, 14);
                b.vy = randomBetween(46, 72);
                b.angularVel = 0;
                b.waveAmp = 0;
                b.freezeAt = 0;
                b.splitAt = 0;
                b.resumed = true;
            }
            addFloatingText(x, y - 12, "完美冻结 · 弹幕缓降!", "#e0f7ff", 21);
            announce("拾取弹幕冻结道具，所有弹幕化为白雪缓缓落下！");
        }

        function activateFreezeBoss(x, y) {
            AudioEngine.playFreezeBoss();
            sim.hitFlash = REDUCED_MOTION ? 0.10 : 0.26;
            sim.flashColor = "120, 190, 255";

            const boss = sim.enemies.find((e) => e.isBoss);
            if (boss) {
                boss.frozenTimer = CONFIG.freezeBossDuration;
                sim.buffs.freezeBoss = CONFIG.freezeBossDuration;
                createRing(boss.x, boss.y, "#60a5fa", 220, 0.52);
                createRing(boss.x, boss.y, "#e0f7ff", 140, 0.42);
                addFloatingText(boss.x, boss.y - boss.radius - 16, `领主冻结 ${CONFIG.freezeBossDuration.toFixed(1)}s!`, "#93c5fd", 22);
                announce(`领主 ${boss.name} 已被冻结！`);
            } else {
                // If picked up before Boss appears, freeze all regular enemies + bonus score!
                sim.buffs.freezeBoss = 4.0;
                for (const e of sim.enemies) {
                    e.frozenTimer = 4.0;
                    createRing(e.x, e.y, "#60a5fa", 70, 0.35);
                }
                const bonus = addScore(220);
                addFloatingText(x, y - 12, `全敌冻结 +${bonus}!`, "#93c5fd", 20);
                announce("场上敌军已全部冻结！");
            }
        }

        function triggerEmpNova(x, y) {
            AudioEngine.playEmp();
            createRing(x, y, "#38e8ff", 560, 0.55);
            createRing(x, y, "#ffffff", 420, 0.42);
            sim.screenShake = Math.max(sim.screenShake, REDUCED_MOTION ? 4 : 12);
            sim.hitFlash = REDUCED_MOTION ? 0.14 : 0.36;
            sim.flashColor = "56, 232, 255";
            cancelAllEnemyBullets(true);

            for (let i = sim.enemies.length - 1; i >= 0; i -= 1) {
                if (i >= sim.enemies.length) {
                    i = sim.enemies.length;
                    continue;
                }
                const enemy = sim.enemies[i];
                if (!enemy) continue;
                const dmg = enemy.isBoss ? 10 : 99;
                enemy.hp -= dmg;
                enemy.hitFlash = 0.25;
                if (enemy.hp <= 0) {
                    if (enemy.isBoss && enemy.phaseIndex < enemy.spells.length - 1) {
                        advanceBossPhase(enemy);
                    } else {
                        sim.enemies.splice(i, 1);
                        destroyEnemy(enemy, true);
                        if (sim.status !== "running") return;
                    }
                } else {
                    createExplosion(enemy.x, enemy.y, "#38e8ff", 14);
                    addFloatingText(enemy.x, enemy.y - enemy.radius, `-${dmg}`, "#38e8ff", 18);
                }
            }
        }

        function destroyEnemy(enemy, fromEmp = false) {
            sim.combo += 1;
            sim.kills += 1;
            if (sim.combo > sim.maxCombo) sim.maxCombo = sim.combo;

            const comboBonus = Math.min(450, Math.max(0, sim.combo - 1) * 20);
            const gained = addScore(enemy.points + comboBonus);

            const burstColor = enemy.isBoss
                ? enemy.magicColor || "#ff4d6d"
                : sim.combo >= 8
                    ? "#38e8ff"
                    : enemy.type === "elite"
                        ? "#b88cff"
                        : "#ff9d3f";

            sim.screenShake = Math.max(sim.screenShake, REDUCED_MOTION ? 2 : enemy.isBoss ? 20 : 5.5);
            sim.hitFlash = Math.max(sim.hitFlash, REDUCED_MOTION ? 0.06 : enemy.isBoss ? 0.48 : 0.14);
            sim.flashColor = enemy.isBoss ? "255, 190, 110" : "255, 160, 80";

            createExplosion(enemy.x, enemy.y, burstColor, enemy.isBoss ? 72 : enemy.type === "armored" ? 26 : 18);
            createRing(enemy.x, enemy.y, burstColor, enemy.isBoss ? 260 : enemy.radius * 1.9, enemy.isBoss ? 0.68 : 0.32);

            if (!fromEmp || enemy.isBoss) {
                AudioEngine.playExplosion(enemy.isBoss ? 1.2 : 0.88);
            }

            addFloatingText(enemy.x, enemy.y - 8, `+${gained}`, sim.buffs.doubleScore > 0 ? "#ffd466" : "#ffffff", enemy.isBoss ? 26 : 16);

            if (enemy.isBoss) {
                if (!sim.spellFailed) {
                    const bonus = Math.round(sim.spellBonusScore);
                    addScore(bonus);
                    AudioEngine.playSpellBonus();
                    addFloatingText(enemy.x, enemy.y - 54, `GET SPELL BONUS +${bonus}!`, "#ffd466", 22);
                }
                cancelAllEnemyBullets(true);
                // Dissipate remaining Boss-summoned minions cleanly
                for (let i = sim.enemies.length - 1; i >= 0; i -= 1) {
                    if (!sim.enemies[i].isBoss) {
                        createExplosion(sim.enemies[i].x, sim.enemies[i].y, "#38e8ff", 10);
                        sim.enemies.splice(i, 1);
                    }
                }
            } else {
                maybeDropPowerup(enemy);
            }

            if (sim.mode === "campaign") {
                if (enemy.isBoss) {
                    sim.bossDefeated = true;
                } else {
                    sim.campaignKills = Math.min(sim.campaignTarget, sim.campaignKills + 1);
                }
            } else {
                if (enemy.isBoss) {
                    AudioEngine.playStageMusic();
                }
                const nextLevel = Math.floor(sim.score / CONFIG.scorePerLevel) + 1;
                if (nextLevel > sim.level) {
                    const prevTier = getBaseWeaponTier(sim.level);
                    sim.level = nextLevel;
                    const newTier = getBaseWeaponTier(sim.level);
                    sim.spawnTimer = Math.min(sim.spawnTimer, 0.35);
                    AudioEngine.playLevelUp();

                    // Rotate scenic Gensokyo / Mars background every 3 survival levels (respecting themeMode)
                    if (store.themeMode === "classic") {
                        sim.bgPath = null;
                    } else if (store.themeMode === "touhou") {
                        const ch = CHAPTERS[(Math.floor((sim.level - 1) / 3)) % CHAPTERS.length];
                        sim.bgPath = ch.bg;
                        SpriteCache.getChapterBg(ch.bg);
                    } else {
                        const step = Math.floor((sim.level - 1) / 3);
                        if (step % 2 === 0) {
                            sim.bgPath = null;
                        } else {
                            const ch = CHAPTERS[step % CHAPTERS.length];
                            sim.bgPath = ch.bg;
                            SpriteCache.getChapterBg(ch.bg);
                        }
                    }

                    if (newTier > prevTier) {
                        const label = newTier === 2 ? "双联炮" : newTier === 3 ? "三联散射" : "五联终极炮";
                        showBanner(`LEVEL ${String(sim.level).padStart(2, "0")}`, `火力升级 · ${label}`, "#ffd466", 2.0);
                    }

                    if (sim.level >= sim.nextSurvivalBossLevel && !sim.enemies.some((e) => e.isBoss)) {
                        const bossTier = Math.floor(sim.nextSurvivalBossLevel / 4);
                        sim.nextSurvivalBossLevel += 4;
                        if (isClassic()) {
                            const cCh = CLASSIC_CHAPTERS[(bossTier - 1) % CLASSIC_CHAPTERS.length];
                            spawnBoss({
                                charKey: null,
                                name: `${cCh.bossNames[9]} MK-${bossTier}`,
                                title: `生存第 ${sim.level} 级外星领主`,
                                sprite: "assets/alien.png",
                                cutin: null,
                                spellBg: null,
                                theme: cCh.theme,
                                magicColor: cCh.color,
                                spells: [
                                    {
                                        name: cCh.attackNames[bossTier % 10],
                                        hp: 45 + bossTier * 48,
                                        barColor: "#ff4d6d",
                                        primaryPattern: cCh.patterns[0],
                                        secondaryPattern: cCh.patterns[1],
                                        fireInterval: Math.max(0.75, 1.35 - bossTier * 0.08),
                                        palette: cCh.bulletPalette,
                                        bonus: 1500 + bossTier * 500
                                    }
                                ]
                            });
                        } else {
                            const bCh = CHAPTERS[(bossTier - 1) % CHAPTERS.length];
                            const roster = SURVIVAL_TOUHOU_BOSS_ORDER || ["remilia", "yuyuko", "marisa", "sakuya", "tenshi", "utsuho", "sanae", "udonge", "yukari", "reimu"];
                            const charKey = roster[(bossTier - 1) % roster.length];
                            const charInfo = SOKU_CHARS[charKey] || SOKU_CHARS.reimu;
                            spawnBoss({
                                charKey,
                                name: charInfo.name,
                                title: `生存第 ${sim.level} 级 · ${charInfo.title}`,
                                sprite: `assets/soku/sprites/${charKey}.png`,
                                cutin: `assets/soku/cutin/${charKey}.png`,
                                spellBg: charInfo.spellBg || bCh.spellBg,
                                theme: charInfo.theme || bCh.theme,
                                magicColor: charKey === "namazu" ? "#f59e0b" : bCh.color,
                                spells: [
                                    {
                                        name: charKey === "namazu"
                                            ? `鲶符「太古大地震 · Lv.${sim.level}」`
                                            : `${bCh.spellPrefixes[0]}「${bCh.spellTitles[bossTier % 10]}」`,
                                        hp: 45 + bossTier * 48,
                                        barColor: charKey === "namazu" ? "#f59e0b" : bCh.color,
                                        primaryPattern: charInfo.signaturePattern || bCh.patterns[0],
                                        secondaryPattern: bCh.patterns[1],
                                        fireInterval: Math.max(0.75, 1.35 - bossTier * 0.08),
                                        palette: charKey === "namazu" ? ["amber", "gold", "crimson"] : bCh.bulletPalette,
                                        bonus: 1500 + bossTier * 500
                                    }
                                ]
                            });
                        }
                    }
                }
            }

            syncStoreHud();

            if (sim.mode === "campaign") {
                const cfg = getCampaignConfig();
                if (sim.bossDefeated) {
                    completeCampaignLevel();
                } else if (sim.campaignKills >= sim.campaignTarget && !sim.bossSpawned) {
                    spawnBoss(cfg.boss);
                }
            }
        }

        function damagePlayer() {
            if (sim.damageCooldown > 0 || sim.status !== "running") return;

            if (store.cheats.invincible || sim.buffs.invincible > 0) {
                sim.damageCooldown = 0.28;
                sim.player.invulnerable = 0.25;
                sim.screenShake = REDUCED_MOTION ? 1 : 2.5;
                createRing(sim.player.x, sim.player.y, sim.buffs.invincible > 0 ? "#fde047" : "#b88cff", 74, 0.26);
                return;
            }

            if (sim.buffs.barrier > 0) {
                sim.buffs.barrier = 0;
                sim.damageCooldown = 0.7;
                sim.player.invulnerable = 0.9;
                sim.screenShake = REDUCED_MOTION ? 2 : 6;
                createRing(sim.player.x, sim.player.y, "#4ade80", 96, 0.36);
                addFloatingText(sim.player.x, sim.player.y - 46, "护罩抵挡!", "#4ade80", 19);
                AudioEngine.playArmorHit();
                syncStoreHud();
                return;
            }

            sim.spellFailed = true;
            sim.damageCooldown = 1.05;
            sim.player.invulnerable = 1.65;
            sim.player.animLock = 0;
            setPlayerAnim("hit", 0.45);
            sim.lives -= 1;
            sim.combo = 0;
            sim.screenShake = REDUCED_MOTION ? 4 : 15;
            sim.hitFlash = REDUCED_MOTION ? 0.16 : 0.46;
            sim.flashColor = "255, 77, 109";

            sim.enemyBullets = sim.enemyBullets.filter((b) => {
                const dx = b.x - sim.player.x;
                const dy = b.y - sim.player.y;
                return dx * dx + dy * dy > 260 * 260;
            });

            createExplosion(sim.player.x, sim.player.y, "#ff4d6d", 28);
            createRing(sim.player.x, sim.player.y, "#ff4d6d", 130, 0.42);
            AudioEngine.playDamage();
            syncStoreHud();

            if (sim.lives <= 0) endGame();
            else announce(`护盾受损，还剩 ${sim.lives} 点。`);
        }

        // =====================================================================
        // Simulation Update
        // =====================================================================
        let uiSyncAccum = 0;

        function update(delta) {
            sim.elapsed += delta;
            sim.fireCooldown = Math.max(0, sim.fireCooldown - delta);
            sim.homingCooldown = Math.max(0, sim.homingCooldown - delta);
            sim.laserTickCooldown = Math.max(0, sim.laserTickCooldown - delta);
            sim.damageCooldown = Math.max(0, sim.damageCooldown - delta);
            sim.player.invulnerable = Math.max(0, sim.player.invulnerable - delta);
            sim.player.recoil = Math.max(0, sim.player.recoil - delta * 45);
            sim.screenShake = Math.max(0, sim.screenShake - delta * 30);
            sim.hitFlash = Math.max(0, sim.hitFlash - delta * 2.6);

            if (sim.masterSpark) {
                sim.masterSpark.age += delta;
                sim.masterSpark.x = sim.player.x;
                if (sim.enemyBullets.length > 0) {
                    sim.enemyBullets = sim.enemyBullets.filter((b) => Math.abs(b.x - sim.masterSpark.x) > 120);
                }
                if (sim.masterSpark.age >= sim.masterSpark.duration) {
                    sim.masterSpark = null;
                }
            }

            if (sim.bossSpawned && !sim.bossDefeated && !sim.spellFailed) {
                sim.spellBonusScore = Math.max(200, sim.spellBonusScore - delta * 45);
            }

            for (const key of [
                "overdrive", "doubleScore", "barrier", "freezeBullets", "freezeBoss",
                "laserCannon", "homing", "invincible", "eraseShield", "reflect",
                "deflect", "timeStop", "absorber", "slowMo"
            ]) {
                if (sim.buffs[key] > 0) {
                    sim.buffs[key] = Math.max(0, sim.buffs[key] - delta);
                }
            }

            // Continuous Player Piercing Laser Cannon damage ticks when active
            if (sim.buffs.laserCannon > 0 && sim.laserTickCooldown <= 0) {
                sim.laserTickCooldown = 0.095;
                const px = sim.player.x;
                const py = sim.player.y - 26;
                const beamHalfW = 24;
                const laserDmg = 2.1 * (1 + Math.max(0, sim.power - 1) * 0.14);
                for (let ei = sim.enemies.length - 1; ei >= 0; ei -= 1) {
                    if (sim.status !== "running") return;
                    if (ei >= sim.enemies.length) {
                        ei = sim.enemies.length;
                        continue;
                    }
                    const enemy = sim.enemies[ei];
                    if (!enemy) continue;
                    if (enemy.y < py && Math.abs(enemy.x - px) <= enemy.radius + beamHalfW) {
                        enemy.hp -= laserDmg;
                        enemy.hitFlash = 0.08;
                        sim.shotsHit += 1;
                        if (Math.random() < 0.45) createExplosion(enemy.x, enemy.y + enemy.radius * 0.4, "#22d3ee", 3);
                        if (enemy.hp <= 0) {
                            if (enemy.isBoss && enemy.phaseIndex < enemy.spells.length - 1) {
                                advanceBossPhase(enemy);
                            } else {
                                sim.enemies.splice(ei, 1);
                                destroyEnemy(enemy);
                            }
                        }
                    }
                }
            }

            uiSyncAccum += delta;
            if (uiSyncAccum >= 0.08) {
                uiSyncAccum = 0;
                syncStoreHud();
            }

            if (sim.banner) {
                sim.banner.age += delta;
                if (sim.banner.age >= sim.banner.duration) sim.banner = null;
            }

            for (const star of stars) {
                star.y += star.speedY * delta;
                if (star.y > HEIGHT + 4) {
                    star.y = -4;
                    star.x = Math.random() * WIDTH;
                }
            }

            updatePlayer(delta);
            updateSpawning(delta);
            updateBullets(delta);
            updateLasers(delta);
            updateEnemies(delta);
            updatePowerups(delta);
            updateEffects(delta);
            resolveCollisions();
            removeExpiredObjects();
        }

        function updatePlayer(delta) {
            const p = sim.player;
            const movingLeft = input.keys.has("ArrowLeft") || input.keys.has("KeyA") || input.touchLeft;
            const movingRight = input.keys.has("ArrowRight") || input.keys.has("KeyD") || input.touchRight;
            const movingUp = input.keys.has("ArrowUp") || input.keys.has("KeyW") || input.touchUp;
            const movingDown = input.keys.has("ArrowDown") || input.keys.has("KeyS") || input.touchDown;
            const focusHeld = input.keys.has("ShiftLeft") || input.keys.has("ShiftRight") || input.touchFocus;
            p.focused = focusHeld;

            const maxSpd = focusHeld ? CONFIG.playerFocusSpeed : CONFIG.playerMaxSpeed;
            let dirX = Number(movingRight) - Number(movingLeft);
            let dirY = Number(movingDown) - Number(movingUp);

            if (dirX !== 0 || dirY !== 0) {
                const len = Math.hypot(dirX, dirY);
                dirX /= len;
                dirY /= len;
                p.vx += dirX * CONFIG.playerAccel * delta;
                p.vy += dirY * CONFIG.playerAccel * delta;
                const spd = Math.hypot(p.vx, p.vy);
                if (spd > maxSpd) {
                    p.vx = (p.vx / spd) * maxSpd;
                    p.vy = (p.vy / spd) * maxSpd;
                }
                p.x += p.vx * delta;
                p.y += p.vy * delta;
            } else if (input.pointerActive) {
                const dx = input.pointerX - p.x;
                const dy = input.pointerY - p.y;
                const gain = focusHeld ? 8.5 : 14.5;
                let stepX = dx * gain;
                let stepY = dy * gain;
                const stepLen = Math.hypot(stepX, stepY);
                const cap = maxSpd * 1.28;
                if (stepLen > cap) {
                    stepX = (stepX / stepLen) * cap;
                    stepY = (stepY / stepLen) * cap;
                }
                p.vx = stepX;
                p.vy = stepY;
                p.x += stepX * delta;
                p.y += stepY * delta;
            } else {
                const decay = Math.exp(-CONFIG.playerFriction * delta);
                p.vx *= decay;
                p.vy *= decay;
                if (Math.abs(p.vx) < 4) p.vx = 0;
                if (Math.abs(p.vy) < 4) p.vy = 0;
                p.x += p.vx * delta;
                p.y += p.vy * delta;
            }

            const minX = p.width * 0.48;
            const maxX = WIDTH - p.width * 0.48;
            const minY = 122;
            const maxY = HEIGHT - 46;

            if (p.x < minX) { p.x = minX; p.vx = 0; }
            else if (p.x > maxX) { p.x = maxX; p.vx = 0; }
            if (p.y < minY) { p.y = minY; p.vy = 0; }
            else if (p.y > maxY) { p.y = maxY; p.vy = 0; }

            const targetTilt = clamp(p.vx / CONFIG.playerMaxSpeed, -1, 1) * 0.14;
            p.tilt += (targetTilt - p.tilt) * Math.min(1, delta * 14);

            // Update playable Touhou character animation state machine
            p.animTime += delta;
            if (p.animLock > 0) {
                p.animLock = Math.max(0, p.animLock - delta);
            }
            if (Math.abs(p.vx) > 25) {
                p.facing = p.vx > 0 ? 1 : -1;
            }
            if (p.animLock <= 0) {
                const desired = Math.abs(p.vx) > 85 ? "move" : "idle";
                if (p.animState !== desired) {
                    p.animState = desired;
                    p.animTime = 0;
                }
            }

            const firing =
                store.cheats.autoFire ||
                input.keys.has("Space") ||
                input.keys.has("KeyJ") ||
                input.keys.has("KeyZ") ||
                input.touchFire ||
                input.pointerActive;

            if (firing && sim.fireCooldown <= 0) fire();
        }

        function updateSpawning(delta) {
            // Once a Boss is active, regular minions NEVER spawn — only Boss explicitly summons minions!
            if (sim.enemies.some((e) => e.isBoss)) {
                return;
            }
            if (sim.mode === "campaign" && sim.campaignKills >= sim.campaignTarget) {
                return;
            }
            sim.spawnTimer -= delta;
            if (sim.spawnTimer <= 0) {
                spawnEnemy();
                sim.spawnTimer = getSpawnInterval();
            }
        }

        function updateBullets(delta) {
            // Find Boss or nearest enemy for homing talismans/missiles
            const bossTarget = sim.enemies.find((e) => e.isBoss) || null;
            for (const b of sim.bullets) {
                if (b.homing && sim.enemies.length > 0) {
                    let target = bossTarget;
                    if (!target) {
                        let bestD = Infinity;
                        for (const e of sim.enemies) {
                            const d2 = (e.x - b.x) * (e.x - b.x) + (e.y - b.y) * (e.y - b.y);
                            if (d2 < bestD) { bestD = d2; target = e; }
                        }
                    }
                    if (target) {
                        const desiredA = Math.atan2(target.y - b.y, target.x - b.x);
                        const curA = Math.atan2(b.vy, b.vx);
                        let diffA = desiredA - curA;
                        while (diffA > Math.PI) diffA -= Math.PI * 2;
                        while (diffA < -Math.PI) diffA += Math.PI * 2;
                        const nextA = curA + clamp(diffA, -8.5 * delta, 8.5 * delta);
                        const spd = b.speed || 740;
                        b.vx = Math.cos(nextA) * spd;
                        b.vy = Math.sin(nextA) * spd;
                    }
                }
                b.x += b.vx * delta;
                b.y += b.vy * delta;
                b.age += delta;
            }

            // Time Stop suspends ALL enemy bullets cleanly in mid-air!
            if (sim.buffs.timeStop > 0) return;

            const bulletDelta = sim.buffs.slowMo > 0 ? delta * 0.42 : delta;

            for (let i = sim.enemyBullets.length - 1; i >= 0; i -= 1) {
                const b = sim.enemyBullets[i];
                b.age += bulletDelta;
                b.spin += bulletDelta * (b.frozen ? 1.2 : 4.5);

                if (b.frozen) {
                    b.x += b.vx * bulletDelta;
                    b.y += b.vy * bulletDelta;
                    continue;
                }

                if (b.freezeAt > 0 && b.age >= b.freezeAt && b.age < b.resumeAt) continue;
                if (b.freezeAt > 0 && b.age >= b.resumeAt && !b.resumed) {
                    b.resumed = true;
                    if (b.reaimAfterFreeze) {
                        b.angle = Math.atan2(sim.player.y - b.y, sim.player.x - b.x) + randomBetween(-0.18, 0.18);
                    }
                    b.speed *= 1.16;
                    b.vx = Math.cos(b.angle) * b.speed;
                    b.vy = Math.sin(b.angle) * b.speed;
                }

                if (b.angularVel !== 0) {
                    b.angle += b.angularVel * bulletDelta;
                    b.vx = Math.cos(b.angle) * b.speed;
                    b.vy = Math.sin(b.angle) * b.speed;
                }

                if (b.splitAt > 0 && b.age >= b.splitAt) {
                    sim.enemyBullets.splice(i, 1);
                    createRing(b.x, b.y, DANMAKU_COLORS[b.splitColor]?.main || "#ffd466", 34, 0.25);
                    for (let k = 0; k < b.splitCount; k += 1) {
                        spawnDanmaku({
                            x: b.x, y: b.y,
                            angle: (Math.PI * 2 * k) / b.splitCount,
                            speed: 195,
                            shape: "star",
                            color: b.splitColor
                        });
                    }
                    continue;
                }

                if (b.waveAmp > 0) {
                    const perpX = -Math.sin(b.angle);
                    const perpY = Math.cos(b.angle);
                    const w = Math.cos(b.age * b.waveFreq) * b.waveAmp;
                    b.x += (b.vx + perpX * w) * bulletDelta;
                    b.y += (b.vy + perpY * w) * bulletDelta;
                } else {
                    b.x += b.vx * bulletDelta;
                    b.y += b.vy * bulletDelta;
                }
            }
        }

        function updateLasers(delta) {
            if (sim.lasers.length === 0) return;
            if (sim.buffs.timeStop > 0) return;
            const dt = sim.buffs.slowMo > 0 ? delta * 0.55 : delta;
            for (let i = sim.lasers.length - 1; i >= 0; i -= 1) {
                const l = sim.lasers[i];
                l.age += dt;
                if (l.age >= l.warnDuration + l.activeDuration) {
                    sim.lasers.splice(i, 1);
                }
            }
        }

        function updateEnemies(delta) {
            if (sim.buffs.timeStop > 0) return;
            for (const e of sim.enemies) {
                e.hitFlash = Math.max(0, e.hitFlash - delta);

                if (e.frozenTimer > 0) {
                    const prev = e.frozenTimer;
                    e.frozenTimer = Math.max(0, e.frozenTimer - delta);
                    if (prev > 0 && e.frozenTimer === 0) {
                        createExplosion(e.x, e.y, "#93c5fd", e.isBoss ? 22 : 10);
                    }
                    continue;
                }

                if (e.isBoss) {
                    e.animTime += delta;
                    if (e.animLock > 0) {
                        e.animLock = Math.max(0, e.animLock - delta);
                    }
                    e.prevX = e.x;
                    if (!e.entered) {
                        e.y = Math.min(e.targetY, e.y + e.speed * delta);
                        if (e.y >= e.targetY) {
                            e.y = e.targetY;
                            e.entered = true;
                        }
                    } else {
                        e.phase += e.frequency * delta;
                        e.x = WIDTH / 2 + Math.sin(e.phase) * e.drift;
                        e.y = e.targetY + Math.sin(e.phase * 1.9) * 14;

                        // Smooth facing direction with hysteresis so animated Boss never rapid-flips
                        const vx = (e.x - e.prevX) / Math.max(0.001, delta);
                        if (Math.abs(vx) > 55) {
                            e.facing = vx > 0 ? 1 : -1;
                        } else if (Math.abs(sim.player.x - e.x) > 42) {
                            e.facing = sim.player.x > e.x ? 1 : -1;
                        }

                        const spell = e.spells[e.phaseIndex];
                        e.fireTimer -= delta;
                        if (e.fireTimer <= 0) {
                            e.patternTick += 1;
                            setBossAnim(e, "cast", 0.62);
                            executeDanmakuPattern(e, spell.primaryPattern, spell.palette, e.patternTick);
                            if (spell.secondaryPattern && e.patternTick % 3 === 0) {
                                executeDanmakuPattern(e, spell.secondaryPattern, [spell.palette[1] || "cyan", spell.palette[0]], e.patternTick);
                            }
                            const hpRatio = e.hp / e.maxHp;
                            e.fireTimer = hpRatio < 0.45 ? spell.fireInterval * 0.80 : spell.fireInterval;
                        }

                        // Boss explicit minion summon skill
                        e.summonTimer -= delta;
                        if (e.summonTimer <= 0) {
                            summonBossMinions(e);
                            e.summonTimer = randomBetween(8.5, 11.5);
                        }

                        if (!e.droppedHalf && e.hp <= e.maxHp * 0.5) {
                            e.droppedHalf = true;
                            maybeDropPowerup(e);
                        }

                        if (e.animLock <= 0) {
                            const desired = Math.abs(vx) > 75 ? "move" : "idle";
                            if (e.animState !== desired) {
                                e.animState = desired;
                                e.animTime = 0;
                            }
                        }
                    }
                } else {
                    e.y += e.speed * delta;
                    e.rotation += e.rotationSpeed * delta;
                    e.x = clamp(e.baseX + Math.sin(sim.elapsed * e.frequency + e.phase) * e.drift, e.radius + 8, WIDTH - e.radius - 8);
                    if (e.fireInterval > 0 && e.y > 40 && e.y < HEIGHT * 0.62) {
                        e.fireTimer -= delta;
                        if (e.fireTimer <= 0) {
                            const angle = Math.atan2(sim.player.y - e.y, sim.player.x - e.x);
                            spawnDanmaku({ x: e.x, y: e.y + e.radius * 0.5, angle, speed: 245, shape: "orb", color: "violet" });
                            e.fireTimer = e.fireInterval;
                        }
                    }
                }
            }
        }

        function updatePowerups(delta) {
            const p = sim.player;
            const pocActive = p.y < HEIGHT * 0.34;
            for (const item of sim.powerups) {
                const dx = p.x - item.x;
                const dy = p.y - item.y;
                const dist = Math.hypot(dx, dy);
                const isCore = item.type === "power" || item.type === "point" || item.type === "lifePiece" || item.type === "bombPiece" || item.type === "fullPower";
                if ((pocActive && isCore) || (p.focused && dist < 155) || dist < 96) {
                    const pull = pocActive ? 540 : 380;
                    const len = Math.max(1, dist);
                    item.x += (dx / len) * pull * delta;
                    item.y += (dy / len) * pull * delta;
                } else {
                    item.y += item.vy * delta;
                }
                item.age += delta;
            }
        }

        function updateEffects(delta) {
            const drag = Math.exp(-1.1 * delta);
            for (const p of sim.particles) {
                p.x += p.vx * delta;
                p.y += p.vy * delta;
                p.vx *= drag;
                p.vy *= drag;
                p.life -= delta;
            }
            sim.particles = sim.particles.filter((p) => p.life > 0).slice(-320);

            for (const r of sim.rings) r.age += delta;
            sim.rings = sim.rings.filter((r) => r.age < r.duration);

            for (const ft of sim.floatingTexts) {
                ft.y -= ft.vy * delta;
                ft.age += delta;
            }
            sim.floatingTexts = sim.floatingTexts.filter((t) => t.age < t.duration);
        }

        function resolveCollisions() {
            const p = sim.player;

            for (let ei = sim.enemies.length - 1; ei >= 0; ei -= 1) {
                if (sim.status !== "running") return;
                if (ei >= sim.enemies.length) {
                    ei = sim.enemies.length;
                    continue;
                }
                const enemy = sim.enemies[ei];
                if (!enemy) continue;
                let destroyed = false;

                for (let bi = sim.bullets.length - 1; bi >= 0; bi -= 1) {
                    const b = sim.bullets[bi];
                    const dx = enemy.x - b.x;
                    const dy = enemy.y - b.y;
                    const hitR = enemy.radius * 0.8 + b.radius;
                    if (dx * dx + dy * dy <= hitR * hitR) {
                        sim.bullets.splice(bi, 1);
                        sim.shotsHit += 1;
                        enemy.hp -= b.damage;
                        enemy.hitFlash = 0.09;
                        if (enemy.hp <= 0) {
                            if (enemy.isBoss && enemy.phaseIndex < enemy.spells.length - 1) {
                                advanceBossPhase(enemy);
                                break;
                            }
                            sim.enemies.splice(ei, 1);
                            destroyEnemy(enemy);
                            destroyed = true;
                            break;
                        } else {
                            createExplosion(b.x, b.y, "#ffffff", 4);
                            AudioEngine.playArmorHit();
                        }
                    }
                }

                if (destroyed || sim.status !== "running") continue;

                const colX = Math.abs(enemy.x - p.x) < enemy.radius * 0.62 + p.width * 0.26;
                const colY = Math.abs(enemy.y - p.y) < enemy.radius * 0.62 + p.height * 0.26;
                if (colX && colY) {
                    if (!enemy.isBoss) {
                        sim.enemies.splice(ei, 1);
                        createExplosion(enemy.x, enemy.y, "#ff9d3f", 18);
                    }
                    damagePlayer();
                }
            }

            if (sim.status !== "running") return;

            const coreHitboxR = 4.6;
            const grazeR = 34;
            const bossForReflect = sim.enemies.find((e) => e.isBoss) || sim.enemies[0] || null;

            for (let i = sim.enemyBullets.length - 1; i >= 0; i -= 1) {
                const b = sim.enemyBullets[i];
                const dx = b.x - p.x;
                const dy = b.y - p.y;
                const distSq = dx * dx + dy * dy;

                // 1. Frozen white snowflakes deal ZERO damage! Touching them shatters them harmlessly for tiny score!
                if (b.frozen) {
                    const touchR = b.radius + 26;
                    if (distSq <= touchR * touchR) {
                        sim.enemyBullets.splice(i, 1);
                        addScore(15);
                        if (sim.particles.length < 300) {
                            sim.particles.push({
                                x: b.x, y: b.y,
                                vx: randomBetween(-50, 50), vy: randomBetween(-60, 20),
                                size: 7, life: 0.24, maxLife: 0.24, color: "#e0f7ff"
                            });
                        }
                    }
                    continue;
                }

                // 2. 消弹护盾 (Erase Shield): erases any enemy bullet touching the 62px barrier!
                if (sim.buffs.eraseShield > 0 && distSq <= (b.radius + 62) * (b.radius + 62)) {
                    sim.enemyBullets.splice(i, 1);
                    addScore(40);
                    if (sim.particles.length < 300) {
                        sim.particles.push({
                            x: b.x, y: b.y,
                            vx: randomBetween(-60, 60), vy: randomBetween(-60, 60),
                            size: 9, life: 0.24, maxLife: 0.24, color: "#34d399"
                        });
                    }
                    continue;
                }

                // 3. 反弹符 (Reflect Amulet): bounces enemy bullet right back at the Boss as player damage!
                if (sim.buffs.reflect > 0 && distSq <= (b.radius + 68) * (b.radius + 68)) {
                    sim.enemyBullets.splice(i, 1);
                    const targetAngle = bossForReflect
                        ? Math.atan2(bossForReflect.y - b.y, bossForReflect.x - b.x)
                        : -Math.PI / 2;
                    sim.bullets.push({
                        x: b.x, y: b.y,
                        vx: Math.cos(targetAngle) * 760,
                        vy: Math.sin(targetAngle) * 760,
                        radius: 9,
                        damage: 2.8,
                        style: "overdrive",
                        homing: Boolean(bossForReflect),
                        speed: 760,
                        age: 0
                    });
                    addScore(55);
                    if (sim.particles.length < 300) {
                        sim.particles.push({
                            x: b.x, y: b.y,
                            vx: randomBetween(-70, 70), vy: randomBetween(-70, 70),
                            size: 10, life: 0.26, maxLife: 0.26, color: "#fb923c"
                        });
                    }
                    continue;
                }

                // 4. 弹幕吸收器 (Danmaku Absorber): pulls & absorbs up to 24 bullets into Power + Bomb charge!
                if (sim.buffs.absorber > 0 && sim.absorberCount < CONFIG.absorberMaxCount && distSq <= (b.radius + 125) * (b.radius + 125)) {
                    sim.enemyBullets.splice(i, 1);
                    sim.absorberCount += 1;
                    addScore(45);
                    if (sim.power < CONFIG.maxPower) {
                        sim.power = Math.min(CONFIG.maxPower, Number((sim.power + 0.04).toFixed(2)));
                    }
                    if (sim.absorberCount % 12 === 0) {
                        sim.bombPieces += 1;
                        if (sim.bombPieces >= CONFIG.piecesPerBomb) {
                            sim.bombPieces = 0;
                            if (sim.bombs < CONFIG.maxBombsCap) sim.bombs += 1;
                        }
                        addFloatingText(p.x, p.y - 44, "吸弹充能 · 能量+!", "#c084fc", 17);
                    }
                    if (sim.absorberCount >= CONFIG.absorberMaxCount) {
                        sim.buffs.absorber = 0;
                        addFloatingText(p.x, p.y - 54, "吸收器满载完成!", "#c084fc", 19);
                    }
                    continue;
                }

                // 5. 反射结界 (Deflect Barrier): bends & redirects nearby enemy bullets smoothly away!
                if (sim.buffs.deflect > 0 && !b.deflected && distSq <= (b.radius + 108) * (b.radius + 108)) {
                    b.deflected = true;
                    const pushAngle = Math.atan2(dy, dx);
                    const spd = Math.max(210, b.speed || 220);
                    b.angle = pushAngle;
                    b.vx = Math.cos(pushAngle) * spd;
                    b.vy = Math.sin(pushAngle) * spd;
                    b.angularVel = 0;
                    b.waveAmp = 0;
                    b.color = "cyan";
                    addScore(25);
                    continue;
                }

                const hitR = b.radius * 0.68 + coreHitboxR;
                if (distSq <= hitR * hitR) {
                    sim.enemyBullets.splice(i, 1);
                    damagePlayer();
                    if (sim.status !== "running") return;
                    continue;
                }

                if (!b.grazed && distSq <= (b.radius + grazeR) * (b.radius + grazeR)) {
                    b.grazed = true;
                    sim.graze += 1;
                    sim.grazeMeter += 1;
                    addScore(30);
                    AudioEngine.playGraze();
                    sim.particles.push({
                        x: (p.x + b.x) / 2,
                        y: (p.y + b.y) / 2,
                        vx: randomBetween(-90, 90),
                        vy: randomBetween(-90, 90),
                        size: 9,
                        life: 0.22,
                        maxLife: 0.22,
                        color: "#ffffff"
                    });
                    if (sim.grazeMeter >= CONFIG.grazePerBomb) {
                        sim.grazeMeter = 0;
                        if (sim.bombs < CONFIG.maxBombsCap) {
                            sim.bombs += 1;
                            addFloatingText(p.x, p.y - 46, isClassic() ? "擦弹充能 · 核炮 +1!" : "擦弹充能 · 灵击 +1!", "#e879f9", 18);
                            AudioEngine.playPowerup();
                        }
                    }
                }
            }

            // Enemy Active Telegraph Laser collision (only lethal AFTER warnDuration!)
            for (const l of sim.lasers) {
                if (l.age < l.warnDuration) continue;
                const dirX = Math.cos(l.angle);
                const dirY = Math.sin(l.angle);
                const relX = p.x - l.x;
                const relY = p.y - l.y;
                const proj = relX * dirX + relY * dirY;
                if (proj < 0 || proj > 1200) continue;
                const perpDist = Math.abs(relX * (-dirY) + relY * dirX);
                if (perpDist <= l.width * 0.42 + coreHitboxR) {
                    damagePlayer();
                    if (sim.status !== "running") return;
                } else if (!l.grazed && perpDist <= l.width * 0.5 + grazeR) {
                    l.grazed = true;
                    sim.graze += 2;
                    addScore(50);
                    AudioEngine.playGraze();
                }
            }

            for (let i = sim.powerups.length - 1; i >= 0; i -= 1) {
                const item = sim.powerups[i];
                const dx = item.x - p.x;
                const dy = item.y - p.y;
                const pickupR = item.radius + p.width * 0.48;
                if (dx * dx + dy * dy <= pickupR * pickupR) {
                    sim.powerups.splice(i, 1);
                    collectPowerup(item);
                    if (sim.status !== "running") return;
                }
            }
        }

        function removeExpiredObjects() {
            sim.bullets = sim.bullets.filter((b) => b.y > -60 && b.x > -60 && b.x < WIDTH + 60);
            sim.enemyBullets = sim.enemyBullets.filter((b) => b.y < HEIGHT + 50 && b.y > -50 && b.x > -50 && b.x < WIDTH + 50);
            sim.powerups = sim.powerups.filter((p) => p.y < HEIGHT + 40);

            for (let ei = sim.enemies.length - 1; ei >= 0; ei -= 1) {
                const enemy = sim.enemies[ei];
                if (!enemy.isBoss && enemy.y - enemy.radius > HEIGHT) {
                    sim.enemies.splice(ei, 1);
                    sim.combo = 0;
                    damagePlayer();
                    syncStoreHud();
                }
            }
        }

        // =====================================================================
        // FX Helpers
        // =====================================================================
        function createMuzzleParticles(x, y, style) {
            const color =
                style === "rapid" ? "#b88cff" :
                style === "overdrive" ? "#ffd466" :
                style === "crimson" ? "#ff4d6d" :
                style === "emerald" ? "#4ade80" :
                "#38e8ff";
            for (let i = 0; i < 3; i += 1) {
                sim.particles.push({
                    x: x + randomBetween(-8, 8), y,
                    vx: randomBetween(-40, 40),
                    vy: randomBetween(20, 90),
                    size: randomBetween(4, 8),
                    life: randomBetween(0.10, 0.18),
                    maxLife: 0.18,
                    color: i === 0 ? "#ffffff" : color
                });
            }
        }

        function createExplosion(x, y, color, amount) {
            for (let i = 0; i < amount; i += 1) {
                const angle = Math.random() * Math.PI * 2;
                const speed = randomBetween(65, 290);
                const life = randomBetween(0.28, 0.65);
                sim.particles.push({
                    x, y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    size: randomBetween(7, 19),
                    life,
                    maxLife: life,
                    color: i % 4 === 0 ? "#ffffff" : color
                });
            }
        }

        function createRing(x, y, color, maxRadius, duration) {
            sim.rings.push({ x, y, color, maxRadius, age: 0, duration });
        }

        function addFloatingText(x, y, text, color = "#ffffff", size = 16) {
            sim.floatingTexts.push({
                x: clamp(x, 86, WIDTH - 86),
                y, text, color, size,
                vy: 56,
                age: 0,
                duration: 1.0
            });
        }

        // =====================================================================
        // High-FPS Renderer (With Real Hisoutensoku BGs, Spell Domains & Sprites!)
        // =====================================================================
        function draw() {
            if (!ctx) return;
            ctx.clearRect(0, 0, WIDTH, HEIGHT);
            ctx.save();

            if (sim.screenShake > 0.2) {
                ctx.translate(
                    randomBetween(-sim.screenShake, sim.screenShake),
                    randomBetween(-sim.screenShake, sim.screenShake)
                );
            }

            drawBackground();
            drawMasterSpark();
            drawPlayerLaserCannon();
            drawPowerups();
            drawBullets();
            drawEnemies();
            drawEnemyLasers();
            drawPlayer();
            drawEnemyBullets();
            drawRings();
            drawParticles();
            drawFloatingTexts();
            drawStageBanner();

            if (sim.buffs.timeStop > 0) {
                ctx.fillStyle = "rgba(139, 92, 246, 0.14)";
                ctx.fillRect(0, 0, WIDTH, HEIGHT);
            } else if (sim.buffs.slowMo > 0) {
                ctx.fillStyle = "rgba(99, 102, 241, 0.09)";
                ctx.fillRect(0, 0, WIDTH, HEIGHT);
            }

            if (sim.hitFlash > 0.01) {
                ctx.fillStyle = `rgba(${sim.flashColor}, ${sim.hitFlash * 0.24})`;
                ctx.fillRect(0, 0, WIDTH, HEIGHT);
            }

            ctx.restore();
        }

        function drawBackground() {
            const bgCanvas = SpriteCache.getChapterBg(sim.bgPath);
            if (bgCanvas) {
                ctx.drawImage(bgCanvas, 0, 0);
            } else {
                ctx.fillStyle = "#081220";
                ctx.fillRect(0, 0, WIDTH, HEIGHT);
            }

            // During Boss Spell Card, overlay official Hisoutensoku Spell Card domain texture (when not pure classic mode)!
            if (store.themeMode !== "classic" && sim.bossSpawned && !sim.bossDefeated && sim.spellBgPath) {
                const spellImg = SpriteCache.getSpellBg(sim.spellBgPath);
                if (spellImg) {
                    ctx.save();
                    ctx.globalAlpha = 0.22;
                    ctx.globalCompositeOperation = "screen";
                    const tileSize = 256;
                    const offsetY = (sim.elapsed * 32) % tileSize;
                    const offsetX = (sim.elapsed * 18) % tileSize;
                    for (let x = -tileSize; x < WIDTH + tileSize; x += tileSize) {
                        for (let y = -tileSize; y < HEIGHT + tileSize; y += tileSize) {
                            ctx.drawImage(spellImg, x + offsetX, y + offsetY, tileSize, tileSize);
                        }
                    }
                    ctx.restore();
                }
            }

            for (const star of stars) {
                const alpha = 0.22 + (Math.sin(sim.elapsed * star.twinkle + star.phase) + 1) * 0.24;
                ctx.fillStyle = `rgba(${star.tint}, ${alpha.toFixed(2)})`;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();
            }

            const nearDanger = sim.enemies.some((e) => !e.isBoss && e.y + e.radius > DEFENSE_LINE_Y - 170);
            const pulse = nearDanger ? 0.35 + (Math.sin(sim.elapsed * 14) + 1) * 0.28 : 0.14;
            ctx.strokeStyle = nearDanger
                ? `rgba(255, 77, 109, ${pulse.toFixed(2)})`
                : "rgba(56, 232, 255, 0.14)";
            ctx.lineWidth = nearDanger ? 2.5 : 1.75;
            ctx.setLineDash([10, 16]);
            ctx.beginPath();
            ctx.moveTo(0, DEFENSE_LINE_Y);
            ctx.lineTo(WIDTH, DEFENSE_LINE_Y);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        function drawSciFiBossRing(x, y, radius, color, elapsed) {
            ctx.save();
            ctx.translate(x, y);
            ctx.globalCompositeOperation = "lighter";
            ctx.rotate(elapsed * 0.65);
            ctx.strokeStyle = color;
            ctx.globalAlpha = 0.48;
            ctx.lineWidth = 2.4;
            ctx.setLineDash([18, 12]);
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.rotate(-elapsed * 1.2);
            ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
            ctx.lineWidth = 1.6;
            for (let i = 0; i < 4; i += 1) {
                const a = (Math.PI / 2) * i;
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * (radius - 10), Math.sin(a) * (radius - 10));
                ctx.lineTo(Math.cos(a) * (radius + 10), Math.sin(a) * (radius + 10));
                ctx.stroke();
            }
            ctx.restore();
        }

        function drawMagicCircle(x, y, radius, color, elapsed) {
            ctx.save();
            ctx.translate(x, y);
            ctx.globalCompositeOperation = "lighter";

            ctx.save();
            ctx.rotate(elapsed * 0.75);
            ctx.strokeStyle = color;
            ctx.globalAlpha = 0.52;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.stroke();

            ctx.setLineDash([8, 8]);
            ctx.beginPath();
            ctx.arc(0, 0, radius * 0.86, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.globalAlpha = 0.38;
            for (const offset of [0, Math.PI / 3]) {
                ctx.beginPath();
                for (let i = 0; i < 3; i += 1) {
                    const a = offset + (Math.PI * 2 * i) / 3;
                    const px = Math.cos(a) * radius * 0.84;
                    const py = Math.sin(a) * radius * 0.84;
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.closePath();
                ctx.stroke();
            }
            ctx.restore();

            ctx.save();
            ctx.rotate(-elapsed * 1.15);
            ctx.strokeStyle = "#ffffff";
            ctx.globalAlpha = 0.28;
            ctx.lineWidth = 1.5;
            drawStarPath(ctx, 0, 0, 8, radius * 0.68, radius * 0.48);
            ctx.stroke();
            ctx.restore();

            ctx.restore();
        }

        function drawPlayerLaserCannon() {
            if (sim.buffs.laserCannon <= 0) return;
            const p = sim.player;
            const pulse = 1 + Math.sin(sim.elapsed * 32) * 0.14;
            const beamW = 30 * pulse;
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            const grad = ctx.createLinearGradient(p.x - beamW / 2, 0, p.x + beamW / 2, 0);
            grad.addColorStop(0, "rgba(34, 211, 238, 0)");
            grad.addColorStop(0.28, "rgba(34, 211, 238, 0.7)");
            grad.addColorStop(0.5, "#ffffff");
            grad.addColorStop(0.72, "rgba(34, 211, 238, 0.7)");
            grad.addColorStop(1, "rgba(34, 211, 238, 0)");
            ctx.fillStyle = grad;
            ctx.fillRect(p.x - beamW / 2, 0, beamW, p.y - 26);
            ctx.restore();
        }

        function drawEnemyLasers() {
            if (sim.lasers.length === 0) return;
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            for (const l of sim.lasers) {
                const len = 1150;
                const ex = l.x + Math.cos(l.angle) * len;
                const ey = l.y + Math.sin(l.angle) * len;
                if (l.age < l.warnDuration) {
                    // Clear glowing telegraph warning line (提前离开激光路径)
                    const progress = l.age / l.warnDuration;
                    const blink = 0.45 + Math.abs(Math.sin(l.age * 16)) * 0.45;
                    ctx.strokeStyle = l.color;
                    ctx.globalAlpha = blink;
                    ctx.lineWidth = 2 + progress * 2;
                    ctx.setLineDash([12, 10]);
                    ctx.beginPath();
                    ctx.moveTo(l.x, l.y);
                    ctx.lineTo(ex, ey);
                    ctx.stroke();
                    ctx.setLineDash([]);
                    // Origin charge core
                    ctx.fillStyle = "#ffffff";
                    ctx.globalAlpha = 0.85;
                    ctx.beginPath();
                    ctx.arc(l.x, l.y, 6 + progress * 10, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    const activeT = (l.age - l.warnDuration) / l.activeDuration;
                    const scaleW = activeT < 0.14 ? activeT / 0.14 : activeT > 0.78 ? (1 - activeT) / 0.22 : 1;
                    // Outer energy aura
                    ctx.strokeStyle = l.color;
                    ctx.globalAlpha = 0.75 * scaleW;
                    ctx.lineWidth = l.width * 1.9 * scaleW;
                    ctx.lineCap = "round";
                    ctx.beginPath();
                    ctx.moveTo(l.x, l.y);
                    ctx.lineTo(ex, ey);
                    ctx.stroke();
                    // Blazing white core
                    ctx.strokeStyle = "#ffffff";
                    ctx.globalAlpha = 0.96 * scaleW;
                    ctx.lineWidth = l.width * 0.72 * scaleW;
                    ctx.beginPath();
                    ctx.moveTo(l.x, l.y);
                    ctx.lineTo(ex, ey);
                    ctx.stroke();
                }
            }
            ctx.restore();
        }

        function drawMasterSpark() {
            const sp = sim.masterSpark;
            if (!sp) return;
            const t = sp.age / sp.duration;
            const widthFactor = t < 0.15 ? t / 0.15 : t > 0.75 ? (1 - t) / 0.25 : 1;
            const beamW = 210 * widthFactor;

            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            const grad = ctx.createLinearGradient(sp.x - beamW / 2, 0, sp.x + beamW / 2, 0);
            grad.addColorStop(0, "rgba(56, 232, 255, 0)");
            grad.addColorStop(0.22, "rgba(56, 232, 255, 0.55)");
            grad.addColorStop(0.45, "rgba(255, 224, 120, 0.85)");
            grad.addColorStop(0.5, "#ffffff");
            grad.addColorStop(0.55, "rgba(255, 224, 120, 0.85)");
            grad.addColorStop(0.78, "rgba(232, 121, 249, 0.55)");
            grad.addColorStop(1, "rgba(232, 121, 249, 0)");

            ctx.fillStyle = grad;
            ctx.fillRect(sp.x - beamW / 2, 0, beamW, sim.player.y - 18);
            ctx.restore();
        }

        const ANIM_FPS = { idle: 10, move: 12, cast: 13, spell: 11, hit: 11 };

        function drawAnimatedSokuSprite(charKey, stateName, animTime, targetH, facing = 1, filterStr = "none") {
            const animData = window.SokuAnims?.[charKey];
            const sheet = SpriteCache.getSokuSheet(charKey);
            if (!animData || !sheet) return false;

            const rawState = animData.states[stateName];
            const stateFrames = Array.isArray(rawState) ? rawState : rawState?.frames;
            const rawIdle = animData.states.idle;
            const idleFrames = Array.isArray(rawIdle) ? rawIdle : rawIdle?.frames;
            const frames = stateFrames?.length ? stateFrames : idleFrames;
            if (!frames || frames.length === 0) return false;

            const fps = ANIM_FPS[stateName] || 10;
            const rawIdx = Math.floor(animTime * fps);
            // Loop idle/move smoothly; hold final dramatic frame on spell/hit/cast
            const idx = (stateName === "idle" || stateName === "move")
                ? rawIdx % frames.length
                : Math.min(frames.length - 1, rawIdx);
            const [sx, sy, sw, sh] = frames[idx];

            // Scale consistently around reference body height (~105px in Soku pixel space)
            const scale = targetH / 106;
            const dw = Math.round(sw * scale);
            const dh = Math.round(sh * scale);

            ctx.save();
            if (facing < 0) ctx.scale(-1, 1);
            ctx.imageSmoothingEnabled = false;
            if (filterStr !== "none") ctx.filter = filterStr;
            // Anchor cleanly by bottom-center so outstretched wings/weapons never jitter feet/core
            ctx.drawImage(sheet, sx, sy, sw, sh, -dw / 2, -dh + targetH * 0.52, dw, dh);
            ctx.filter = "none";
            ctx.imageSmoothingEnabled = true;
            ctx.restore();
            return true;
        }

        function drawPlayer() {
            const p = sim.player;
            if (p.invulnerable > 0 && Math.floor(p.invulnerable * 14) % 2 === 0) return;

            const fighter = getFighter();
            const isTouhouChar = fighter.key !== "rocket";

            ctx.save();
            ctx.translate(p.x, p.y + p.recoil + (isTouhouChar ? Math.sin(sim.elapsed * 5) * 3 : 0));
            ctx.rotate(p.tilt);

            const auraColor = store.cheats.invincible
                ? "#b88cff"
                : sim.buffs.barrier > 0
                    ? "#4ade80"
                    : sim.buffs.overdrive > 0
                        ? "#ff9d3f"
                        : fighter.color;

            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            ctx.globalAlpha = store.cheats.invincible || sim.buffs.barrier > 0 ? 0.54 : 0.30;
            ctx.drawImage(SpriteCache.getGlow(auraColor), -60, -60, 120, 120);
            ctx.restore();

            if (isTouhouChar) {
                const drewAnim = drawAnimatedSokuSprite(fighter.key, p.animState, p.animTime, 82, p.facing, "none");
                if (!drewAnim) {
                    const sokuImg = SpriteCache.getSokuSprite(fighter.sprite);
                    if (sokuImg) {
                        const scale = 88 / Math.max(sokuImg.naturalWidth, sokuImg.naturalHeight);
                        const dw = Math.round(sokuImg.naturalWidth * scale);
                        const dh = Math.round(sokuImg.naturalHeight * scale);
                        ctx.imageSmoothingEnabled = false;
                        ctx.drawImage(sokuImg, -dw / 2, -dh / 2, dw, dh);
                        ctx.imageSmoothingEnabled = true;
                    }
                }
            } else {
                const flamePulse = 14 + Math.sin(sim.elapsed * 42) * 5;
                const flameColor = sim.buffs.overdrive > 0 ? "#ffd466" : "#38e8ff";
                ctx.save();
                ctx.globalCompositeOperation = "lighter";
                for (const tx of [-13, 13]) {
                    const flame = ctx.createLinearGradient(tx, 26, tx, 26 + flamePulse + 14);
                    flame.addColorStop(0, "#ffffff");
                    flame.addColorStop(0.45, flameColor);
                    flame.addColorStop(1, "rgba(56, 232, 255, 0)");
                    ctx.fillStyle = flame;
                    ctx.beginPath();
                    ctx.moveTo(tx - 5, 26);
                    ctx.lineTo(tx + 5, 26);
                    ctx.lineTo(tx, 28 + flamePulse + 14);
                    ctx.closePath();
                    ctx.fill();
                }
                ctx.restore();

                if (SpriteCache.cache.player) {
                    ctx.drawImage(SpriteCache.cache.player, -p.width / 2, -p.height / 2, p.width, p.height);
                }
            }

            if (store.cheats.invincible || sim.buffs.barrier > 0 || sim.buffs.invincible > 0) {
                ctx.strokeStyle = sim.buffs.invincible > 0
                    ? "rgba(253, 224, 71, 0.88)"
                    : store.cheats.invincible
                        ? "rgba(184, 140, 255, 0.72)"
                        : "rgba(74, 222, 128, 0.75)";
                ctx.lineWidth = sim.buffs.invincible > 0 ? 3.2 : 2.5;
                ctx.beginPath();
                ctx.arc(0, 0, p.width * 0.56 + Math.sin(sim.elapsed * 10) * 2.5, 0, Math.PI * 2);
                ctx.stroke();
            }

            // Tactical Counter-Danmaku Field Rings
            if (sim.buffs.eraseShield > 0) {
                ctx.strokeStyle = "rgba(52, 211, 153, 0.78)";
                ctx.lineWidth = 2.6;
                ctx.beginPath();
                ctx.arc(0, 0, 62, 0, Math.PI * 2);
                ctx.stroke();
            }
            if (sim.buffs.reflect > 0) {
                ctx.strokeStyle = "rgba(251, 146, 60, 0.82)";
                ctx.lineWidth = 2.6;
                ctx.setLineDash([10, 6]);
                ctx.beginPath();
                ctx.arc(0, 0, 68, 0, Math.PI * 2);
                ctx.stroke();
                ctx.setLineDash([]);
            }
            if (sim.buffs.deflect > 0) {
                ctx.strokeStyle = "rgba(96, 165, 250, 0.55)";
                ctx.lineWidth = 2;
                ctx.setLineDash([14, 10]);
                ctx.beginPath();
                ctx.arc(0, 0, 108, 0, Math.PI * 2);
                ctx.stroke();
                ctx.setLineDash([]);
            }
            if (sim.buffs.absorber > 0) {
                ctx.strokeStyle = "rgba(192, 132, 252, 0.62)";
                ctx.lineWidth = 2.2;
                ctx.setLineDash([6, 8]);
                ctx.beginPath();
                ctx.arc(0, 0, 125, 0, Math.PI * 2);
                ctx.stroke();
                ctx.setLineDash([]);
            }

            ctx.restore();

            // Iconic Touhou Hitbox Core & Focus Ring
            if (p.focused) {
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(sim.elapsed * 2.4);
                ctx.strokeStyle = "rgba(56, 232, 255, 0.62)";
                ctx.lineWidth = 1.6;
                ctx.setLineDash([6, 6]);
                ctx.beginPath();
                ctx.arc(0, 0, 28, 0, Math.PI * 2);
                ctx.stroke();
                ctx.setLineDash([]);

                ctx.fillStyle = "#ff2e55";
                ctx.beginPath();
                ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "#ffffff";
                ctx.beginPath();
                ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        function drawEnemies() {
            for (const e of sim.enemies) {
                if (e.isBoss) {
                    if (isClassic() || !e.charKey) {
                        drawSciFiBossRing(e.x, e.y, e.radius + 24, e.magicColor || "#ff4d6d", e.frozenTimer > 0 ? 0 : sim.elapsed);
                    } else {
                        drawMagicCircle(e.x, e.y, e.radius + 36, e.magicColor || "#ff4d6d", e.frozenTimer > 0 ? 0 : sim.elapsed);
                    }

                    const hasSheet = !isClassic() && Boolean(e.charKey && SpriteCache.getSokuSheet(e.charKey));
                    const sokuBoss = !isClassic() && !hasSheet && e.charKey && e.spritePath ? SpriteCache.getSokuSprite(e.spritePath) : null;
                    if (hasSheet || sokuBoss) {
                        ctx.save();
                        const hoverY = e.frozenTimer > 0 ? 0 : Math.sin(sim.elapsed * 3.8) * 5;
                        ctx.translate(e.x, e.y + hoverY);
                        ctx.globalCompositeOperation = "lighter";
                        ctx.globalAlpha = e.hitFlash > 0 ? 0.72 : 0.34;
                        ctx.drawImage(SpriteCache.getGlow(e.frozenTimer > 0 ? "#60a5fa" : (e.magicColor || "#ff4d6d")), -92, -92, 184, 184);
                        ctx.globalCompositeOperation = "source-over";
                        ctx.globalAlpha = 1;

                        const filterStr = e.hitFlash > 0
                            ? "brightness(2.0)"
                            : e.frozenTimer > 0
                                ? "hue-rotate(175deg) brightness(1.35) saturate(1.3)"
                                : "none";

                        if (hasSheet) {
                            const bossSpriteH = e.charKey === "namazu" ? 132 : 122;
                            drawAnimatedSokuSprite(e.charKey, e.animState || "idle", e.animTime || 0, bossSpriteH, e.facing || -1, filterStr);
                        } else {
                            const scale = 128 / Math.max(sokuBoss.naturalWidth, sokuBoss.naturalHeight);
                            const dw = Math.round(sokuBoss.naturalWidth * scale);
                            const dh = Math.round(sokuBoss.naturalHeight * scale);
                            ctx.imageSmoothingEnabled = false;
                            if (filterStr !== "none") ctx.filter = filterStr;
                            ctx.drawImage(sokuBoss, -dw / 2, -dh / 2, dw, dh);
                            ctx.filter = "none";
                            ctx.imageSmoothingEnabled = true;
                        }

                        // Crystalline Ice / Time-Lock Prism when Boss is frozen!
                        if (e.frozenTimer > 0) {
                            ctx.globalCompositeOperation = "lighter";
                            ctx.fillStyle = "rgba(147, 197, 253, 0.24)";
                            ctx.strokeStyle = "rgba(224, 247, 255, 0.88)";
                            ctx.lineWidth = 2.4;
                            ctx.beginPath();
                            for (let k = 0; k < 6; k += 1) {
                                const a = (Math.PI / 3) * k - Math.PI / 2;
                                const px = Math.cos(a) * (e.radius + 12);
                                const py = Math.sin(a) * (e.radius + 14);
                                if (k === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.closePath();
                            ctx.fill();
                            ctx.stroke();

                            // Freeze countdown arc
                            const ratio = clamp(e.frozenTimer / CONFIG.freezeBossDuration, 0, 1);
                            ctx.strokeStyle = "#38e8ff";
                            ctx.lineWidth = 3.5;
                            ctx.beginPath();
                            ctx.arc(0, 0, e.radius + 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
                            ctx.stroke();
                        }

                        ctx.restore();
                        continue;
                    }
                }

                ctx.save();
                ctx.translate(e.x, e.y);
                ctx.rotate(e.rotation);
                const sprite = e.hitFlash > 0 ? SpriteCache.cache.aliens.hit : SpriteCache.cache.aliens[e.type];
                if (sprite) {
                    const d = e.radius * 2.25;
                    if (e.frozenTimer > 0) ctx.filter = "hue-rotate(170deg) brightness(1.4)";
                    ctx.drawImage(sprite, -d / 2, -d / 2, d, d);
                    ctx.filter = "none";
                } else {
                    ctx.fillStyle = e.frozenTimer > 0 ? "#93c5fd" : e.isBoss ? "#ff4d6d" : "#a8e34a";
                    ctx.beginPath();
                    ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
                    ctx.fill();
                }
                if (e.frozenTimer > 0) {
                    ctx.strokeStyle = "rgba(224, 247, 255, 0.85)";
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(0, 0, e.radius + 4, 0, Math.PI * 2);
                    ctx.stroke();
                }
                ctx.restore();

                if (e.isBoss && e.frozenTimer > 0) {
                    // Crystalline ice prism for Classic Alien Boss when frozen
                    ctx.save();
                    ctx.translate(e.x, e.y);
                    ctx.globalCompositeOperation = "lighter";
                    ctx.fillStyle = "rgba(147, 197, 253, 0.24)";
                    ctx.strokeStyle = "rgba(224, 247, 255, 0.88)";
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    for (let k = 0; k < 6; k += 1) {
                        const a = (Math.PI / 3) * k - Math.PI / 2;
                        const px = Math.cos(a) * (e.radius + 14);
                        const py = Math.sin(a) * (e.radius + 16);
                        if (k === 0) ctx.moveTo(px, py);
                        else ctx.lineTo(px, py);
                    }
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    const ratio = clamp(e.frozenTimer / CONFIG.freezeBossDuration, 0, 1);
                    ctx.strokeStyle = "#38e8ff";
                    ctx.lineWidth = 3.5;
                    ctx.beginPath();
                    ctx.arc(0, 0, e.radius + 24, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
                    ctx.stroke();
                    ctx.restore();
                }

                if (!e.isBoss && e.maxHp > 1 && e.hp < e.maxHp) {
                    const bw = e.radius * 1.25;
                    const bx = e.x - bw / 2;
                    const by = e.y - e.radius - 12;
                    ctx.fillStyle = "rgba(2, 8, 18, 0.78)";
                    roundedRect(ctx, bx - 1, by - 1, bw + 2, 7, 3);
                    ctx.fill();
                    ctx.fillStyle = e.type === "elite" ? "#b88cff" : "#ff9d3f";
                    roundedRect(ctx, bx, by, bw * clamp(e.hp / e.maxHp, 0, 1), 5, 2.5);
                    ctx.fill();
                }
            }
        }

        function drawBullets() {
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            for (const b of sim.bullets) {
                const sprite = SpriteCache.cache.bullets[b.style] || SpriteCache.cache.bullets.normal;
                ctx.save();
                ctx.translate(b.x, b.y);
                ctx.rotate(Math.atan2(b.vy, b.vx) + Math.PI / 2);
                ctx.drawImage(sprite, -sprite.width / 2, -sprite.height / 2);
                ctx.restore();
            }
            ctx.restore();
        }

        function drawEnemyBullets() {
            if (sim.enemyBullets.length === 0) return;
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            for (const b of sim.enemyBullets) {
                const sprite = SpriteCache.getDanmaku(b.shape, b.color);
                if (b.shape === "orb" || b.shape === "bigOrb") {
                    ctx.drawImage(sprite, b.x - sprite.width / 2, b.y - sprite.height / 2);
                } else {
                    ctx.save();
                    ctx.translate(b.x, b.y);
                    ctx.rotate(b.shape === "star" ? b.spin : b.angle + Math.PI / 2);
                    ctx.drawImage(sprite, -sprite.width / 2, -sprite.height / 2);
                    ctx.restore();
                }
            }
            ctx.restore();
        }

        function drawPowerups() {
            for (const item of sim.powerups) {
                const meta = POWERUP_META[item.type];
                if (!meta) continue;
                const y = item.y + Math.sin(item.age * 6) * 3;
                ctx.save();
                ctx.translate(item.x, y);

                ctx.save();
                ctx.globalCompositeOperation = "lighter";
                ctx.globalAlpha = 0.65;
                ctx.drawImage(SpriteCache.getGlow(meta.color), -34, -34, 68, 68);
                ctx.restore();

                if (meta.shape === "square") {
                    // Authentic Touhou square P / Point / F / LifePiece / BombPiece item badge
                    const s = item.radius * 1.85;
                    ctx.fillStyle = meta.color;
                    roundedRect(ctx, -s / 2, -s / 2, s, s, 6);
                    ctx.fill();
                    ctx.strokeStyle = "#ffffff";
                    ctx.lineWidth = 2;
                    roundedRect(ctx, -s / 2, -s / 2, s, s, 6);
                    ctx.stroke();

                    ctx.fillStyle = "#ffffff";
                    ctx.font = '900 15px "Microsoft YaHei", system-ui, sans-serif';
                    ctx.textAlign = "center";
                    ctx.textBaseline = "middle";
                    ctx.fillText(meta.short, 0, 1);
                } else {
                    ctx.fillStyle = "rgba(6, 16, 30, 0.92)";
                    ctx.strokeStyle = meta.color;
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.arc(0, 0, item.radius, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = meta.color;
                    ctx.font = '900 14px "Microsoft YaHei", system-ui, sans-serif';
                    ctx.textAlign = "center";
                    ctx.textBaseline = "middle";
                    ctx.fillText(meta.short, 0, 1);
                }
                ctx.restore();
            }
        }

        function drawRings() {
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            for (const r of sim.rings) {
                const t = clamp(r.age / r.duration, 0, 1);
                const radius = 12 + r.maxRadius * (1 - Math.pow(1 - t, 3));
                ctx.globalAlpha = (1 - t) * 0.85;
                ctx.strokeStyle = r.color;
                ctx.lineWidth = Math.max(1.5, (1 - t) * 5);
                ctx.beginPath();
                ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.restore();
        }

        function drawParticles() {
            if (sim.particles.length === 0) return;
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            for (const p of sim.particles) {
                const alpha = clamp(p.life / p.maxLife, 0, 1);
                const size = p.size * (0.45 + alpha * 0.85);
                ctx.globalAlpha = alpha;
                ctx.drawImage(SpriteCache.getGlow(p.color), p.x - size / 2, p.y - size / 2, size, size);
            }
            ctx.restore();
        }

        function drawFloatingTexts() {
            if (sim.floatingTexts.length === 0) return;
            ctx.save();
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            for (const ft of sim.floatingTexts) {
                const t = clamp(ft.age / ft.duration, 0, 1);
                const alpha = t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3;
                ctx.globalAlpha = clamp(alpha, 0, 1);
                ctx.font = `900 ${ft.size}px Consolas, "Microsoft YaHei", sans-serif`;
                ctx.fillStyle = "rgba(2, 7, 16, 0.78)";
                ctx.fillText(ft.text, ft.x + 1.5, ft.y + 1.5);
                ctx.fillStyle = ft.color;
                ctx.fillText(ft.text, ft.x, ft.y);
            }
            ctx.restore();
        }

        function drawStageBanner() {
            const b = sim.banner;
            if (!b) return;
            const t = b.age / b.duration;
            const alpha = t < 0.14 ? t / 0.14 : t > 0.78 ? (1 - t) / 0.22 : 1;
            const y = HEIGHT * 0.36 - (1 - alpha) * 14;

            ctx.save();
            ctx.globalAlpha = clamp(alpha, 0, 1);
            ctx.fillStyle = "rgba(4, 11, 24, 0.82)";
            roundedRect(ctx, WIDTH / 2 - 270, y - 44, 540, 88, 16);
            ctx.fill();
            ctx.strokeStyle = b.accent;
            ctx.lineWidth = 1.6;
            ctx.stroke();

            ctx.textAlign = "center";
            ctx.fillStyle = b.accent;
            ctx.font = '800 12px Consolas, "Microsoft YaHei", sans-serif';
            ctx.fillText(b.eyebrow, WIDTH / 2, y - 14);
            ctx.fillStyle = "#ffffff";
            ctx.font = '900 24px "Microsoft YaHei", system-ui, sans-serif';
            ctx.fillText(b.title, WIDTH / 2, y + 18);
            ctx.restore();
        }

        // =====================================================================
        // Animation Loop & Input Wiring
        // =====================================================================
        function loop(now) {
            const delta = Math.min(0.034, Math.max(0, (now - previousTime) / 1000));
            previousTime = now;

            if (sim.status === "running") {
                update(delta);
            } else {
                for (const star of stars) {
                    star.y += star.speedY * 0.22 * delta;
                    if (star.y > HEIGHT + 4) {
                        star.y = -4;
                        star.x = Math.random() * WIDTH;
                    }
                }
                sim.elapsed += delta * 0.45;
            }
            draw();
            rafId = window.requestAnimationFrame(loop);
        }

        function handleKeyDown(event) {
            const activeTag = document.activeElement?.tagName;
            const overlayVisible = store.view !== "playing";

            if (activeTag === "INPUT" || activeTag === "SELECT") {
                if (event.code === "Escape") document.activeElement.blur();
                return;
            }
            if (activeTag === "BUTTON" && overlayVisible && (event.code === "Enter" || event.code === "Space")) {
                return;
            }

            const controls = [
                "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown",
                "KeyA", "KeyD", "KeyW", "KeyS",
                "Space", "KeyJ", "KeyZ", "KeyX", "KeyB",
                "ShiftLeft", "ShiftRight", "KeyP", "Escape", "KeyR", "F2"
            ];
            if (controls.includes(event.code)) event.preventDefault();

            if (event.code === "F2" && !event.repeat) {
                store.cheatOpen = !store.cheatOpen;
                store.musicOpen = false;
                return;
            }

            if ((event.code === "KeyP" || event.code === "Escape") && !event.repeat) {
                if (event.code === "Escape" && store.view === "ending") {
                    finishEndingSequence();
                    return;
                }
                if (store.cheatOpen) { store.cheatOpen = false; return; }
                if (store.musicOpen) { store.musicOpen = false; return; }
                if (event.code === "Escape" && store.view === "campaignSelect") {
                    showMainMenu();
                    return;
                }
                togglePause();
                return;
            }

            if ((event.code === "KeyX" || event.code === "KeyB") && sim.status === "running" && !event.repeat) {
                triggerSpellBomb();
                return;
            }

            if (event.code === "KeyR" && store.view === "result" && !event.repeat) {
                restartCurrentTask();
                return;
            }

            if (event.code === "Space" && store.view === "menu" && !event.repeat) {
                startSurvival();
                return;
            }

            input.keys.add(event.code);
        }

        function handleKeyUp(event) {
            input.keys.delete(event.code);
        }

        function handleVisibility() {
            if (document.hidden && sim.status === "running") {
                pauseGame();
            }
        }

        function updatePointerPos(event) {
            if (!canvas) return;
            const rect = canvas.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            const rx = (event.clientX - rect.left) / rect.width;
            const ry = (event.clientY - rect.top) / rect.height;
            const touchOffsetY = event.pointerType === "touch" ? -42 : 0;
            input.pointerX = clamp(rx * WIDTH, sim.player.width * 0.48, WIDTH - sim.player.width * 0.48);
            input.pointerY = clamp(ry * HEIGHT + touchOffsetY, 122, HEIGHT - 46);
        }

        function onPointerDown(event) {
            if (sim.status !== "running") return;
            if (event.button !== 0 && event.pointerType === "mouse") return;
            event.preventDefault();
            AudioEngine.unlock();
            input.pointerActive = true;
            input.pointerId = event.pointerId;
            updatePointerPos(event);
            canvas?.setPointerCapture?.(event.pointerId);
            canvas?.focus({ preventScroll: true });
        }

        function onPointerMove(event) {
            if (!input.pointerActive || event.pointerId !== input.pointerId) return;
            updatePointerPos(event);
        }

        function onPointerUp(event) {
            if (input.pointerId !== null && event.pointerId === input.pointerId) {
                input.pointerActive = false;
                input.pointerId = null;
            }
        }

        return {
            mount(canvasEl) {
                canvas = canvasEl;
                ctx = canvas.getContext("2d");
                canvas.addEventListener("pointerdown", onPointerDown);
                canvas.addEventListener("pointermove", onPointerMove);
                canvas.addEventListener("pointerup", onPointerUp);
                canvas.addEventListener("pointercancel", onPointerUp);
                canvas.addEventListener("lostpointercapture", onPointerUp);
                window.addEventListener("keydown", handleKeyDown, { passive: false });
                window.addEventListener("keyup", handleKeyUp);
                window.addEventListener("blur", resetInput);
                document.addEventListener("visibilitychange", handleVisibility);
                syncStoreHud();
                previousTime = performance.now();
                rafId = window.requestAnimationFrame(loop);
            },
            unmount() {
                if (rafId) window.cancelAnimationFrame(rafId);
                window.removeEventListener("keydown", handleKeyDown);
                window.removeEventListener("keyup", handleKeyUp);
                window.removeEventListener("blur", resetInput);
                document.removeEventListener("visibilitychange", handleVisibility);
                AudioEngine.pauseAll();
            },
            startSurvival,
            startCampaign,
            restartCurrentTask,
            showMainMenu,
            openCampaignSelect,
            pauseGame,
            resumeGame,
            togglePause,
            triggerSpellBomb,
            setDifficulty(key) {
                if (!DIFFICULTY_MAP[key]) return;
                store.difficulty = key;
                safeSet(STORAGE_KEYS.difficulty, key);
                announce(`难度已切换为：${DIFFICULTY_MAP[key].label}（${DIFFICULTY_MAP[key].en}）。`);
            },
            setFighter(key) {
                if (!FIGHTER_MAP[key]) return;
                store.fighter = key;
                safeSet(STORAGE_KEYS.fighter, key);
                if (key !== "rocket") {
                    SpriteCache.getSokuSheet(key);
                    SpriteCache.getSokuSprite(FIGHTER_MAP[key].sprite);
                }
                announce(`已切换自机：${FIGHTER_MAP[key].name}。`);
            },
            setThemeMode(mode) {
                if (!["dual", "classic", "touhou"].includes(mode)) return;
                store.themeMode = mode;
                safeSet(STORAGE_KEYS.themeMode, mode);
                if (mode === "classic") {
                    store.fighter = "rocket";
                    safeSet(STORAGE_KEYS.fighter, "rocket");
                    if (store.audio.track.startsWith("soku_")) {
                        AudioEngine.changeTrack("original");
                    }
                }
                if (sim.status === "running") {
                    if (mode === "classic") sim.bgPath = null;
                    else if (mode === "touhou") sim.bgPath = sim.mode === "campaign" ? getCampaignConfig().bg : CHAPTERS[0].bg;
                    else sim.bgPath = sim.mode === "campaign" && sim.campaignLevel % 2 === 0 ? getCampaignConfig().bg : null;
                }
                const names = { dual: "双主题融合", classic: "原版主题", touhou: "东方主题" };
                announce(`主题已切换为：${names[mode]}。`);
            },
            toggleSound() {
                store.audio.enabled = !store.audio.enabled;
                safeSet(STORAGE_KEYS.sound, store.audio.enabled ? "on" : "off");
                AudioEngine.applyVolume();
                if (store.audio.enabled) {
                    AudioEngine.unlock();
                    if (store.view === "ending") AudioEngine.playEndingMusic();
                    else if (sim.status === "levelComplete") AudioEngine.playVictory();
                    else AudioEngine.resumeActiveMusic();
                } else {
                    AudioEngine.pauseAll();
                }
            },
            setVolume(percent) {
                store.audio.volume = clamp(Math.round(percent), 0, 100);
                safeSet(STORAGE_KEYS.volume, store.audio.volume);
                AudioEngine.applyVolume();
            },
            changeTrack(key) {
                AudioEngine.changeTrack(key);
            },
            changeEndingTrack(key) {
                AudioEngine.changeEndingTrack(key);
            },
            setBossBgmEnabled(enabled) {
                store.audio.bossBgmEnabled = Boolean(enabled);
                safeSet(STORAGE_KEYS.bossBgmEnabled, store.audio.bossBgmEnabled ? "on" : "off");
                if (sim.status === "running") AudioEngine.resumeActiveMusic();
                announce(`Boss战原版东方BGM已${enabled ? "开启" : "关闭"}。`);
            },
            setBossThemeOverride(key) {
                if (key !== "auto" && !BOSS_THEME_MAP[key]) return;
                store.audio.bossThemeOverride = key;
                safeSet(STORAGE_KEYS.bossThemeOverride, key);
                if (key !== "auto") {
                    AudioEngine.previewBossTheme(key);
                } else if (sim.status === "running") {
                    AudioEngine.resumeActiveMusic();
                }
            },
            setCheat(name, enabled, label) {
                store.cheats[name] = enabled;
                if (enabled && sim.status === "running") {
                    sim.cheatUsed = true;
                    syncStoreHud();
                }
                announce(`${label}已${enabled ? "开启" : "关闭"}。`);
            },
            summonStageBossNow() {
                if (sim.mode !== "campaign" || sim.status !== "running" || sim.bossSpawned) return;
                sim.cheatUsed = true;
                sim.campaignKills = sim.campaignTarget;
                sim.enemies = [];
                spawnBoss(getCampaignConfig().boss);
                syncStoreHud();
            },
            dropFreezeItemsNow() {
                if (sim.status !== "running") return;
                sim.cheatUsed = true;
                spawnPowerupItem("freezeBullets", clamp(sim.player.x - 65, 60, WIDTH - 60), Math.max(150, sim.player.y - 170), 95);
                spawnPowerupItem("freezeBoss", clamp(sim.player.x + 65, 60, WIDTH - 60), Math.max(150, sim.player.y - 170), 95);
                announce("已空投「弹幕冻结（无害落雪）」与「冻结领主」道具！");
            },
            dropTacticalPackNow() {
                if (sim.status !== "running") return;
                sim.cheatUsed = true;
                const pack = ["fullPower", "laserCannon", "homing", "reflect", "eraseShield", "slowMo", "lifePiece", "bombPiece"];
                const baseY = Math.max(150, sim.player.y - 210);
                pack.forEach((type, idx) => {
                    const offset = (idx - (pack.length - 1) / 2) * 58;
                    spawnPowerupItem(type, clamp(sim.player.x + offset, 48, WIDTH - 48), baseY - (idx % 2) * 28, 92);
                });
                announce("已空投全套东方战术道具包（满火力/激光炮/追踪/反弹/消弹/减速/碎片）！");
            },
            skipCampaignLevel() {
                if (sim.mode !== "campaign" || sim.status !== "running") return;
                sim.cheatUsed = true;
                sim.campaignKills = sim.campaignTarget;
                sim.bossDefeated = true;
                sim.enemies = [];
                sim.enemyBullets = [];
                syncStoreHud();
                completeCampaignLevel();
            },
            unlockAllLevels() {
                store.progress.unlockedLevel = CAMPAIGN_LEVELS.length;
                safeSet(STORAGE_KEYS.unlockedLevel, store.progress.unlockedLevel);
                announce("已解锁全部 100 个闯关关卡！");
            },
            finishEndingSequence,
            previewEndingNow() {
                resetInput();
                AudioEngine.pauseMusic();
                AudioEngine.stopVictory();
                store.cheatOpen = false;
                store.musicOpen = false;
                store.hud.cutin = null;
                sim.status = "levelComplete";
                if (!store.result || !store.result.isFinalLevel) {
                    store.result = {
                        mode: "campaign",
                        outcome: "victory",
                        stars: 3,
                        isFinalLevel: true,
                        difficultyLabel: getDiff().label,
                        difficultyEn: getDiff().en,
                        level: CAMPAIGN_LEVELS.length,
                        levelName: getActiveLevels()[CAMPAIGN_LEVELS.length - 1].name,
                        bossName: getActiveLevels()[CAMPAIGN_LEVELS.length - 1].boss.name,
                        fighterName: getFighter().name,
                        score: Math.max(sim.score, store.progress.campaignBest || 128000),
                        maxCombo: Math.max(sim.maxCombo, 64),
                        graze: Math.max(sim.graze, 180),
                        accuracy: "88%",
                        timeStr: "03:45",
                        cheatUsed: true
                    };
                }
                AudioEngine.playEndingMusic();
                store.view = "ending";
                syncStoreHud();
                announce("正在播放第 100 关通关结局演出，按 ESC 可随时跳过。");
            },
            setTouchControl(prop, active) {
                if (active) {
                    AudioEngine.unlock();
                    canvas?.focus({ preventScroll: true });
                }
                input[prop] = active;
            }
        };
    }

    window.AlienGameData = {
        CONFIG,
        TRACKS,
        ENDING_TRACKS,
        POWERUP_META,
        DIFFICULTIES,
        DIFFICULTY_MAP,
        FIGHTERS,
        FIGHTER_MAP,
        BOSS_THEMES,
        CHAPTERS,
        CLASSIC_CHAPTERS,
        CAMPAIGN_LEVELS,
        CLASSIC_LEVELS
    };
    window.createAlienEngine = createAlienEngine;
})();
