(() => {
    "use strict";

    const canvas = document.querySelector("#gameCanvas");
    const ctx = canvas.getContext("2d");

    const ui = {
        score: document.querySelector("#scoreValue"),
        best: document.querySelector("#bestValue"),
        level: document.querySelector("#levelValue"),
        levelLabel: document.querySelector("#levelLabel"),
        lives: document.querySelector("#livesValue"),
        combo: document.querySelector("#comboValue"),
        comboLabel: document.querySelector("#comboLabel"),
        mode: document.querySelector("#modeValue"),
        overlay: document.querySelector("#overlay"),
        overlayEyebrow: document.querySelector("#overlayEyebrow"),
        overlayTitle: document.querySelector("#overlayTitle"),
        overlayText: document.querySelector("#overlayText"),
        primaryButton: document.querySelector("#primaryButton"),
        secondaryButton: document.querySelector("#secondaryButton"),
        pauseButton: document.querySelector("#pauseButton"),
        soundButton: document.querySelector("#soundButton"),
        musicSelect: document.querySelector("#musicSelect"),
        announcement: document.querySelector("#announcement")
    };

    const cheats = {
        invincible: false,
        rapidFire: false,
        autoFire: false
    };

    const cheatUi = installCheatMenu();
    const WIDTH = canvas.width;
    const HEIGHT = canvas.height;
    const BEST_SCORE_KEY = "rocket-alien-best-score-v4";
    const SOUND_KEY = "rocket-alien-sound-v4";
    const MUSIC_KEY = "rocket-alien-music-v4";

    const CONFIG = {
        maxLives: 3,
        playerSpeed: 540,
        bulletSpeed: 820,
        initialSpawnDelay: 0.75,
        baseSpawnInterval: 1.18,
        minSpawnInterval: 0.36,
        baseEnemySpeed: 92,
        scorePerLevel: 1100
    };

    const TRACKS = {
        original: {
            label: "原版背景音乐",
            source: "assets/bgm.mp3"
        },
        service: {
            label: "Service Games 2005",
            source: "assets/music-service-games-2005.mp3"
        },
        id: {
            label: "id",
            source: "assets/music-id.mp3"
        },
        unrest: {
            label: "Unrest",
            source: "assets/music-unrest.mp3"
        }
    };

    const CAMPAIGN_LEVELS = [
        { name: "边境预警", target: 10, spawn: 1.25, speedBonus: 0, driftScale: 0.72 },
        { name: "轨道试探", target: 14, spawn: 1.15, speedBonus: 12, driftScale: 0.80 },
        { name: "陨石伏击", target: 18, spawn: 1.05, speedBonus: 24, driftScale: 0.88 },
        { name: "双线进攻", target: 22, spawn: 0.96, speedBonus: 36, driftScale: 0.96 },
        { name: "赤色风暴", target: 26, spawn: 0.87, speedBonus: 50, driftScale: 1.05 },
        { name: "深空包围", target: 30, spawn: 0.78, speedBonus: 64, driftScale: 1.14 },
        { name: "虫群来袭", target: 34, spawn: 0.70, speedBonus: 80, driftScale: 1.23 },
        { name: "基地危机", target: 38, spawn: 0.62, speedBonus: 96, driftScale: 1.34 },
        { name: "最后防线", target: 42, spawn: 0.54, speedBonus: 114, driftScale: 1.46 },
        { name: "外星母潮", target: 50, spawn: 0.46, speedBonus: 132, driftScale: 1.60 }
    ];

    const images = {
        background: loadImage("assets/battlefield.png"),
        player: loadImage("assets/player.png"),
        alien: loadImage("assets/alien.png")
    };

    let selectedTrack = readStoredTrack();
    const music = new Audio(TRACKS[selectedTrack].source);
    music.loop = true;
    music.preload = "auto";
    music.volume = 0.22;

    const explosionSound = new Audio("assets/explosion.mp3");
    explosionSound.preload = "auto";
    explosionSound.volume = 0.48;

    const victorySound = new Audio("assets/victory.mp3");
    victorySound.preload = "auto";
    victorySound.volume = 0.32;

    const input = {
        keys: new Set(),
        touchLeft: false,
        touchRight: false,
        touchFire: false
    };

    const stars = Array.from({ length: 64 }, () => ({
        x: Math.random() * WIDTH,
        y: Math.random() * HEIGHT,
        radius: Math.random() * 1.4 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.8 + 0.3
    }));

    let soundEnabled = readStoredSound();
    let state = createState("ready");
    let previousTime = performance.now();
    let primaryAction = () => {};
    let secondaryAction = null;

    function installCheatMenu() {
        const stylesheet = document.createElement("link");
        stylesheet.rel = "stylesheet";
        stylesheet.href = "cheats.css";
        document.head.appendChild(stylesheet);

        const menu = document.createElement("div");
        menu.className = "cheat-menu";

        const button = document.createElement("button");
        button.type = "button";
        button.className = "utility-button cheat-button";
        button.textContent = "作弊菜单";
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-controls", "cheatPanel");

        const panel = document.createElement("div");
        panel.id = "cheatPanel";
        panel.className = "cheat-panel";
        panel.hidden = true;

        const heading = document.createElement("p");
        heading.className = "cheat-heading";
        heading.textContent = "作弊功能";

        const hint = document.createElement("p");
        hint.className = "cheat-hint";
        hint.textContent = "只在主动开启后生效，按 F2 可快速打开。";

        const invincible = createCheatToggle("无敌护盾");
        const rapidFire = createCheatToggle("极速射击");
        const autoFire = createCheatToggle("自动射击");

        const skipLevel = document.createElement("button");
        skipLevel.type = "button";
        skipLevel.className = "cheat-action";
        skipLevel.textContent = "直接完成本关";
        skipLevel.disabled = true;

        panel.appendChild(heading);
        panel.appendChild(hint);
        panel.appendChild(invincible.label);
        panel.appendChild(rapidFire.label);
        panel.appendChild(autoFire.label);
        panel.appendChild(skipLevel);
        menu.appendChild(button);
        menu.appendChild(panel);
        document.querySelector(".header-actions").appendChild(menu);

        return {
            menu,
            button,
            panel,
            invincible: invincible.input,
            rapidFire: rapidFire.input,
            autoFire: autoFire.input,
            skipLevel
        };
    }

    function createCheatToggle(text) {
        const label = document.createElement("label");
        label.className = "cheat-toggle";

        const inputElement = document.createElement("input");
        inputElement.type = "checkbox";

        const copy = document.createElement("span");
        copy.textContent = text;

        label.appendChild(inputElement);
        label.appendChild(copy);
        return { label, input: inputElement };
    }

    function loadImage(source) {
        const image = new Image();
        image.src = source;
        return image;
    }

    function createState(status, options = {}) {
        const mode = options.mode || null;
        const campaignLevel = clamp(options.campaignLevel || 1, 1, CAMPAIGN_LEVELS.length);
        const campaign = CAMPAIGN_LEVELS[campaignLevel - 1];

        return {
            status,
            mode,
            score: options.score || 0,
            lives: CONFIG.maxLives,
            level: mode === "campaign" ? campaignLevel : 1,
            combo: 0,
            elapsed: 0,
            spawnTimer: CONFIG.initialSpawnDelay,
            fireCooldown: 0,
            damageCooldown: 0,
            screenShake: 0,
            hitFlash: 0,
            bestScore: readBestScore(),
            campaignLevel,
            campaignKills: 0,
            campaignTarget: campaign.target,
            levelStartScore: options.levelStartScore || 0,
            player: {
                x: WIDTH / 2,
                y: HEIGHT - 86,
                width: 82,
                height: 82,
                invulnerable: 0
            },
            bullets: [],
            enemies: [],
            particles: []
        };
    }

    function readBestScore() {
        try {
            const value = Number.parseInt(localStorage.getItem(BEST_SCORE_KEY) || "0", 10);
            return Number.isFinite(value) && value > 0 ? value : 0;
        } catch {
            return 0;
        }
    }

    function saveBestScore(score) {
        try {
            localStorage.setItem(BEST_SCORE_KEY, String(score));
        } catch {
            // The game remains playable when storage is unavailable.
        }
    }

    function readStoredSound() {
        try {
            return localStorage.getItem(SOUND_KEY) !== "off";
        } catch {
            return true;
        }
    }

    function saveSoundPreference() {
        try {
            localStorage.setItem(SOUND_KEY, soundEnabled ? "on" : "off");
        } catch {
            // The preference still works for the current session.
        }
    }

    function readStoredTrack() {
        try {
            const key = localStorage.getItem(MUSIC_KEY) || "original";
            return TRACKS[key] ? key : "original";
        } catch {
            return "original";
        }
    }

    function saveTrackPreference() {
        try {
            localStorage.setItem(MUSIC_KEY, selectedTrack);
        } catch {
            // The chosen track still works for the current session.
        }
    }

    function resetInput() {
        input.keys.clear();
        input.touchLeft = false;
        input.touchRight = false;
        input.touchFire = false;
    }

    function beginGame(mode, campaignLevel = 1, startingScore = 0) {
        const bestScore = Math.max(state.bestScore, readBestScore());
        state = createState("running", {
            mode,
            campaignLevel,
            score: startingScore,
            levelStartScore: startingScore
        });
        state.bestScore = bestScore;
        resetInput();
        stopVictorySound();
        hideOverlay();
        closeCheatMenu();
        ui.pauseButton.disabled = false;
        ui.pauseButton.textContent = "暂停";
        previousTime = performance.now();
        canvas.focus({ preventScroll: true });
        updateHud();
        updateCheatUi();
        playMusic();

        if (mode === "campaign") {
            const config = getCampaignConfig();
            announce(`第 ${campaignLevel} 关，${config.name}，目标击落 ${config.target} 个怪物。`);
        } else {
            announce("生存任务开始，守住火星防线。");
        }
    }

    function startSurvival() {
        beginGame("survival", 1, 0);
    }

    function startCampaign(level = 1, startingScore = 0) {
        beginGame("campaign", level, startingScore);
    }

    function restartCurrentTask() {
        if (state.mode === "campaign") {
            startCampaign(state.campaignLevel, state.levelStartScore);
        } else {
            startSurvival();
        }
    }

    function showMainMenu() {
        music.pause();
        stopVictorySound();
        resetInput();
        closeCheatMenu();
        state = createState("ready");
        ui.pauseButton.disabled = true;
        ui.pauseButton.textContent = "暂停";
        updateHud();
        updateCheatUi();
        showOverlay({
            eyebrow: "SELECT MISSION",
            title: "选择任务模式",
            text: "生存模式延续无限升级玩法；闯关模式包含 1–10 关，每关胜利后可以重玩或进入下一关。",
            primaryLabel: "生存模式",
            secondaryLabel: "闯关模式",
            onPrimary: startSurvival,
            onSecondary: () => startCampaign(1, 0)
        });
    }

    function pauseGame() {
        if (state.status !== "running") {
            return;
        }

        state.status = "paused";
        music.pause();
        closeCheatMenu();
        ui.pauseButton.textContent = "继续";
        updateCheatUi();
        showOverlay({
            eyebrow: "MISSION PAUSED",
            title: "任务已暂停",
            text: "战场时间已经冻结。准备好后继续任务。",
            primaryLabel: "继续任务",
            onPrimary: resumeGame
        });
        announce("游戏已暂停。");
    }

    function resumeGame() {
        if (state.status !== "paused") {
            return;
        }

        state.status = "running";
        ui.pauseButton.textContent = "暂停";
        hideOverlay();
        previousTime = performance.now();
        canvas.focus({ preventScroll: true });
        updateCheatUi();
        playMusic();
        announce("继续任务。");
    }

    function togglePause() {
        if (state.status === "running") {
            pauseGame();
        } else if (state.status === "paused") {
            resumeGame();
        }
    }

    function endGame() {
        state.status = "over";
        resetInput();
        music.pause();
        closeCheatMenu();
        ui.pauseButton.disabled = true;
        ui.pauseButton.textContent = "暂停";
        saveBestScore(state.bestScore);
        updateCheatUi();

        if (state.mode === "campaign") {
            showOverlay({
                eyebrow: `CAMPAIGN ${state.campaignLevel}/10`,
                title: `第 ${state.campaignLevel} 关挑战失败`,
                text: `本关击落 ${state.campaignKills}/${state.campaignTarget}，当前总分 ${formatScore(state.score)}。`,
                primaryLabel: "重新挑战",
                secondaryLabel: "返回主菜单",
                onPrimary: restartCurrentTask,
                onSecondary: showMainMenu
            });
            announce(`第 ${state.campaignLevel} 关挑战失败。`);
        } else {
            showOverlay({
                eyebrow: "SURVIVAL COMPLETE",
                title: "防线失守",
                text: `本次得分 ${formatScore(state.score)}，最高纪录 ${formatScore(state.bestScore)}。再次出击，刷新纪录。`,
                primaryLabel: "再次出击",
                secondaryLabel: "返回主菜单",
                onPrimary: startSurvival,
                onSecondary: showMainMenu
            });
            announce(`生存模式结束，得分 ${state.score}。`);
        }
    }

    function completeCampaignLevel() {
        if (state.status !== "running" || state.mode !== "campaign") {
            return;
        }

        state.status = "levelComplete";
        resetInput();
        music.pause();
        closeCheatMenu();
        ui.pauseButton.disabled = true;
        ui.pauseButton.textContent = "暂停";
        playVictorySound();
        updateHud();
        updateCheatUi();

        const isFinalLevel = state.campaignLevel === CAMPAIGN_LEVELS.length;
        const currentLevel = state.campaignLevel;
        const restartScore = state.levelStartScore;
        const nextScore = state.score;

        showOverlay({
            eyebrow: isFinalLevel ? "CAMPAIGN COMPLETE" : `LEVEL ${currentLevel} CLEAR`,
            title: isFinalLevel ? "十关全部通关！" : `第 ${currentLevel} 关胜利`,
            text: isFinalLevel
                ? `你已完成全部十关，最终得分 ${formatScore(state.score)}。`
                : `本关目标已完成，累计得分 ${formatScore(state.score)}。可以重玩本关或进入第 ${currentLevel + 1} 关。`,
            primaryLabel: "重新开始",
            secondaryLabel: isFinalLevel ? "返回主菜单" : "下一关",
            onPrimary: () => startCampaign(currentLevel, restartScore),
            onSecondary: isFinalLevel
                ? showMainMenu
                : () => startCampaign(currentLevel + 1, nextScore)
        });

        announce(isFinalLevel ? "十关全部通关。" : `第 ${currentLevel} 关胜利。`);
    }

    function showOverlay({
        eyebrow,
        title,
        text,
        primaryLabel,
        secondaryLabel = "",
        onPrimary,
        onSecondary = null
    }) {
        ui.overlayEyebrow.textContent = eyebrow;
        ui.overlayTitle.textContent = title;
        ui.overlayText.textContent = text;
        ui.primaryButton.textContent = primaryLabel;
        ui.secondaryButton.textContent = secondaryLabel;
        ui.secondaryButton.hidden = !secondaryLabel || !onSecondary;
        primaryAction = onPrimary;
        secondaryAction = onSecondary;
        ui.overlay.classList.add("is-visible");
    }

    function hideOverlay() {
        ui.overlay.classList.remove("is-visible");
    }

    function playMusic() {
        if (!soundEnabled || state.status !== "running") {
            return;
        }

        music.play().catch(() => {
            // Browsers may require another direct user gesture before audio starts.
        });
    }

    function playExplosion() {
        if (!soundEnabled) {
            return;
        }

        explosionSound.currentTime = 0;
        explosionSound.play().catch(() => {
            // Sound is optional and never blocks gameplay.
        });
    }

    function playVictorySound() {
        if (!soundEnabled) {
            return;
        }

        victorySound.currentTime = 0;
        victorySound.play().catch(() => {
            // Victory feedback remains visible if sound playback is blocked.
        });
    }

    function stopVictorySound() {
        victorySound.pause();
        victorySound.currentTime = 0;
    }

    function toggleSound() {
        soundEnabled = !soundEnabled;
        saveSoundPreference();
        updateSoundButton();

        if (soundEnabled) {
            if (state.status === "levelComplete") {
                playVictorySound();
            } else {
                playMusic();
            }
        } else {
            music.pause();
            explosionSound.pause();
            victorySound.pause();
        }
    }

    function changeTrack(trackKey) {
        if (!TRACKS[trackKey] || trackKey === selectedTrack) {
            return;
        }

        selectedTrack = trackKey;
        saveTrackPreference();
        music.pause();
        music.src = TRACKS[selectedTrack].source;
        music.currentTime = 0;
        music.load();
        playMusic();
        announce(`背景音乐已切换为 ${TRACKS[selectedTrack].label}。`);
    }

    function updateSoundButton() {
        ui.soundButton.textContent = soundEnabled ? "声音：开" : "声音：关";
        ui.soundButton.setAttribute("aria-pressed", String(soundEnabled));
    }

    function updateMusicSelect() {
        ui.musicSelect.value = selectedTrack;
    }

    function toggleCheatMenu() {
        const willOpen = cheatUi.panel.hidden;
        cheatUi.panel.hidden = !willOpen;
        cheatUi.button.setAttribute("aria-expanded", String(willOpen));
        updateCheatUi();
    }

    function closeCheatMenu() {
        cheatUi.panel.hidden = true;
        cheatUi.button.setAttribute("aria-expanded", "false");
    }

    function updateCheatUi() {
        const active = cheats.invincible || cheats.rapidFire || cheats.autoFire;
        cheatUi.button.textContent = active ? "作弊：开" : "作弊菜单";
        cheatUi.invincible.checked = cheats.invincible;
        cheatUi.rapidFire.checked = cheats.rapidFire;
        cheatUi.autoFire.checked = cheats.autoFire;
        cheatUi.skipLevel.disabled = !(state.mode === "campaign" && state.status === "running");

        if (active) {
            cheatUi.button.classList.add("is-active");
        } else {
            cheatUi.button.classList.remove("is-active");
        }
    }

    function setCheat(name, enabled, label) {
        cheats[name] = enabled;
        updateCheatUi();
        announce(`${label}已${enabled ? "开启" : "关闭"}。`);
    }

    function skipCampaignLevel() {
        if (state.mode !== "campaign" || state.status !== "running") {
            announce("“直接完成本关”只在闯关进行时可用。");
            return;
        }

        state.campaignKills = state.campaignTarget;
        updateHud();
        completeCampaignLevel();
    }

    function getCampaignConfig() {
        return CAMPAIGN_LEVELS[state.campaignLevel - 1];
    }

    function spawnEnemy() {
        const radius = randomBetween(34, 50);
        let speed;
        let driftMaximum;

        if (state.mode === "campaign") {
            const config = getCampaignConfig();
            speed = CONFIG.baseEnemySpeed + config.speedBonus + randomBetween(0, 55);
            driftMaximum = Math.min(90, (18 + state.campaignLevel * 5) * config.driftScale);
        } else {
            const levelBoost = (state.level - 1) * 13;
            speed = CONFIG.baseEnemySpeed + levelBoost + randomBetween(0, 55);
            driftMaximum = Math.min(70, 18 + state.level * 5);
        }

        const safeMargin = radius + 18;
        state.enemies.push({
            baseX: randomBetween(safeMargin, WIDTH - safeMargin),
            x: WIDTH / 2,
            y: -radius - 16,
            radius,
            speed,
            drift: randomBetween(6, Math.max(7, driftMaximum)),
            frequency: randomBetween(0.75, 1.55),
            phase: Math.random() * Math.PI * 2,
            rotation: randomBetween(-0.08, 0.08),
            rotationSpeed: randomBetween(-0.32, 0.32)
        });
    }

    function getSpawnInterval() {
        if (state.mode === "campaign") {
            return getCampaignConfig().spawn * randomBetween(0.84, 1.16);
        }

        const scaled = CONFIG.baseSpawnInterval - (state.level - 1) * 0.075;
        return Math.max(CONFIG.minSpawnInterval, scaled) * randomBetween(0.84, 1.16);
    }

    function fire() {
        const player = state.player;
        const weaponLevel = state.mode === "campaign" ? state.campaignLevel : state.level;
        const spread =
            weaponLevel >= 7 ? [-0.18, 0, 0.18] :
            weaponLevel >= 4 ? [-0.075, 0.075] :
            [0];

        for (const angle of spread) {
            state.bullets.push({
                x: player.x,
                y: player.y - player.height * 0.43,
                vx: Math.sin(angle) * CONFIG.bulletSpeed,
                vy: -Math.cos(angle) * CONFIG.bulletSpeed,
                radius: 7,
                age: 0
            });
        }

        state.fireCooldown = cheats.rapidFire
            ? 0.045
            : Math.max(0.085, 0.19 - weaponLevel * 0.006);
        createMuzzleParticles(player.x, player.y - player.height * 0.42);
    }

    function update(delta) {
        state.elapsed += delta;
        state.fireCooldown = Math.max(0, state.fireCooldown - delta);
        state.damageCooldown = Math.max(0, state.damageCooldown - delta);
        state.player.invulnerable = Math.max(0, state.player.invulnerable - delta);
        state.screenShake = Math.max(0, state.screenShake - delta * 28);
        state.hitFlash = Math.max(0, state.hitFlash - delta * 2.8);

        updatePlayer(delta);

        state.spawnTimer -= delta;
        if (state.spawnTimer <= 0) {
            spawnEnemy();
            state.spawnTimer = getSpawnInterval();
        }

        for (const bullet of state.bullets) {
            bullet.x += bullet.vx * delta;
            bullet.y += bullet.vy * delta;
            bullet.age += delta;
        }

        for (const enemy of state.enemies) {
            enemy.y += enemy.speed * delta;
            enemy.rotation += enemy.rotationSpeed * delta;
            enemy.x = enemy.baseX + Math.sin(state.elapsed * enemy.frequency + enemy.phase) * enemy.drift;
            enemy.x = clamp(enemy.x, enemy.radius, WIDTH - enemy.radius);
        }

        updateParticles(delta);
        resolveCollisions();
        removeExpiredObjects();
    }

    function updatePlayer(delta) {
        const movingLeft = input.keys.has("ArrowLeft") || input.keys.has("KeyA") || input.touchLeft;
        const movingRight = input.keys.has("ArrowRight") || input.keys.has("KeyD") || input.touchRight;
        const firing = cheats.autoFire || input.keys.has("Space") || input.touchFire;
        const direction = Number(movingRight) - Number(movingLeft);
        const player = state.player;

        player.x += direction * CONFIG.playerSpeed * delta;
        player.x = clamp(player.x, player.width * 0.52, WIDTH - player.width * 0.52);

        if (firing && state.fireCooldown <= 0) {
            fire();
        }
    }

    function resolveCollisions() {
        for (let enemyIndex = state.enemies.length - 1; enemyIndex >= 0; enemyIndex -= 1) {
            const enemy = state.enemies[enemyIndex];
            let destroyed = false;

            for (let bulletIndex = state.bullets.length - 1; bulletIndex >= 0; bulletIndex -= 1) {
                const bullet = state.bullets[bulletIndex];
                const dx = enemy.x - bullet.x;
                const dy = enemy.y - bullet.y;
                const hitRadius = enemy.radius * 0.78 + bullet.radius;

                if (dx * dx + dy * dy <= hitRadius * hitRadius) {
                    state.bullets.splice(bulletIndex, 1);
                    state.enemies.splice(enemyIndex, 1);
                    destroyEnemy(enemy);
                    destroyed = true;
                    break;
                }
            }

            if (destroyed || state.status !== "running") {
                continue;
            }

            const player = state.player;
            const collisionX = Math.abs(enemy.x - player.x) < enemy.radius * 0.68 + player.width * 0.32;
            const collisionY = Math.abs(enemy.y - player.y) < enemy.radius * 0.68 + player.height * 0.31;

            if (collisionX && collisionY) {
                state.enemies.splice(enemyIndex, 1);
                createExplosion(enemy.x, enemy.y, "#ff9d3f", 18);
                damagePlayer();
            }
        }
    }

    function destroyEnemy(enemy) {
        state.combo += 1;
        const comboBonus = Math.min(450, Math.max(0, state.combo - 1) * 25);
        state.score += 100 + comboBonus;
        state.screenShake = Math.max(state.screenShake, 5);
        state.hitFlash = 0.18;
        createExplosion(enemy.x, enemy.y, state.combo >= 5 ? "#5ee7f7" : "#ff9d3f", 24);
        playExplosion();

        if (state.score > state.bestScore) {
            state.bestScore = state.score;
            saveBestScore(state.bestScore);
        }

        if (state.mode === "campaign") {
            state.campaignKills += 1;
        } else {
            const nextLevel = Math.floor(state.score / CONFIG.scorePerLevel) + 1;
            if (nextLevel > state.level) {
                state.level = nextLevel;
                state.spawnTimer = Math.min(state.spawnTimer, 0.35);
                announce(`进入第 ${state.level} 级。`);
            }
        }

        updateHud();

        if (state.mode === "campaign" && state.campaignKills >= state.campaignTarget) {
            completeCampaignLevel();
        }
    }

    function damagePlayer() {
        if (state.damageCooldown > 0 || state.status !== "running") {
            return;
        }

        if (cheats.invincible) {
            state.damageCooldown = 0.3;
            state.player.invulnerable = 0.32;
            state.screenShake = 3;
            createExplosion(state.player.x, state.player.y, "#5ee7f7", 8);
            announce("无敌护盾已抵消伤害。");
            return;
        }

        state.damageCooldown = 0.85;
        state.player.invulnerable = 1.3;
        state.lives -= 1;
        state.combo = 0;
        state.screenShake = 14;
        state.hitFlash = 0.46;
        createExplosion(state.player.x, state.player.y, "#ff5573", 28);
        updateHud();

        if (state.lives <= 0) {
            endGame();
        } else {
            announce(`护盾受损，还剩 ${state.lives} 点。`);
        }
    }

    function removeExpiredObjects() {
        state.bullets = state.bullets.filter((bullet) =>
            bullet.y > -50 && bullet.x > -50 && bullet.x < WIDTH + 50
        );

        for (let enemyIndex = state.enemies.length - 1; enemyIndex >= 0; enemyIndex -= 1) {
            const enemy = state.enemies[enemyIndex];
            if (enemy.y - enemy.radius > HEIGHT) {
                state.enemies.splice(enemyIndex, 1);
                state.combo = 0;
                damagePlayer();
                updateHud();
            }
        }
    }

    function createMuzzleParticles(x, y) {
        for (let index = 0; index < 6; index += 1) {
            state.particles.push({
                x: x + randomBetween(-7, 7),
                y,
                vx: randomBetween(-35, 35),
                vy: randomBetween(35, 100),
                size: randomBetween(2, 5),
                life: randomBetween(0.12, 0.24),
                maxLife: 0.24,
                color: index % 2 === 0 ? "#5ee7f7" : "#ffffff"
            });
        }
    }

    function createExplosion(x, y, color, amount) {
        for (let index = 0; index < amount; index += 1) {
            const angle = Math.random() * Math.PI * 2;
            const speed = randomBetween(70, 270);
            const life = randomBetween(0.34, 0.72);
            state.particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: randomBetween(2.5, 8),
                life,
                maxLife: life,
                color: index % 4 === 0 ? "#ffffff" : color
            });
        }
    }

    function updateParticles(delta) {
        for (const particle of state.particles) {
            particle.x += particle.vx * delta;
            particle.y += particle.vy * delta;
            particle.vx *= 0.985;
            particle.vy *= 0.985;
            particle.life -= delta;
        }

        state.particles = state.particles
            .filter((particle) => particle.life > 0)
            .slice(-360);
    }

    function draw() {
        ctx.clearRect(0, 0, WIDTH, HEIGHT);
        ctx.save();

        if (state.screenShake > 0) {
            ctx.translate(
                randomBetween(-state.screenShake, state.screenShake),
                randomBetween(-state.screenShake, state.screenShake)
            );
        }

        drawBackground();
        drawBullets();
        drawEnemies();
        drawPlayer();
        drawParticles();

        if (state.hitFlash > 0) {
            ctx.fillStyle = `rgba(255, 120, 80, ${state.hitFlash * 0.22})`;
            ctx.fillRect(0, 0, WIDTH, HEIGHT);
        }

        ctx.restore();
    }

    function drawBackground() {
        if (images.background.complete && images.background.naturalWidth > 0) {
            drawImageCover(images.background, 0, 0, WIDTH, HEIGHT);
        } else {
            const fallback = ctx.createLinearGradient(0, 0, 0, HEIGHT);
            fallback.addColorStop(0, "#14243b");
            fallback.addColorStop(1, "#07101c");
            ctx.fillStyle = fallback;
            ctx.fillRect(0, 0, WIDTH, HEIGHT);
        }

        const shade = ctx.createLinearGradient(0, 0, 0, HEIGHT);
        shade.addColorStop(0, "rgba(2, 8, 18, 0.5)");
        shade.addColorStop(0.55, "rgba(2, 8, 18, 0.08)");
        shade.addColorStop(1, "rgba(2, 7, 14, 0.58)");
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, WIDTH, HEIGHT);

        for (const star of stars) {
            const alpha = 0.25 + (Math.sin(state.elapsed * star.speed + star.phase) + 1) * 0.2;
            ctx.fillStyle = `rgba(190, 234, 255, ${alpha})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = "rgba(94, 231, 247, 0.13)";
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 18]);
        ctx.beginPath();
        ctx.moveTo(0, HEIGHT - 40);
        ctx.lineTo(WIDTH, HEIGHT - 40);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    function drawPlayer() {
        const player = state.player;
        const isBlinking =
            player.invulnerable > 0 &&
            Math.floor(player.invulnerable * 12) % 2 === 0;

        if (isBlinking) {
            return;
        }

        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.shadowColor = cheats.invincible ? "#a77cff" : "#5ee7f7";
        ctx.shadowBlur = cheats.invincible ? 30 : 22;

        if (images.player.complete && images.player.naturalWidth > 0) {
            ctx.drawImage(
                images.player,
                -player.width / 2,
                -player.height / 2,
                player.width,
                player.height
            );
        } else {
            drawFallbackShip(player.width, player.height);
        }

        ctx.restore();
    }

    function drawFallbackShip(width, height) {
        ctx.fillStyle = "#ff7b3d";
        ctx.beginPath();
        ctx.moveTo(0, -height / 2);
        ctx.lineTo(width / 2, height / 2);
        ctx.lineTo(0, height / 3);
        ctx.lineTo(-width / 2, height / 2);
        ctx.closePath();
        ctx.fill();
    }

    function drawEnemies() {
        for (const enemy of state.enemies) {
            ctx.save();
            ctx.translate(enemy.x, enemy.y);
            ctx.rotate(enemy.rotation);
            ctx.shadowColor = "rgba(185, 255, 74, 0.45)";
            ctx.shadowBlur = 16;

            if (images.alien.complete && images.alien.naturalWidth > 0) {
                const diameter = enemy.radius * 2.25;
                ctx.drawImage(images.alien, -diameter / 2, -diameter / 2, diameter, diameter);
            } else {
                ctx.fillStyle = "#a8e34a";
                ctx.beginPath();
                ctx.arc(0, 0, enemy.radius, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();
        }
    }

    function drawBullets() {
        for (const bullet of state.bullets) {
            ctx.save();
            ctx.translate(bullet.x, bullet.y);
            ctx.rotate(Math.atan2(bullet.vy, bullet.vx) + Math.PI / 2);

            const glow = ctx.createLinearGradient(0, 16, 0, -20);
            glow.addColorStop(0, "rgba(94, 231, 247, 0)");
            glow.addColorStop(0.45, cheats.rapidFire ? "#ba8cff" : "#5ee7f7");
            glow.addColorStop(1, "#ffffff");
            ctx.fillStyle = glow;
            ctx.shadowColor = cheats.rapidFire ? "#a77cff" : "#5ee7f7";
            ctx.shadowBlur = 16;
            roundedRect(ctx, -bullet.radius / 2, -19, bullet.radius, 34, bullet.radius / 2);
            ctx.fill();
            ctx.restore();
        }
    }

    function drawParticles() {
        for (const particle of state.particles) {
            const alpha = Math.max(0, particle.life / particle.maxLife);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = particle.color;
            ctx.shadowColor = particle.color;
            ctx.shadowBlur = particle.size * 2;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size * alpha, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }

    function drawImageCover(image, x, y, width, height) {
        const imageRatio = image.naturalWidth / image.naturalHeight;
        const targetRatio = width / height;
        let sourceWidth = image.naturalWidth;
        let sourceHeight = image.naturalHeight;
        let sourceX = 0;
        let sourceY = 0;

        if (imageRatio > targetRatio) {
            sourceWidth = image.naturalHeight * targetRatio;
            sourceX = (image.naturalWidth - sourceWidth) / 2;
        } else {
            sourceHeight = image.naturalWidth / targetRatio;
            sourceY = (image.naturalHeight - sourceHeight) / 2;
        }

        ctx.drawImage(
            image,
            sourceX,
            sourceY,
            sourceWidth,
            sourceHeight,
            x,
            y,
            width,
            height
        );
    }

    function roundedRect(context, x, y, width, height, radius) {
        const safeRadius = Math.min(radius, width / 2, height / 2);
        context.beginPath();
        context.moveTo(x + safeRadius, y);
        context.lineTo(x + width - safeRadius, y);
        context.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
        context.lineTo(x + width, y + height - safeRadius);
        context.quadraticCurveTo(x + width, y + height, x + width - safeRadius, y + height);
        context.lineTo(x + safeRadius, y + height);
        context.quadraticCurveTo(x, y + height, x, y + height - safeRadius);
        context.lineTo(x, y + safeRadius);
        context.quadraticCurveTo(x, y, x + safeRadius, y);
        context.closePath();
    }

    function updateHud() {
        const isCampaign = state.mode === "campaign";
        ui.mode.textContent =
            state.mode === "campaign" ? "闯关" :
            state.mode === "survival" ? "生存" :
            "待命";
        ui.score.textContent = formatScore(state.score);
        ui.best.textContent = formatScore(state.bestScore);
        ui.levelLabel.textContent = isCampaign ? "关卡" : "等级";
        ui.level.textContent = isCampaign
            ? `${String(state.campaignLevel).padStart(2, "0")}/10`
            : String(state.level).padStart(2, "0");
        ui.comboLabel.textContent = isCampaign ? "击落" : "连击";
        ui.combo.textContent = isCampaign
            ? `${state.campaignKills}/${state.campaignTarget}`
            : `×${state.combo}`;
        ui.lives.textContent = state.lives > 0 ? "♥ ".repeat(state.lives).trim() : "—";
        ui.lives.setAttribute("aria-label", `${state.lives} 点护盾`);
    }

    function formatScore(score) {
        return String(score).padStart(6, "0");
    }

    function announce(message) {
        ui.announcement.textContent = "";
        window.setTimeout(() => {
            ui.announcement.textContent = message;
        }, 20);
    }

    function randomBetween(minimum, maximum) {
        return minimum + Math.random() * (maximum - minimum);
    }

    function clamp(value, minimum, maximum) {
        return Math.min(maximum, Math.max(minimum, value));
    }

    function loop(currentTime) {
        const delta = Math.min(0.034, Math.max(0, (currentTime - previousTime) / 1000));
        previousTime = currentTime;

        if (state.status === "running") {
            update(delta);
        }

        draw();
        window.requestAnimationFrame(loop);
    }

    function handleKeyDown(event) {
        const controls = [
            "ArrowLeft",
            "ArrowRight",
            "KeyA",
            "KeyD",
            "Space",
            "KeyP",
            "Escape",
            "KeyR",
            "F2"
        ];

        if (controls.includes(event.code)) {
            event.preventDefault();
        }

        if (event.code === "F2" && !event.repeat) {
            toggleCheatMenu();
            return;
        }

        if ((event.code === "KeyP" || event.code === "Escape") && !event.repeat) {
            togglePause();
            return;
        }

        if (event.code === "KeyR" && ["over", "levelComplete"].includes(state.status) && !event.repeat) {
            restartCurrentTask();
            return;
        }

        if (event.code === "Space" && state.status === "ready") {
            startSurvival();
        }

        input.keys.add(event.code);
    }

    function handleKeyUp(event) {
        input.keys.delete(event.code);
    }

    function bindTouchControl(control, property) {
        const activate = (event) => {
            event.preventDefault();
            input[property] = true;
            control.setPointerCapture?.(event.pointerId);
            canvas.focus({ preventScroll: true });
        };

        const deactivate = (event) => {
            event.preventDefault();
            input[property] = false;
        };

        control.addEventListener("pointerdown", activate);
        control.addEventListener("pointerup", deactivate);
        control.addEventListener("pointercancel", deactivate);
        control.addEventListener("lostpointercapture", deactivate);
        control.addEventListener("contextmenu", (event) => event.preventDefault());
    }

    ui.primaryButton.addEventListener("click", () => {
        primaryAction?.();
    });

    ui.secondaryButton.addEventListener("click", () => {
        secondaryAction?.();
    });

    ui.pauseButton.addEventListener("click", togglePause);
    ui.soundButton.addEventListener("click", toggleSound);
    ui.musicSelect.addEventListener("change", (event) => {
        changeTrack(event.target.value);
    });

    cheatUi.button.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleCheatMenu();
    });
    cheatUi.panel.addEventListener("click", (event) => event.stopPropagation());
    cheatUi.invincible.addEventListener("change", (event) => {
        setCheat("invincible", event.target.checked, "无敌护盾");
    });
    cheatUi.rapidFire.addEventListener("change", (event) => {
        setCheat("rapidFire", event.target.checked, "极速射击");
    });
    cheatUi.autoFire.addEventListener("change", (event) => {
        setCheat("autoFire", event.target.checked, "自动射击");
    });
    cheatUi.skipLevel.addEventListener("click", skipCampaignLevel);

    document.addEventListener("click", (event) => {
        if (!cheatUi.menu.contains(event.target)) {
            closeCheatMenu();
        }
    });

    window.addEventListener("keydown", handleKeyDown, { passive: false });
    window.addEventListener("keyup", handleKeyUp);

    document.addEventListener("visibilitychange", () => {
        if (document.hidden && state.status === "running") {
            pauseGame();
        }
    });

    bindTouchControl(
        document.querySelector('[data-control="left"]'),
        "touchLeft"
    );
    bindTouchControl(
        document.querySelector('[data-control="right"]'),
        "touchRight"
    );
    bindTouchControl(
        document.querySelector('[data-control="fire"]'),
        "touchFire"
    );

    updateSoundButton();
    updateMusicSelect();
    updateCheatUi();
    showMainMenu();
    window.requestAnimationFrame(loop);
})();
