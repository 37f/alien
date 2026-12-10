(() => {
    "use strict";

    const { createApp, reactive, computed, ref, watch, onMounted, onBeforeUnmount } = window.Vue;
    const {
        CONFIG,
        TRACKS,
        ENDING_TRACKS,
        DIFFICULTIES,
        DIFFICULTY_MAP,
        FIGHTERS,
        FIGHTER_MAP,
        BOSS_THEMES,
        CHAPTERS,
        CLASSIC_CHAPTERS,
        CAMPAIGN_LEVELS,
        CLASSIC_LEVELS
    } = window.AlienGameData;

    function formatScore(score) {
        return String(Math.floor(score || 0)).padStart(6, "0");
    }

    // =========================================================================
    // Crisp Inline Vector Icon Component
    // =========================================================================
    const IconSvg = {
        name: "IconSvg",
        props: {
            name: { type: String, required: true },
            size: { type: [Number, String], default: 18 }
        },
        template: `
            <svg
                class="icon-svg"
                :width="size"
                :height="size"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <template v-if="name === 'rocket'">
                    <path d="M12 2c3.2 2.2 5 6.1 5 10.5l-2.5 2.5h-5L7 12.5C7 8.1 8.8 4.2 12 2Z" />
                    <path d="M7 12.5 4 15.5V19l3.5-1.5" />
                    <path d="M17 12.5 20 15.5V19l-3.5-1.5" />
                    <circle cx="12" cy="9.5" r="1.6" fill="currentColor" stroke="none" />
                    <path d="M10.2 18.5 12 22l1.8-3.5" />
                </template>
                <template v-else-if="name === 'music'">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                </template>
                <template v-else-if="name === 'volumeOn'">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none" />
                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                    <path d="M18.8 5.5a9.2 9.2 0 0 1 0 13" />
                </template>
                <template v-else-if="name === 'volumeOff'">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none" />
                    <line x1="22" y1="9" x2="16" y2="15" />
                    <line x1="16" y1="9" x2="22" y2="15" />
                </template>
                <template v-else-if="name === 'pause'">
                    <rect x="6" y="4" width="4" height="16" rx="1.2" fill="currentColor" stroke="none" />
                    <rect x="14" y="4" width="4" height="16" rx="1.2" fill="currentColor" stroke="none" />
                </template>
                <template v-else-if="name === 'play'">
                    <polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none" />
                </template>
                <template v-else-if="name === 'sparkles'">
                    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
                    <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
                </template>
                <template v-else-if="name === 'shield'">
                    <path d="M12 2.5 4.5 5.5v6c0 5 3.3 8.8 7.5 10 4.2-1.2 7.5-5 7.5-10v-6L12 2.5Z" fill="currentColor" fill-opacity="0.22" />
                </template>
                <template v-else-if="name === 'shieldSolid'">
                    <path d="M12 2.5 4.5 5.5v6c0 5 3.3 8.8 7.5 10 4.2-1.2 7.5-5 7.5-10v-6L12 2.5Z" fill="currentColor" stroke="none" />
                </template>
                <template v-else-if="name === 'star'">
                    <polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5" fill="currentColor" stroke="none" />
                </template>
                <template v-else-if="name === 'starOutline'">
                    <polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5" />
                </template>
                <template v-else-if="name === 'lock'">
                    <rect x="5" y="11" width="14" height="10" rx="2.2" />
                    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
                </template>
                <template v-else-if="name === 'crown'">
                    <path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18Z" fill="currentColor" fill-opacity="0.24" />
                </template>
                <template v-else-if="name === 'trophy'">
                    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
                    <path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" />
                </template>
                <template v-else-if="name === 'infinity'">
                    <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8Z" />
                </template>
                <template v-else-if="name === 'flag'">
                    <path d="M5 21V4" />
                    <path d="M5 4h11l-2 4.5L16 13H5" fill="currentColor" fill-opacity="0.2" />
                </template>
                <template v-else-if="name === 'flame'">
                    <path d="M12 2c.5 4-3 5.5-3 9.5a4.5 4.5 0 0 0 9 0c0-3-1.8-5.5-3.2-7-.2 1.8-1.3 2.5-2.1 2.5 0-2-.3-3.6-.7-5Z" fill="currentColor" fill-opacity="0.25" />
                </template>
                <template v-else-if="name === 'bolt'">
                    <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" fill="currentColor" fill-opacity="0.25" />
                </template>
                <template v-else-if="name === 'bomb'">
                    <circle cx="12" cy="13" r="6.5" fill="currentColor" fill-opacity="0.25" />
                    <path d="M12 6.5V3.5M15.5 7.5l2.2-2.2M8.5 7.5 6.3 5.3" />
                </template>
                <template v-else-if="name === 'refresh'">
                    <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                    <polyline points="21 3 21 9 15 9" />
                </template>
                <template v-else-if="name === 'grid'">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </template>
                <template v-else-if="name === 'home'">
                    <path d="M3 10.5 12 3l9 7.5" />
                    <path d="M5 9.5V20h14V9.5" />
                </template>
                <template v-else-if="name === 'chevron'">
                    <polyline points="6 9 12 15 18 9" />
                </template>
                <template v-else-if="name === 'check'">
                    <polyline points="5 12.5 9.8 17.3 19.5 7.5" />
                </template>
                <template v-else-if="name === 'snowflake'">
                    <line x1="12" y1="2" x2="12" y2="22" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <line x1="4.9" y1="4.9" x2="19.1" y2="19.1" />
                    <line x1="19.1" y1="4.9" x2="4.9" y2="19.1" />
                </template>
                <template v-else-if="name === 'clock'">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15.5 14" />
                </template>
                <template v-else-if="name === 'alert'">
                    <path d="M10.3 3.8 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.8a2 2 0 0 0-3.4 0Z" />
                    <line x1="12" y1="9" x2="12" y2="13.5" />
                    <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
                </template>
            </svg>
        `
    };

    // =========================================================================
    // Reusable 4-Tier Difficulty Selector Component
    // =========================================================================
    const DifficultyBar = {
        name: "DifficultyBar",
        props: {
            difficulties: { type: Array, required: true },
            current: { type: String, required: true },
            isClassic: { type: Boolean, default: false }
        },
        emits: ["select"],
        setup(props) {
            const activeObj = computed(() =>
                props.difficulties.find((d) => d.key === props.current) || props.difficulties[1]
            );
            const displayDesc = computed(() => {
                const d = activeObj.value;
                if (!props.isClassic) return d.desc;
                return d.desc
                    .replaceAll("灵击", "核炮")
                    .replaceAll("标准东方弹幕", "标准弹幕")
                    .replaceAll("赏弹与体验剧情", "新手入门体验");
            });
            return { activeObj, displayDesc };
        },
        template: `
            <div class="diff-selector-wrap">
                <div class="diff-pills" role="radiogroup" aria-label="选择游戏难度">
                    <button
                        v-for="diff in difficulties"
                        :key="diff.key"
                        :id="'diffBtn-' + diff.key"
                        type="button"
                        class="diff-pill"
                        :class="['is-' + diff.key, { 'is-active': diff.key === current }]"
                        role="radio"
                        :aria-checked="String(diff.key === current)"
                        @click="$emit('select', diff.key)"
                    >
                        <strong>{{ diff.label }}</strong>
                        <small>{{ diff.en }}</small>
                    </button>
                </div>
                <p class="diff-desc" :style="{ color: activeObj.color }">{{ displayDesc }}</p>
            </div>
        `
    };

    // =========================================================================
    // Top Command Bar Component
    // =========================================================================
    const TopCommandBar = {
        name: "TopCommandBar",
        components: { IconSvg },
        props: {
            store: { type: Object, required: true },
            tracks: { type: Array, required: true },
            bossThemes: { type: Array, required: true },
            endingTracks: { type: Array, required: true }
        },
        emits: [
            "change-track",
            "change-ending-track",
            "toggle-boss-bgm",
            "select-boss-theme",
            "toggle-sound",
            "set-volume",
            "toggle-pause",
            "set-cheat",
            "summon-boss",
            "drop-freeze",
            "drop-tactical",
            "skip-level",
            "unlock-all",
            "preview-ending"
        ],
        setup(props) {
            const isClassic = computed(() => props.store.themeMode === "classic");
            const visibleTracks = computed(() =>
                isClassic.value
                    ? props.tracks.filter((t) => !t.key.startsWith("soku_"))
                    : props.tracks
            );
            const currentTrack = computed(() =>
                visibleTracks.value.find((t) => t.key === props.store.audio.track) || visibleTracks.value[0]
            );
            const musicDisplayLabel = computed(() => {
                if (props.store.audio.bossBgmPlaying && props.store.audio.activeBossThemeLabel) {
                    return `♪ ${props.store.audio.activeBossThemeLabel}`;
                }
                return currentTrack.value.label;
            });
            const anyCheatActive = computed(() => {
                const c = props.store.cheats;
                return c.invincible || c.rapidFire || c.autoFire || c.maxWeapon || c.infiniteBombs;
            });
            const canPause = computed(() =>
                props.store.hud.status === "running" || props.store.hud.status === "paused"
            );
            const canSkipLevel = computed(() =>
                props.store.hud.mode === "campaign" && props.store.hud.status === "running"
            );
            const canSummonBoss = computed(() =>
                props.store.hud.mode === "campaign" && props.store.hud.status === "running" && !props.store.hud.bossActive
            );
            const allUnlocked = computed(() =>
                props.store.progress.unlockedLevel >= CAMPAIGN_LEVELS.length
            );

            function toggleMusicMenu() {
                props.store.musicOpen = !props.store.musicOpen;
                if (props.store.musicOpen) props.store.cheatOpen = false;
            }
            function toggleCheatMenu() {
                props.store.cheatOpen = !props.store.cheatOpen;
                if (props.store.cheatOpen) props.store.musicOpen = false;
            }

            return {
                isClassic,
                visibleTracks,
                musicDisplayLabel,
                anyCheatActive,
                canPause,
                canSkipLevel,
                canSummonBoss,
                allUnlocked,
                toggleMusicMenu,
                toggleCheatMenu
            };
        },
        template: `
            <header class="cmd-bar">
                <div class="cmd-brand">
                    <div class="brand-emblem" aria-hidden="true">
                        <IconSvg name="rocket" :size="22" />
                    </div>
                    <div class="brand-copy">
                        <div class="brand-meta">
                            <span class="brand-tag">{{ isClassic ? 'MARS DEFENCE FORCE · R-10' : 'MARS DEFENCE × TOUHOU · 100 STAGES' }}</span>
                            <span class="vue-badge">VUE 3</span>
                        </div>
                        <h1 class="brand-title">{{ isClassic ? '火箭大战外星人' : '火箭大战外星人 · 幻想弹幕版' }}</h1>
                    </div>
                </div>

                <div class="cmd-controls">
                    <!-- Custom Vue Music + Touhou Boss BGM Popover -->
                    <div class="popover-anchor" @click.stop>
                        <button
                            id="musicMenuButton"
                            class="cmd-pill music-trigger"
                            :class="{ 'is-open': store.musicOpen, 'is-boss-bgm': store.audio.bossBgmPlaying }"
                            type="button"
                            :aria-expanded="String(store.musicOpen)"
                            aria-label="切换背景音乐与Boss曲目"
                            @click="toggleMusicMenu"
                        >
                            <span class="eq-bars" :class="{ 'is-playing': (store.audio.musicPlaying || store.audio.bossBgmPlaying) && store.audio.enabled }" aria-hidden="true">
                                <i></i><i></i><i></i>
                            </span>
                            <span class="music-trigger-label">{{ musicDisplayLabel }}</span>
                            <IconSvg name="chevron" :size="14" class="chevron-icon" />
                        </button>

                        <Transition name="pop">
                            <div v-if="store.musicOpen" class="glass-popover music-popover" role="menu">
                                <p class="popover-title">{{ isClassic ? '背景音乐' : '道中背景音乐' }}</p>
                                <button
                                    v-for="track in visibleTracks"
                                    :key="track.key"
                                    type="button"
                                    class="track-option"
                                    :class="{ 'is-selected': track.key === store.audio.track }"
                                    @click="$emit('change-track', track.key)"
                                >
                                    <span class="track-option-copy">
                                        <strong>{{ track.label }}</strong>
                                        <small>{{ track.subtitle }}</small>
                                    </span>
                                    <IconSvg v-if="track.key === store.audio.track" name="check" :size="14" class="track-check" />
                                </button>

                                <div class="popover-divider"></div>

                                <div class="boss-bgm-head">
                                    <p class="popover-title" style="margin:0;">{{ isClassic ? 'Boss 战背景音乐' : '非想天则原版 Boss BGM' }}</p>
                                    <label class="mini-switch">
                                        <input
                                            type="checkbox"
                                            :checked="store.audio.bossBgmEnabled"
                                            @change="$emit('toggle-boss-bgm', $event.target.checked)"
                                        >
                                        <span class="mini-switch-track"></span>
                                    </label>
                                </div>

                                <div class="boss-theme-chips" :class="{ 'is-dim': !store.audio.bossBgmEnabled }">
                                    <button
                                        type="button"
                                        class="boss-theme-chip"
                                        :class="{ 'is-selected': store.audio.bossThemeOverride === 'auto' }"
                                        @click="$emit('select-boss-theme', 'auto')"
                                    >
                                        按章节自动切换原版曲目
                                    </button>
                                    <button
                                        v-for="bt in bossThemes"
                                        :key="bt.key"
                                        type="button"
                                        class="boss-theme-chip"
                                        :class="{ 'is-selected': store.audio.bossThemeOverride === bt.key }"
                                        @click="$emit('select-boss-theme', bt.key)"
                                        :title="bt.subtitle + '（点击试听）'"
                                    >
                                        ♪ {{ bt.label }}
                                    </button>
                                </div>

                                <div class="popover-divider"></div>

                                <p class="popover-title">第 100 关通关结尾曲（点击切换/试听）</p>
                                <div class="ending-track-chips">
                                    <button
                                        v-for="et in endingTracks"
                                        :key="et.key"
                                        :id="'endingTrackBtn-' + et.key"
                                        type="button"
                                        class="boss-theme-chip"
                                        :class="{ 'is-selected': store.audio.endingTrack === et.key }"
                                        :title="et.subtitle"
                                        @click="$emit('change-ending-track', et.key)"
                                    >
                                        ♪ {{ et.label }}
                                    </button>
                                </div>
                            </div>
                        </Transition>
                    </div>

                    <!-- Audio Toggle + Volume Slider -->
                    <div class="audio-group">
                        <button
                            id="soundButton"
                            class="cmd-pill audio-toggle"
                            :class="{ 'is-muted': !store.audio.enabled }"
                            type="button"
                            :aria-pressed="String(store.audio.enabled)"
                            @click="$emit('toggle-sound')"
                        >
                            <IconSvg :name="store.audio.enabled ? 'volumeOn' : 'volumeOff'" :size="16" />
                            <span class="pill-text">{{ store.audio.enabled ? '声音' : '静音' }}</span>
                        </button>
                        <div class="volume-wrap" :class="{ 'is-disabled': !store.audio.enabled }">
                            <input
                                id="volumeSlider"
                                type="range"
                                min="0"
                                max="100"
                                step="5"
                                :value="store.audio.volume"
                                :disabled="!store.audio.enabled"
                                aria-label="总音量"
                                @input="$emit('set-volume', Number($event.target.value))"
                            >
                            <span class="volume-pct">{{ store.audio.volume }}%</span>
                        </div>
                    </div>

                    <!-- Pause Button -->
                    <button
                        id="pauseButton"
                        class="cmd-pill"
                        type="button"
                        :disabled="!canPause"
                        @click="$emit('toggle-pause')"
                    >
                        <IconSvg :name="store.hud.status === 'paused' ? 'play' : 'pause'" :size="15" />
                        <span class="pill-text">{{ store.hud.status === 'paused' ? '继续' : '暂停' }}</span>
                    </button>

                    <!-- Cheat Menu Popover -->
                    <div id="cheatMenu" class="popover-anchor cheat-menu" @click.stop>
                        <button
                            id="cheatButton"
                            class="cmd-pill cheat-button"
                            :class="{ 'is-active': anyCheatActive, 'is-open': store.cheatOpen }"
                            type="button"
                            :aria-expanded="String(store.cheatOpen)"
                            aria-controls="cheatPanel"
                            @click="toggleCheatMenu"
                        >
                            <IconSvg name="sparkles" :size="15" />
                            <span class="pill-text">{{ anyCheatActive ? '作弊：开' : '作弊' }}</span>
                            <span v-if="anyCheatActive" class="active-dot" aria-hidden="true"></span>
                        </button>

                        <Transition name="pop">
                            <div v-if="store.cheatOpen" id="cheatPanel" class="glass-popover cheat-panel">
                                <div class="cheat-panel-head">
                                    <p class="cheat-heading">{{ isClassic ? '战术调试 / 作弊台' : '幻想调试 / 作弊台' }}</p>
                                    <p class="cheat-hint">按 F2 快速开关 · 作弊局不覆盖正常最高分</p>
                                </div>

                                <div class="cheat-switch-list">
                                    <label class="cheat-switch">
                                        <span class="cheat-switch-label">
                                            <strong>无敌护盾</strong>
                                            <small>免疫弹幕、碰撞与漏怪伤害</small>
                                        </span>
                                        <input
                                            id="cheatInvincible"
                                            type="checkbox"
                                            :checked="store.cheats.invincible"
                                            @change="$emit('set-cheat', 'invincible', $event.target.checked, '无敌护盾')"
                                        >
                                        <span class="switch-track" aria-hidden="true"></span>
                                    </label>

                                    <label class="cheat-switch">
                                        <span class="cheat-switch-label">
                                            <strong>极速射击</strong>
                                            <small>大幅缩短火箭射击冷却</small>
                                        </span>
                                        <input
                                            id="cheatRapidFire"
                                            type="checkbox"
                                            :checked="store.cheats.rapidFire"
                                            @change="$emit('set-cheat', 'rapidFire', $event.target.checked, '极速射击')"
                                        >
                                        <span class="switch-track" aria-hidden="true"></span>
                                    </label>

                                    <label class="cheat-switch">
                                        <span class="cheat-switch-label">
                                            <strong>自动射击</strong>
                                            <small>持续自动发射能量火箭</small>
                                        </span>
                                        <input
                                            id="cheatAutoFire"
                                            type="checkbox"
                                            :checked="store.cheats.autoFire"
                                            @change="$emit('set-cheat', 'autoFire', $event.target.checked, '自动射击')"
                                        >
                                        <span class="switch-track" aria-hidden="true"></span>
                                    </label>

                                    <label class="cheat-switch">
                                        <span class="cheat-switch-label">
                                            <strong>全火力解锁</strong>
                                            <small>直接启用五联终极等离子炮</small>
                                        </span>
                                        <input
                                            id="cheatMaxWeapon"
                                            type="checkbox"
                                            :checked="store.cheats.maxWeapon"
                                            @change="$emit('set-cheat', 'maxWeapon', $event.target.checked, '全火力解锁')"
                                        >
                                        <span class="switch-track" aria-hidden="true"></span>
                                    </label>

                                    <label class="cheat-switch">
                                        <span class="cheat-switch-label">
                                            <strong>{{ isClassic ? '无限超能核炮' : '无限灵击符卡' }}</strong>
                                            <small>{{ isClassic ? '按 X / B 无限释放超能脉冲炮' : '按 X / B 无限释放星穹魔炮' }}</small>
                                        </span>
                                        <input
                                            id="cheatInfiniteBombs"
                                            type="checkbox"
                                            :checked="store.cheats.infiniteBombs"
                                            @change="$emit('set-cheat', 'infiniteBombs', $event.target.checked, isClassic ? '无限超能核炮' : '无限灵击符卡')"
                                        >
                                        <span class="switch-track" aria-hidden="true"></span>
                                    </label>
                                </div>

                                <div class="cheat-actions">
                                    <button
                                        id="cheatSummonBoss"
                                        class="cheat-action cheat-action-boss"
                                        type="button"
                                        :disabled="!canSummonBoss"
                                        @click="$emit('summon-boss')"
                                    >
                                        立即召唤本关 Boss
                                    </button>
                                    <button
                                        id="cheatDropFreeze"
                                        class="cheat-action cheat-action-frost"
                                        type="button"
                                        :disabled="store.hud.status !== 'running'"
                                        @click="$emit('drop-freeze')"
                                    >
                                        空投双冻结道具（冻弹无伤 + 冻Boss）
                                    </button>
                                    <button
                                        id="cheatDropTactical"
                                        class="cheat-action cheat-action-tactical"
                                        type="button"
                                        :disabled="store.hud.status !== 'running'"
                                        @click="$emit('drop-tactical')"
                                    >
                                        空投战术道具包（满火/激光/追踪/反弹/消弹）
                                    </button>
                                    <button
                                        id="cheatSkipLevel"
                                        class="cheat-action"
                                        type="button"
                                        :disabled="!canSkipLevel"
                                        @click="$emit('skip-level')"
                                    >
                                        直接完成本关
                                    </button>
                                    <button
                                        id="cheatUnlockAll"
                                        class="cheat-action cheat-action-secondary"
                                        type="button"
                                        :disabled="allUnlocked"
                                        @click="$emit('unlock-all')"
                                    >
                                        {{ allUnlocked ? '全部 100 关已解锁' : '解锁全部 100 关' }}
                                    </button>
                                    <button
                                        id="cheatPreviewEnding"
                                        class="cheat-action cheat-action-secondary"
                                        type="button"
                                        @click="$emit('preview-ending')"
                                    >
                                        预览第 100 关通关结局演出
                                    </button>
                                </div>
                            </div>
                        </Transition>
                    </div>
                </div>
            </header>
        `
    };

    // =========================================================================
    // Floating 3-Zone Aerospace + Touhou Combat HUD
    // =========================================================================
    const CombatHud = {
        name: "CombatHud",
        components: { IconSvg },
        props: { store: { type: Object, required: true } },
        setup(props) {
            const isClassic = computed(() => props.store.themeMode === "classic");
            const isActiveRun = computed(() => props.store.hud.mode !== null);
            const isCampaign = computed(() => props.store.hud.mode === "campaign");
            const diffObj = computed(() => DIFFICULTY_MAP[props.store.hud.difficulty || props.store.difficulty] || DIFFICULTY_MAP.normal);
            const displayScore = computed(() => formatScore(props.store.hud.score));
            const displayBest = computed(() => {
                const h = props.store.hud;
                const p = props.store.progress;
                if (isCampaign.value) {
                    return formatScore(Math.max(p.campaignBest, h.cheatUsed ? 0 : h.score));
                }
                return formatScore(Math.max(p.survivalBest, h.cheatUsed ? 0 : h.score));
            });
            const campaignPct = computed(() => {
                const h = props.store.hud;
                if (!isCampaign.value || !h.campaignTarget) return 0;
                return Math.min(100, Math.round((h.campaignKills / h.campaignTarget) * 100));
            });
            const spellHpPct = computed(() => {
                const sp = props.store.hud.activeSpell;
                if (!sp || !sp.maxHp) return 0;
                return Math.min(100, Math.max(0, (sp.hp / sp.maxHp) * 100));
            });
            return { isClassic, isActiveRun, isCampaign, diffObj, displayScore, displayBest, campaignPct, spellHpPct };
        },
        template: `
            <div class="combat-hud-layer">
                <div class="combat-hud" :class="{ 'is-idle': !isActiveRun }" aria-label="战场遥测状态">
                    <!-- Left Wing: Difficulty + Mode + Shields + Bombs -->
                    <div class="hud-wing hud-wing-left">
                        <div class="hud-mode-pill" :class="isCampaign ? 'is-campaign' : 'is-survival'">
                            <span class="diff-dot" :style="{ background: diffObj.color, boxShadow: '0 0 8px ' + diffObj.color }"></span>
                            <span class="hud-diff-label" :style="{ color: diffObj.color }">{{ diffObj.label }}</span>
                            <span class="hud-sep">·</span>
                            <span>{{ isCampaign ? '第 ' + String(store.hud.campaignLevel).padStart(2, '0') + '/100 关' : (isActiveRun ? '生存 LV.' + String(store.hud.level).padStart(2, '0') : '战备待命') }}</span>
                        </div>

                        <div class="vitals-row">
                            <div class="shield-rack" :aria-label="store.hud.lives + ' 点护盾'">
                                <span
                                    v-for="slot in store.hud.maxLives"
                                    :key="'hp-' + slot"
                                    class="shield-cell"
                                    :class="{
                                        'is-full': slot <= store.hud.lives,
                                        'is-low': store.hud.lives === 1 && slot === 1,
                                        'is-invincible': store.cheats.invincible
                                    }"
                                >
                                    <IconSvg :name="slot <= store.hud.lives ? 'shieldSolid' : 'shield'" :size="15" />
                                </span>
                                <span v-if="store.hud.barrier > 0" class="barrier-tag">+盾</span>
                                <span v-if="store.hud.lifePieces > 0" class="piece-tag is-life" :title="isClassic ? '装甲碎片（集齐 5 个 +1 护盾）' : '残机碎片（集齐 5 个 +1 残机）'">
                                    {{ isClassic ? '甲' : '命' }}{{ store.hud.lifePieces }}/5
                                </span>
                            </div>

                            <div class="bomb-rack" :title="isClassic ? '超能核炮 (按 X 或 B 释放)' : '灵击符卡 (按 X 或 B 释放)'">
                                <span class="bomb-prefix">{{ isClassic ? '核' : '符' }}</span>
                                <span v-if="store.cheats.infiniteBombs" class="bomb-inf">∞</span>
                                <template v-else>
                                    <span
                                        v-for="slot in Math.max(3, store.hud.bombs)"
                                        :key="'bm-' + slot"
                                        class="bomb-star"
                                        :class="{ 'is-ready': slot <= store.hud.bombs }"
                                    >★</span>
                                </template>
                                <span v-if="store.hud.bombPieces > 0" class="piece-tag is-bomb" :title="isClassic ? '核弹碎片（集齐 5 个 +1 核炮）' : '炸弹碎片（集齐 5 个 +1 灵击）'">
                                    {{ isClassic ? '弹' : '灵' }}{{ store.hud.bombPieces }}/5
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Center Telemetry: Hero Score -->
                    <div class="hud-center">
                        <div class="score-hero">{{ displayScore }}</div>
                        <div class="score-sub">
                            <span>{{ isCampaign ? 'BEST' : 'RECORD' }}</span>
                            <strong>{{ displayBest }}</strong>
                        </div>
                        <div v-if="isCampaign" class="stage-bar" aria-hidden="true">
                            <div class="stage-bar-fill" :class="{ 'is-boss': store.hud.bossActive }" :style="{ width: campaignPct + '%' }"></div>
                        </div>
                    </div>

                    <!-- Right Wing: Objective + Graze + Firepower -->
                    <div class="hud-wing hud-wing-right">
                        <div class="graze-readout" title="擦弹数（每 40 次充能 1 枚灵击符卡）">
                            <small>GRAZE</small>
                            <strong>{{ store.hud.graze }}</strong>
                        </div>

                        <div class="objective-readout" :class="{ 'is-boss': store.hud.bossActive, 'is-hot': !isCampaign && store.hud.combo >= 8 }">
                            <small>{{ isCampaign ? (store.hud.bossActive ? 'BOSS 决战' : '前哨进度') : '连击倍率' }}</small>
                            <strong>
                                <template v-if="isCampaign">
                                    {{ store.hud.bossActive ? (isClassic ? '击破领主' : '符卡破防') : store.hud.campaignKills + '/' + store.hud.campaignTarget }}
                                </template>
                                <template v-else>
                                    ×{{ store.hud.combo }}
                                </template>
                            </strong>
                        </div>

                        <div class="weapon-meter" :title="'当前火力 Power ' + (store.hud.power || 1).toFixed(2) + ' / 4.00'">
                            <small>{{ store.hud.focused ? '聚焦' : (store.hud.power >= 4 ? 'P MAX' : 'P ' + (store.hud.power || 1).toFixed(2)) }}</small>
                            <div class="weapon-pips">
                                <span v-for="pip in 4" :key="pip" class="weapon-pip" :class="{ 'is-lit': pip <= store.hud.weaponTier, 'is-max': store.hud.weaponTier === 4 || store.hud.power >= 4 }"></span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Touhou Multi-Layer Boss Spell Card Bar & Ribbon -->
                <Transition name="pop">
                    <div v-if="store.hud.activeSpell && store.view === 'playing'" class="spell-hud" :class="{ 'is-frozen': store.hud.activeSpell.frozen }">
                        <div class="spell-hud-top">
                            <div class="spell-boss-id">
                                <span class="spell-boss-name">{{ store.hud.activeSpell.bossName }}</span>
                                <span class="spell-bar-badge" title="剩余血量层次">
                                    ×{{ store.hud.activeSpell.remainingBars }}/{{ store.hud.activeSpell.totalPhases }} 血条
                                </span>
                                <span class="spell-hp-nums">{{ store.hud.activeSpell.hp }}/{{ store.hud.activeSpell.maxHp }}</span>
                                <span v-if="store.hud.activeSpell.frozen" class="spell-frozen-tag">
                                    ❄ 冻结 {{ store.hud.activeSpell.frozenTimer.toFixed(1) }}s
                                </span>
                            </div>
                            <div class="spell-card-ribbon" :style="{ borderColor: store.hud.activeSpell.barColor }">
                                <span class="spell-card-name">{{ store.hud.activeSpell.spellName }}</span>
                                <span class="spell-bonus" :class="{ 'is-failed': store.hud.activeSpell.failed }">
                                    {{ store.hud.activeSpell.failed ? 'BONUS FAILED' : 'BONUS ' + store.hud.activeSpell.bonus }}
                                </span>
                            </div>
                        </div>
                        <div
                            class="spell-hp-track"
                            :style="{ background: store.hud.activeSpell.nextBarColor ? store.hud.activeSpell.nextBarColor : 'rgba(255,255,255,0.12)' }"
                        >
                            <div
                                class="spell-hp-fill"
                                :style="{
                                    width: spellHpPct + '%',
                                    background: store.hud.activeSpell.frozen
                                        ? 'linear-gradient(90deg, #60a5fa, #e0f7ff)'
                                        : 'linear-gradient(90deg, ' + store.hud.activeSpell.barColor + ', #fff0b3)'
                                }"
                            ></div>
                        </div>
                    </div>
                </Transition>
            </div>
        `
    };

    // =========================================================================
    // Animated Buff Strip
    // =========================================================================
    const BuffStrip = {
        name: "BuffStrip",
        components: { IconSvg },
        props: { store: { type: Object, required: true } },
        setup(props) {
            const activeBuffs = computed(() => {
                const h = props.store.hud;
                if (h.status !== "running" && h.status !== "paused") return [];
                const list = [];
                const classic = props.store.themeMode === "classic";
                if (h.invincible > 0) {
                    list.push({ id: "invincible", icon: "shield", label: classic ? "相位无敌" : "无敌符", time: h.invincible.toFixed(1) + "s", pct: (h.invincible / CONFIG.invincibleDuration) * 100, cls: "is-invincible" });
                }
                if (h.laserCannon > 0) {
                    list.push({ id: "laserCannon", icon: "bolt", label: classic ? "穿甲激光炮" : "激光炮", time: h.laserCannon.toFixed(1) + "s", pct: (h.laserCannon / CONFIG.laserCannonDuration) * 100, cls: "is-laser" });
                }
                if (h.homing > 0) {
                    list.push({ id: "homing", icon: "sparkles", label: classic ? "追踪导弹" : "追踪符", time: h.homing.toFixed(1) + "s", pct: (h.homing / CONFIG.homingDuration) * 100, cls: "is-homing" });
                }
                if (h.eraseShield > 0) {
                    list.push({ id: "eraseShield", icon: "shield", label: classic ? "消弹力场" : "消弹护盾", time: h.eraseShield.toFixed(1) + "s", pct: (h.eraseShield / CONFIG.eraseShieldDuration) * 100, cls: "is-erase" });
                }
                if (h.reflect > 0) {
                    list.push({ id: "reflect", icon: "flame", label: classic ? "反伤护盾" : "反弹符", time: h.reflect.toFixed(1) + "s", pct: (h.reflect / CONFIG.reflectDuration) * 100, cls: "is-reflect" });
                }
                if (h.deflect > 0) {
                    list.push({ id: "deflect", icon: "shield", label: classic ? "偏折力场" : "反射结界", time: h.deflect.toFixed(1) + "s", pct: (h.deflect / CONFIG.deflectDuration) * 100, cls: "is-deflect" });
                }
                if (h.timeStop > 0) {
                    list.push({ id: "timeStop", icon: "clock", label: classic ? "时滞奇点" : "时间停止", time: h.timeStop.toFixed(1) + "s", pct: (h.timeStop / CONFIG.timeStopDuration) * 100, cls: "is-timestop" });
                }
                if (h.absorber > 0) {
                    list.push({ id: "absorber", icon: "sparkles", label: `弹幕吸收 ${h.absorberCount}/${CONFIG.absorberMaxCount}`, time: h.absorber.toFixed(1) + "s", pct: (h.absorber / CONFIG.absorberDuration) * 100, cls: "is-absorber" });
                }
                if (h.slowMo > 0) {
                    list.push({ id: "slowMo", icon: "clock", label: "弹幕减速", time: h.slowMo.toFixed(1) + "s", pct: (h.slowMo / CONFIG.slowMoDuration) * 100, cls: "is-slowmo" });
                }
                if (h.overdrive > 0) {
                    list.push({ id: "overdrive", icon: "flame", label: "火力过载", time: h.overdrive.toFixed(1) + "s", pct: (h.overdrive / CONFIG.overdriveDuration) * 100, cls: "is-overdrive" });
                }
                if (h.doubleScore > 0) {
                    list.push({ id: "double", icon: "bolt", label: "双倍得分", time: h.doubleScore.toFixed(1) + "s", pct: (h.doubleScore / CONFIG.doubleScoreDuration) * 100, cls: "is-double" });
                }
                if (h.barrier > 0) {
                    list.push({ id: "barrier", icon: "shield", label: "能量护罩", time: h.barrier.toFixed(1) + "s", pct: (h.barrier / CONFIG.barrierDuration) * 100, cls: "is-shield" });
                }
                if (h.freezeBullets > 0) {
                    list.push({ id: "freezeBullets", icon: "snowflake", label: "冻弹无伤", time: h.freezeBullets.toFixed(1) + "s", pct: (h.freezeBullets / CONFIG.freezeBulletsDuration) * 100, cls: "is-frost" });
                }
                if (h.freezeBoss > 0) {
                    list.push({ id: "freezeBoss", icon: "clock", label: "领主冻结", time: h.freezeBoss.toFixed(1) + "s", pct: (h.freezeBoss / CONFIG.freezeBossDuration) * 100, cls: "is-timelock" });
                }
                if (h.cheatUsed) {
                    list.push({ id: "cheat", icon: "sparkles", label: "作弊模式", time: "ON", pct: 100, cls: "is-cheat" });
                }
                return list;
            });
            return { activeBuffs };
        },
        template: `
            <TransitionGroup name="pill" tag="div" class="buff-strip" aria-live="off">
                <div v-for="buff in activeBuffs" :key="buff.id" class="buff-pill" :class="buff.cls">
                    <IconSvg :name="buff.icon" :size="13" />
                    <span class="buff-name">{{ buff.label }}</span>
                    <span class="buff-time">{{ buff.time }}</span>
                    <span class="buff-progress" :style="{ width: Math.min(100, buff.pct) + '%' }"></span>
                </div>
            </TransitionGroup>
        `
    };

    // =========================================================================
    // Official Hisoutensoku Spell Card Cut-In Overlay Component
    // =========================================================================
    const SpellCutIn = {
        name: "SpellCutIn",
        props: {
            cutin: { type: Object, default: null }
        },
        template: `
            <Transition name="cutin">
                <div
                    v-if="cutin"
                    :key="cutin.id"
                    class="spell-cutin"
                    :class="'is-' + cutin.side"
                    :style="{ '--cutin-color': cutin.color }"
                    aria-hidden="true"
                >
                    <div class="cutin-band"></div>
                    <img class="cutin-portrait" :src="cutin.image" :alt="cutin.name" />
                    <div class="cutin-text">
                        <span class="cutin-title">{{ cutin.title }}</span>
                        <strong class="cutin-name">{{ cutin.name }}</strong>
                        <span class="cutin-spell">{{ cutin.spellName }}</span>
                    </div>
                </div>
            </Transition>
        `
    };

    // =========================================================================
    // Mission Overlay (Main Menu, 100-Stage Chaptered Map, Pause, Result)
    // =========================================================================
    const MissionOverlay = {
        name: "MissionOverlay",
        components: { IconSvg, DifficultyBar },
        props: {
            store: { type: Object, required: true },
            levels: { type: Array, required: true },
            chapters: { type: Array, required: true },
            difficulties: { type: Array, required: true },
            fighters: { type: Array, required: true }
        },
        emits: [
            "select-difficulty",
            "select-fighter",
            "select-theme",
            "start-survival",
            "open-campaign",
            "start-campaign",
            "select-chapter",
            "select-level",
            "resume",
            "restart",
            "show-menu"
        ],
        setup(props) {
            const isClassic = computed(() => props.store.themeMode === "classic");
            const totalStars = computed(() =>
                Object.values(props.store.progress.levelStars).reduce((s, n) => s + Number(n || 0), 0)
            );
            const currentChapter = computed(() =>
                props.chapters[props.store.selectedChapter - 1] || props.chapters[0]
            );
            const chapterLevels = computed(() => {
                const start = (props.store.selectedChapter - 1) * 10;
                return props.levels.slice(start, start + 10);
            });
            const selectedConfig = computed(() =>
                props.levels[props.store.selectedLevel - 1] || props.levels[0]
            );
            const modalAccentClass = computed(() => {
                if (props.store.view === "result") {
                    return props.store.result?.outcome === "victory" ? "accent-victory" : "accent-defeat";
                }
                if (props.store.view === "paused") return "accent-pause";
                return "accent-default";
            });
            function chapterStars(chIdx) {
                let total = 0;
                for (let s = (chIdx - 1) * 10 + 1; s <= chIdx * 10; s += 1) {
                    total += Number(props.store.progress.levelStars[s] || 0);
                }
                return total;
            }
            return {
                isClassic,
                totalStars,
                currentChapter,
                chapterLevels,
                selectedConfig,
                modalAccentClass,
                chapterStars,
                formatScore
            };
        },
        template: `
            <Transition name="modal">
                <div v-if="store.view !== 'playing' && store.view !== 'ending'" class="overlay-backdrop">
                    <div class="mission-card" :class="[modalAccentClass, { 'is-wide': store.view === 'menu', 'is-xl': store.view === 'campaignSelect' }]">
                        <span class="card-accent-line" aria-hidden="true"></span>

                        <!-- ================= 1. MAIN MENU ================= -->
                        <template v-if="store.view === 'menu'">
                            <p class="modal-eyebrow">{{ isClassic ? 'MARS DEFENCE FORCE · 100 MISSIONS' : 'MARS DEFENCE × TOUHOU · 100 STAGES' }}</p>
                            <h2 class="modal-title modal-title-sm">{{ isClassic ? '火箭大战外星人' : '火箭大战外星人 · 幻想弹幕版' }}</h2>

                            <!-- Theme Switcher (Classic Original / Dual Fusion / Touhou) -->
                            <div class="theme-switcher" role="radiogroup" aria-label="战场主题风格">
                                <button
                                    id="themeBtn-classic"
                                    type="button"
                                    class="theme-tab"
                                    :class="{ 'is-active': store.themeMode === 'classic' }"
                                    @click="$emit('select-theme', 'classic')"
                                >🚀 原版主题</button>
                                <button
                                    id="themeBtn-dual"
                                    type="button"
                                    class="theme-tab"
                                    :class="{ 'is-active': store.themeMode === 'dual' }"
                                    @click="$emit('select-theme', 'dual')"
                                >✦ 双主题融合</button>
                                <button
                                    id="themeBtn-touhou"
                                    type="button"
                                    class="theme-tab"
                                    :class="{ 'is-active': store.themeMode === 'touhou' }"
                                    @click="$emit('select-theme', 'touhou')"
                                >🌸 东方主题</button>
                            </div>

                            <!-- Selectable Playable Fighter Bar (Hidden in pure Classic mode where only R-10 Rocket is used) -->
                            <div v-if="!isClassic" class="fighter-bar" role="radiogroup" aria-label="选择出击自机">
                                <button
                                    v-for="f in fighters"
                                    :key="f.key"
                                    :id="'fighterBtn-' + f.key"
                                    type="button"
                                    class="fighter-chip"
                                    :class="{ 'is-active': store.fighter === f.key }"
                                    :style="{ '--f-color': f.color }"
                                    :title="f.name + '（' + f.title + ' · 符卡：' + f.bombName + '）'"
                                    @click="$emit('select-fighter', f.key)"
                                >
                                    <span class="fighter-origin" :class="f.key === 'rocket' ? 'is-origin' : 'is-touhou'">
                                        {{ f.key === 'rocket' ? '原版' : '东方' }}
                                    </span>
                                    <img class="fighter-sprite" :src="f.sprite" :alt="f.name" />
                                    <span class="fighter-name">{{ f.short }}</span>
                                </button>
                            </div>

                            <DifficultyBar
                                :difficulties="difficulties"
                                :current="store.difficulty"
                                :is-classic="isClassic"
                                @select="$emit('select-difficulty', $event)"
                            />

                            <div class="mode-cards">
                                <button
                                    id="survivalModeBtn"
                                    type="button"
                                    class="mode-card mode-card-survival"
                                    @click="$emit('start-survival')"
                                >
                                    <div class="mode-card-top">
                                        <span class="mode-icon">
                                            <IconSvg name="infinity" :size="22" />
                                        </span>
                                        <span class="mode-kicker">ENDLESS</span>
                                    </div>
                                    <h3>无限生存模式</h3>
                                    <p>{{ isClassic ? '无尽外星敌潮持续升级，每 4 级迎战深空外星领主，刷新你的极限纪录。' : '无限升级攻势，每 4 级迎战全动作东方领主，在弹幕洗礼中刷新极限纪录。' }}</p>
                                    <div class="mode-card-foot">
                                        <span>最高纪录</span>
                                        <strong>{{ formatScore(store.progress.survivalBest) }}</strong>
                                    </div>
                                </button>

                                <button
                                    id="campaignModeBtn"
                                    type="button"
                                    class="mode-card mode-card-campaign"
                                    @click="$emit('open-campaign')"
                                >
                                    <div class="mode-card-top">
                                        <span class="mode-icon">
                                            <IconSvg name="flag" :size="20" />
                                        </span>
                                        <span class="mode-kicker">10 SECTORS · 100 STAGES</span>
                                    </div>
                                    <h3>百关闯关模式</h3>
                                    <p>{{ isClassic ? '10 大星域防线共 100 关，每关均有外星领主与多层次耐打血条挑战！' : '十重异变章节共 100 关，每关均有全动作东方弹幕领主与符卡宣言！' }}</p>
                                    <div class="mode-card-foot">
                                        <span>进度 {{ store.progress.unlockedLevel }}/100 关</span>
                                        <strong class="star-gold">★ {{ totalStars }}/300</strong>
                                    </div>
                                </button>
                            </div>

                            <div class="hints-strip" aria-label="操作说明">
                                <span><kbd>WASD</kbd> / <kbd>方向键</kbd> 全图移动</span>
                                <span><kbd>空格</kbd>/<kbd>Z</kbd> 射击</span>
                                <span><kbd>Shift</kbd> {{ isClassic ? '低速精准闪避' : '低速显判定点' }}</span>
                                <span><kbd>X</kbd>/<kbd>B</kbd> {{ isClassic ? '超能核炮' : '灵击符卡' }}</span>
                                <span><kbd>F2</kbd> 作弊</span>
                            </div>
                        </template>

                        <!-- ================= 2. 100-STAGE CHAPTERED SECTOR MAP ================= -->
                        <template v-else-if="store.view === 'campaignSelect'">
                            <div class="sector-header">
                                <div>
                                    <p class="modal-eyebrow" :style="{ color: currentChapter.color }">
                                        CHAPTER {{ String(currentChapter.index).padStart(2, '0') }} · {{ currentChapter.en }}
                                    </p>
                                    <h2 class="modal-title modal-title-sm">
                                        第 {{ currentChapter.index }} 章 · {{ currentChapter.name }}
                                    </h2>
                                </div>
                                <div class="sector-header-right">
                                    <div class="sector-star-total">
                                        <IconSvg name="star" :size="15" />
                                        <span>{{ totalStars }} / 300</span>
                                    </div>
                                </div>
                            </div>

                            <!-- 10 Chapter Tabs -->
                            <div class="chapter-tabs" role="tablist" aria-label="十重异变章节">
                                <button
                                    v-for="ch in chapters"
                                    :key="ch.index"
                                    type="button"
                                    role="tab"
                                    class="chapter-tab"
                                    :class="{
                                        'is-active': store.selectedChapter === ch.index,
                                        'is-locked': (ch.index - 1) * 10 + 1 > store.progress.unlockedLevel
                                    }"
                                    :aria-selected="String(store.selectedChapter === ch.index)"
                                    @click="$emit('select-chapter', ch.index)"
                                >
                                    <span class="ch-num">C{{ ch.index }}</span>
                                    <span class="ch-name">{{ ch.name }}</span>
                                    <small class="ch-stars">★{{ chapterStars(ch.index) }}</small>
                                </button>
                            </div>

                            <!-- 5x2 Stage Grid for Selected Chapter -->
                            <div class="sector-grid" aria-label="章节关卡列表">
                                <button
                                    v-for="cfg in chapterLevels"
                                    :key="cfg.level"
                                    type="button"
                                    class="sector-card"
                                    :class="{
                                        'is-boss': cfg.isChapterFinale,
                                        'is-mid': cfg.isMidBoss,
                                        'is-selected': store.selectedLevel === cfg.level,
                                        'is-unlocked': cfg.level <= store.progress.unlockedLevel
                                    }"
                                    :disabled="cfg.level > store.progress.unlockedLevel"
                                    @click="$emit('select-level', cfg.level)"
                                    @dblclick="cfg.level <= store.progress.unlockedLevel && $emit('start-campaign', cfg.level)"
                                >
                                    <div class="sector-card-top">
                                        <span class="sector-num">{{ String(cfg.level).padStart(2, '0') }}</span>
                                        <span v-if="cfg.isChapterFinale" class="boss-chip">
                                            <IconSvg name="crown" :size="10" /> 大领主
                                        </span>
                                        <span v-else class="boss-chip-lite">{{ isClassic ? '领主' : '符卡' }}</span>
                                    </div>
                                    <div class="sector-name">
                                        {{ cfg.level <= store.progress.unlockedLevel ? cfg.name : '未解锁' }}
                                    </div>
                                    <div class="sector-stars">
                                        <template v-if="cfg.level <= store.progress.unlockedLevel">
                                            <IconSvg
                                                v-for="s in 3"
                                                :key="s"
                                                :name="s <= (store.progress.levelStars[cfg.level] || 0) ? 'star' : 'starOutline'"
                                                :size="11"
                                                :class="s <= (store.progress.levelStars[cfg.level] || 0) ? 'star-lit' : 'star-dim'"
                                            />
                                        </template>
                                        <IconSvg v-else name="lock" :size="12" class="lock-dim" />
                                    </div>
                                </button>
                            </div>

                            <!-- Compact Difficulty Row inside Sector Map -->
                            <div class="sector-diff-row">
                                <span class="sector-diff-label">当前难度：</span>
                                <button
                                    v-for="diff in difficulties"
                                    :key="'sd-' + diff.key"
                                    type="button"
                                    class="mini-diff-btn"
                                    :class="['is-' + diff.key, { 'is-active': store.difficulty === diff.key }]"
                                    @click="$emit('select-difficulty', diff.key)"
                                >
                                    {{ diff.label }}
                                </button>
                            </div>

                            <!-- Selected Stage Tactical Briefing -->
                            <div class="sector-brief">
                                <div class="brief-boss-wrap">
                                    <img
                                        class="brief-boss-avatar"
                                        :src="selectedConfig.boss.sprite"
                                        :alt="selectedConfig.boss.name"
                                    />
                                    <div class="brief-info">
                                        <div class="brief-title">
                                            <strong>第 {{ selectedConfig.level }} 关 · {{ selectedConfig.name }}</strong>
                                            <span class="brief-target">领主：{{ selectedConfig.boss.name }}</span>
                                        </div>
                                        <div class="brief-tags">
                                            <span class="brief-tag is-boss-tag">{{ selectedConfig.boss.spells[0].name }}</span>
                                            <span class="brief-tag">
                                                {{ selectedConfig.boss.spells.length }} 管血 · 总血 {{ selectedConfig.boss.spells.reduce((s, sp) => s + sp.hp, 0) }}
                                            </span>
                                            <span class="brief-tag">前哨 {{ selectedConfig.target }} 敌</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="brief-actions">
                                    <button type="button" class="btn-ghost" @click="$emit('show-menu')">
                                        返回
                                    </button>
                                    <button
                                        id="launchStageBtn"
                                        type="button"
                                        class="btn-primary"
                                        :disabled="selectedConfig.level > store.progress.unlockedLevel"
                                        @click="$emit('start-campaign', selectedConfig.level)"
                                    >
                                        <IconSvg name="play" :size="15" />
                                        <span>出击第 {{ selectedConfig.level }} 关</span>
                                    </button>
                                </div>
                            </div>
                        </template>

                        <!-- ================= 3. PAUSE MODAL ================= -->
                        <template v-else-if="store.view === 'paused'">
                            <div class="result-emblem emblem-pause">
                                <IconSvg name="pause" :size="26" />
                            </div>
                            <p class="modal-eyebrow">MISSION PAUSED</p>
                            <h2 class="modal-title modal-title-sm">任务已暂停</h2>
                            <p class="modal-subtitle">战场与弹幕时间已冻结。可继续作战、重开本局或返回主菜单。</p>

                            <div class="modal-actions">
                                <button id="resumeBtn" type="button" class="btn-primary" @click="$emit('resume')">
                                    <IconSvg name="play" :size="15" />
                                    <span>继续任务</span>
                                </button>
                                <button type="button" class="btn-secondary" @click="$emit('restart')">
                                    <IconSvg name="refresh" :size="15" />
                                    <span>重新开始</span>
                                </button>
                                <button type="button" class="btn-ghost" @click="$emit('show-menu')">
                                    <IconSvg name="home" :size="15" />
                                    <span>返回主菜单</span>
                                </button>
                            </div>
                        </template>

                        <!-- ================= 4. VICTORY / DEFEAT RESULT ================= -->
                        <template v-else-if="store.view === 'result' && store.result">
                            <div v-if="store.result.outcome === 'victory'" class="victory-stars" aria-label="通关星级">
                                <span
                                    v-for="s in 3"
                                    :key="s"
                                    class="hero-star"
                                    :class="{ 'is-earned': s <= store.result.stars, 'is-center': s === 2 }"
                                >
                                    <IconSvg :name="s <= store.result.stars ? 'star' : 'starOutline'" :size="s === 2 ? 38 : 30" />
                                </span>
                            </div>
                            <div v-else class="result-emblem emblem-defeat">
                                <IconSvg name="alert" :size="28" />
                            </div>

                            <p class="modal-eyebrow">
                                <template v-if="store.result.outcome === 'victory'">
                                    {{ store.result.isFinalLevel ? 'ALL 100 STAGES CLEARED' : 'STAGE ' + store.result.level + ' CLEAR · ' + store.result.difficultyEn }}
                                </template>
                                <template v-else>
                                    {{ store.result.mode === 'campaign' ? 'STAGE ' + store.result.level + ' FAILED · ' + store.result.difficultyEn : 'SURVIVAL COMPLETE · ' + store.result.difficultyEn }}
                                </template>
                            </p>

                            <h2 class="modal-title modal-title-sm">
                                <template v-if="store.result.outcome === 'victory'">
                                    {{ store.result.isFinalLevel ? (isClassic ? '百关星域全部通关！' : '百关幻想终焉通关！') : '第 ' + store.result.level + ' 关胜利' }}
                                </template>
                                <template v-else>
                                    {{ store.result.mode === 'campaign' ? '第 ' + store.result.level + ' 关防线失守' : '火星防线失守' }}
                                </template>
                            </h2>

                            <p class="modal-subtitle">
                                <template v-if="store.result.outcome === 'victory'">
                                    {{ store.result.isFinalLevel
                                        ? (isClassic ? '火星防线全面告捷！你已彻底击溃全部 100 关外星母潮军团！' : '你已跨越全部 100 关弹幕试炼，彻底击溃终极幻想主宰！')
                                        : '成功击破「' + store.result.bossName + '」，下一战区「' + store.result.nextLevelName + '」已开放。' }}
                                </template>
                                <template v-else>
                                    {{ store.result.mode === 'campaign'
                                        ? (isClassic ? '善用 Shift 低速闪避与 X/B 超能核炮化解弹幕危机，再次挑战！' : '善用 Shift 低速微操与 X/B 灵击符卡化解弹幕危机，再次挑战！')
                                        : '成功坚守至第 ' + store.result.level + ' 级，历史最高纪录 ' + formatScore(store.progress.survivalBest) + '。' }}
                                </template>
                            </p>

                            <p v-if="store.result.cheatUsed" class="cheat-note-pill">
                                <IconSvg name="sparkles" :size="13" /> 本次作弊对局不覆盖正常最高分纪录
                            </p>

                            <!-- Symmetrical 4-Column Telemetry Strip -->
                            <div class="telemetry-grid">
                                <div class="telemetry-cell is-primary">
                                    <span>最终得分</span>
                                    <strong>{{ formatScore(store.result.score) }}</strong>
                                </div>
                                <div class="telemetry-cell">
                                    <span>擦弹 (GRAZE)</span>
                                    <strong>{{ store.result.graze }}</strong>
                                </div>
                                <div class="telemetry-cell">
                                    <span>最高连击</span>
                                    <strong>×{{ store.result.maxCombo }}</strong>
                                </div>
                                <div class="telemetry-cell">
                                    <span>作战用时</span>
                                    <strong>{{ store.result.timeStr }}</strong>
                                </div>
                            </div>

                            <div class="modal-actions">
                                <template v-if="store.result.outcome === 'victory'">
                                    <button
                                        v-if="!store.result.isFinalLevel"
                                        id="nextLevelBtn"
                                        type="button"
                                        class="btn-primary"
                                        @click="$emit('start-campaign', store.result.level + 1, store.result.score, store.result.cheatUsed)"
                                    >
                                        <IconSvg name="play" :size="15" />
                                        <span>进入第 {{ store.result.level + 1 }} 关</span>
                                    </button>
                                    <button
                                        v-else
                                        type="button"
                                        class="btn-primary"
                                        @click="$emit('show-menu')"
                                    >
                                        <IconSvg name="trophy" :size="15" />
                                        <span>返回主菜单</span>
                                    </button>
                                    <button
                                        type="button"
                                        class="btn-secondary"
                                        @click="$emit('start-campaign', store.result.level, store.result.levelStartScore, false)"
                                    >
                                        <IconSvg name="refresh" :size="15" />
                                        <span>重玩本关</span>
                                    </button>
                                    <button type="button" class="btn-ghost" @click="$emit('open-campaign')">
                                        <IconSvg name="grid" :size="15" />
                                        <span>选择关卡</span>
                                    </button>
                                </template>

                                <template v-else>
                                    <button type="button" class="btn-primary" @click="$emit('restart')">
                                        <IconSvg name="refresh" :size="15" />
                                        <span>{{ store.result.mode === 'campaign' ? '重新挑战' : '再次出击' }}</span>
                                    </button>
                                    <button
                                        v-if="store.result.mode === 'campaign'"
                                        type="button"
                                        class="btn-secondary"
                                        @click="$emit('open-campaign')"
                                    >
                                        <IconSvg name="grid" :size="15" />
                                        <span>选择关卡</span>
                                    </button>
                                    <button type="button" class="btn-ghost" @click="$emit('show-menu')">
                                        <IconSvg name="home" :size="15" />
                                        <span>返回主菜单</span>
                                    </button>
                                </template>
                            </div>
                        </template>
                    </div>
                </div>
            </Transition>
        `
    };

    // =========================================================================
    // Mobile Touch Controls Component (With Focus & Spell Bomb!)
    // =========================================================================
    const TouchDeck = {
        name: "TouchDeck",
        props: { isClassic: { type: Boolean, default: false } },
        emits: ["touch-control", "trigger-bomb"],
        template: `
            <div class="touch-controls" aria-label="触控操作">
                <div class="touch-dpad">
                    <button
                        class="touch-button dpad-up"
                        type="button"
                        aria-label="向上移动"
                        @pointerdown.prevent="$emit('touch-control', 'touchUp', true)"
                        @pointerup.prevent="$emit('touch-control', 'touchUp', false)"
                        @pointercancel.prevent="$emit('touch-control', 'touchUp', false)"
                        @lostpointercapture="$emit('touch-control', 'touchUp', false)"
                        @contextmenu.prevent
                    >↑</button>
                    <button
                        class="touch-button dpad-left"
                        type="button"
                        aria-label="向左移动"
                        @pointerdown.prevent="$emit('touch-control', 'touchLeft', true)"
                        @pointerup.prevent="$emit('touch-control', 'touchLeft', false)"
                        @pointercancel.prevent="$emit('touch-control', 'touchLeft', false)"
                        @lostpointercapture="$emit('touch-control', 'touchLeft', false)"
                        @contextmenu.prevent
                    >←</button>
                    <button
                        class="touch-button dpad-down"
                        type="button"
                        aria-label="向下移动"
                        @pointerdown.prevent="$emit('touch-control', 'touchDown', true)"
                        @pointerup.prevent="$emit('touch-control', 'touchDown', false)"
                        @pointercancel.prevent="$emit('touch-control', 'touchDown', false)"
                        @lostpointercapture="$emit('touch-control', 'touchDown', false)"
                        @contextmenu.prevent
                    >↓</button>
                    <button
                        class="touch-button dpad-right"
                        type="button"
                        aria-label="向右移动"
                        @pointerdown.prevent="$emit('touch-control', 'touchRight', true)"
                        @pointerup.prevent="$emit('touch-control', 'touchRight', false)"
                        @pointercancel.prevent="$emit('touch-control', 'touchRight', false)"
                        @lostpointercapture="$emit('touch-control', 'touchRight', false)"
                        @contextmenu.prevent
                    >→</button>
                </div>
                <div class="touch-actions">
                    <button
                        class="touch-button touch-focus"
                        type="button"
                        aria-label="低速聚焦"
                        @pointerdown.prevent="$emit('touch-control', 'touchFocus', true)"
                        @pointerup.prevent="$emit('touch-control', 'touchFocus', false)"
                        @pointercancel.prevent="$emit('touch-control', 'touchFocus', false)"
                        @lostpointercapture="$emit('touch-control', 'touchFocus', false)"
                        @contextmenu.prevent
                    >低速</button>
                    <button
                        class="touch-button touch-bomb"
                        type="button"
                        :aria-label="isClassic ? '释放超能核炮' : '释放灵击符卡'"
                        @pointerdown.prevent="$emit('trigger-bomb')"
                        @contextmenu.prevent
                    >{{ isClassic ? '核炮' : '符卡' }}</button>
                    <button
                        class="touch-button touch-fire"
                        type="button"
                        aria-label="发射火箭"
                        @pointerdown.prevent="$emit('touch-control', 'touchFire', true)"
                        @pointerup.prevent="$emit('touch-control', 'touchFire', false)"
                        @pointercancel.prevent="$emit('touch-control', 'touchFire', false)"
                        @lostpointercapture="$emit('touch-control', 'touchFire', false)"
                        @contextmenu.prevent
                    >发射</button>
                </div>
            </div>
        `
    };

    // =========================================================================
    // Stage 100 Grand Finale Ending Cinema (Fade-to-Black + Generated Art + Staff Roll)
    // =========================================================================
    const EndingCredits = {
        name: "EndingCredits",
        props: {
            store: { type: Object, required: true },
            endingTracks: { type: Array, required: true }
        },
        emits: ["finish", "change-ending-track"],
        setup(props, { emit }) {
            const endingCanvasRef = ref(null);
            const active = computed(() => props.store.view === "ending");
            const isClassic = computed(() => props.store.themeMode === "classic");
            const currentEndingTrack = computed(() =>
                props.endingTracks.find((t) => t.key === props.store.audio.endingTrack) || props.endingTracks[0]
            );
            function cycleEndingTrack() {
                const idx = props.endingTracks.findIndex((t) => t.key === props.store.audio.endingTrack);
                const next = props.endingTracks[(idx + 1) % props.endingTracks.length];
                if (next) emit("change-ending-track", next.key);
            }
            const elapsedSec = ref(0);
            const TOTAL_DURATION = 44.0;

            const totalStars = computed(() =>
                Object.values(props.store.progress.levelStars).reduce((sum, n) => sum + Number(n || 0), 0)
            );
            const progressPct = computed(() => Math.min(100, (elapsedSec.value / TOTAL_DURATION) * 100));
            const sceneVisible = computed(() => elapsedSec.value >= 2.0);
            const introVisible = computed(() => elapsedSec.value >= 0.6 && elapsedSec.value < 4.2);

            const GALLERY_CHARS = [
                { key: "reimu", name: "博丽灵梦", title: "乐园的巫女" },
                { key: "marisa", name: "雾雨魔理沙", title: "普通的魔法使" },
                { key: "sakuya", name: "十六夜咲夜", title: "红魔馆女仆长" },
                { key: "youmu", name: "魂魄妖梦", title: "半人半灵庭师" },
                { key: "yuyuko", name: "西行寺幽幽子", title: "白玉楼亡灵公主" },
                { key: "remilia", name: "蕾米莉亚", title: "永远鲜红的幼月" },
                { key: "yukari", name: "八云紫", title: "境界的妖怪" },
                { key: "sanae", name: "东风谷早苗", title: "风祝的现人神" },
                { key: "tenshi", name: "比那名居天子", title: "非想非非想天之女" },
                { key: "utsuho", name: "灵乌路空", title: "地底核融合鸟" }
            ];

            const activePortrait = computed(() => {
                if (isClassic.value || elapsedSec.value < 3.5) return null;
                const idx = Math.floor((elapsedSec.value - 3.5) / 4.0) % GALLERY_CHARS.length;
                return GALLERY_CHARS[idx];
            });

            let rafId = null;
            let startMs = 0;
            const rocketImg = new Image();
            rocketImg.src = "assets/player.png";

            const endingStars = Array.from({ length: 190 }, (_, i) => ({
                x: ((i * 197 + 43) % 1024),
                y: ((i * 89 + 19) % 480),
                r: (i % 5 === 0) ? 1.85 : (i % 2 === 0) ? 1.25 : 0.8,
                phase: i * 0.73,
                speed: 0.9 + (i % 7) * 0.28,
                tint: i % 6 === 0 ? "255, 224, 175" : i % 4 === 0 ? "175, 232, 255" : "255, 255, 255"
            }));

            const petals = Array.from({ length: 52 }, (_, i) => ({
                x: (i * 73) % 1024,
                y: (i * 59) % 768,
                vx: -28 - (i % 5) * 8,
                vy: 18 + (i % 4) * 7,
                size: 4.5 + (i % 4) * 1.6,
                rot: i * 0.5,
                rotSpd: 0.8 + (i % 3) * 0.5,
                sway: i * 1.1
            }));

            function drawEndingScene(t) {
                const cvs = endingCanvasRef.value;
                if (!cvs) return;
                const ctx = cvs.getContext("2d");
                if (!ctx) return;
                const W = 1024;
                const H = 768;

                // 1. Rich twilight-to-midnight starry cosmos sky gradient
                const sky = ctx.createLinearGradient(0, 0, 0, H);
                sky.addColorStop(0, "#040818");
                sky.addColorStop(0.36, "#0d1a3d");
                sky.addColorStop(0.64, isClassic.value ? "#1a284c" : "#2b1c48");
                sky.addColorStop(0.80, isClassic.value ? "#693430" : "#8c3d59");
                sky.addColorStop(0.90, "#d97745");
                sky.addColorStop(1, "#160d18");
                ctx.fillStyle = sky;
                ctx.fillRect(0, 0, W, H);

                // 2. Soft undulating Aurora Borealis ribbons
                ctx.save();
                ctx.globalCompositeOperation = "lighter";
                for (let band = 0; band < 3; band += 1) {
                    const grad = ctx.createLinearGradient(0, 80 + band * 55, 0, 290 + band * 50);
                    const cMain = band === 0
                        ? "rgba(56, 232, 255, 0.14)"
                        : band === 1
                            ? (isClassic.value ? "rgba(96, 165, 250, 0.11)" : "rgba(244, 114, 182, 0.13)")
                            : "rgba(167, 139, 250, 0.10)";
                    grad.addColorStop(0, "rgba(0,0,0,0)");
                    grad.addColorStop(0.5, cMain);
                    grad.addColorStop(1, "rgba(0,0,0,0)");
                    ctx.fillStyle = grad;
                    ctx.beginPath();
                    ctx.moveTo(0, 320);
                    for (let x = 0; x <= W; x += 32) {
                        const y = 145 + band * 48 + Math.sin(x * 0.0055 + t * (0.42 + band * 0.12) + band) * 34;
                        ctx.lineTo(x, y);
                    }
                    ctx.lineTo(W, 380);
                    ctx.closePath();
                    ctx.fill();
                }
                ctx.restore();

                // 3. Twinkling Starfield & Periodic Shooting Stars
                for (const s of endingStars) {
                    const a = 0.25 + (Math.sin(t * s.speed + s.phase) + 1) * 0.36;
                    ctx.fillStyle = `rgba(${s.tint}, ${a.toFixed(2)})`;
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                    ctx.fill();
                }

                const meteorCycle = t % 5.5;
                if (meteorCycle < 1.1) {
                    const p = meteorCycle / 1.1;
                    const mx = 860 - p * 460;
                    const my = 70 + p * 195;
                    const mg = ctx.createLinearGradient(mx, my, mx + 95, my - 40);
                    mg.addColorStop(0, "rgba(255, 255, 255, 0.92)");
                    mg.addColorStop(1, "rgba(56, 232, 255, 0)");
                    ctx.strokeStyle = mg;
                    ctx.lineWidth = 2.2;
                    ctx.beginPath();
                    ctx.moveTo(mx, my);
                    ctx.lineTo(mx + 95, my - 40);
                    ctx.stroke();
                }

                // 4. Luminous Moon & Horizon Sun-Afterglow
                const moonX = 760;
                const moonY = 178;
                const moonGlow = ctx.createRadialGradient(moonX, moonY, 16, moonX, moonY, 130);
                moonGlow.addColorStop(0, "rgba(255, 244, 214, 0.45)");
                moonGlow.addColorStop(0.45, "rgba(186, 230, 253, 0.14)");
                moonGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
                ctx.fillStyle = moonGlow;
                ctx.beginPath();
                ctx.arc(moonX, moonY, 130, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = "#fff8dc";
                ctx.beginPath();
                ctx.arc(moonX, moonY, 34, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "#0a1432";
                ctx.beginPath();
                ctx.arc(moonX + 12, moonY - 7, 30, 0, Math.PI * 2);
                ctx.fill();

                // 5. Distant Layered Mars Mountains & Reflective Lake Horizon
                ctx.fillStyle = isClassic.value ? "#1d1424" : "#241634";
                ctx.beginPath();
                ctx.moveTo(0, 610);
                ctx.lineTo(130, 535);
                ctx.lineTo(290, 575);
                ctx.lineTo(470, 515);
                ctx.lineTo(660, 565);
                ctx.lineTo(840, 500);
                ctx.lineTo(1024, 555);
                ctx.lineTo(1024, H);
                ctx.lineTo(0, H);
                ctx.closePath();
                ctx.fill();

                // Tranquil twilight lake reflection strip
                const lake = ctx.createLinearGradient(0, 615, 0, H);
                lake.addColorStop(0, "rgba(217, 119, 69, 0.34)");
                lake.addColorStop(0.4, "rgba(45, 28, 72, 0.55)");
                lake.addColorStop(1, "#090a14");
                ctx.fillStyle = lake;
                ctx.fillRect(0, 615, W, H - 615);

                // Foreground cliff ridge silhouettes
                ctx.fillStyle = "#0b0c18";
                ctx.beginPath();
                ctx.moveTo(0, 650);
                ctx.quadraticCurveTo(180, 608, 340, 668);
                ctx.lineTo(340, H);
                ctx.lineTo(0, H);
                ctx.closePath();
                ctx.fill();

                ctx.beginPath();
                ctx.moveTo(640, H);
                ctx.lineTo(640, 655);
                ctx.quadraticCurveTo(830, 595, 1024, 632);
                ctx.lineTo(1024, H);
                ctx.closePath();
                ctx.fill();

                // 6. Right-Ridge Landmark: Hakurei Torii Gate (Touhou/Dual) OR Mars Orbital Relay Dome (Classic)
                if (!isClassic.value) {
                    const tx = 815;
                    const ty = 618;
                    ctx.save();
                    ctx.fillStyle = "#b92b3f";
                    ctx.strokeStyle = "#ff6b81";
                    ctx.lineWidth = 1.5;
                    // Pillars
                    ctx.fillRect(tx - 44, ty - 102, 11, 104);
                    ctx.fillRect(tx + 33, ty - 102, 11, 104);
                    // Lower crossbeam (Nuki)
                    ctx.fillRect(tx - 58, ty - 76, 116, 9);
                    // Top curved lintel (Kasagi)
                    ctx.beginPath();
                    ctx.moveTo(tx - 72, ty - 106);
                    ctx.quadraticCurveTo(tx, ty - 92, tx + 72, ty - 106);
                    ctx.lineTo(tx + 68, ty - 93);
                    ctx.quadraticCurveTo(tx, ty - 82, tx - 68, ty - 93);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    // Center tablet
                    ctx.fillStyle = "#160c18";
                    ctx.fillRect(tx - 8, ty - 95, 16, 20);
                    ctx.restore();
                } else {
                    // Pure Classic Sci-Fi Mars Colony Dome & Beacon Tower
                    const bx = 820;
                    const by = 620;
                    ctx.save();
                    ctx.fillStyle = "#1a2844";
                    ctx.strokeStyle = "#38e8ff";
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(bx, by, 54, Math.PI, 0);
                    ctx.fill();
                    ctx.stroke();
                    ctx.strokeStyle = "rgba(56, 232, 255, 0.7)";
                    ctx.beginPath();
                    ctx.moveTo(bx, by - 54);
                    ctx.lineTo(bx, by - 118);
                    ctx.stroke();
                    const pulseR = 6 + Math.sin(t * 4) * 2.5;
                    ctx.fillStyle = "#38e8ff";
                    ctx.beginPath();
                    ctx.arc(bx, by - 122, pulseR, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }

                // 7. Serene Hovering R-10 Mars Starfighter on Left Ridge
                const rx = 185 + Math.sin(t * 0.55) * 14;
                const ry = 555 + Math.sin(t * 1.45) * 8;
                ctx.save();
                ctx.translate(rx, ry);
                ctx.rotate(Math.sin(t * 0.7) * 0.04);
                const engGlow = ctx.createRadialGradient(0, 32, 4, 0, 32, 46);
                engGlow.addColorStop(0, "rgba(56, 232, 255, 0.65)");
                engGlow.addColorStop(1, "rgba(56, 232, 255, 0)");
                ctx.fillStyle = engGlow;
                ctx.beginPath();
                ctx.arc(0, 32, 46, 0, Math.PI * 2);
                ctx.fill();
                if (rocketImg.complete && rocketImg.naturalWidth > 0) {
                    ctx.drawImage(rocketImg, -46, -46, 92, 92);
                }
                ctx.restore();

                // 8. Drifting Sakura Petals (Touhou/Dual) or Golden Stardust (Classic)
                ctx.save();
                for (const pt of petals) {
                    const px = ((pt.x + pt.vx * t + Math.sin(t * 1.2 + pt.sway) * 24) % W + W) % W;
                    const py = ((pt.y + pt.vy * t) % H + H) % H;
                    ctx.save();
                    ctx.translate(px, py);
                    ctx.rotate(pt.rot + t * pt.rotSpd);
                    if (!isClassic.value) {
                        ctx.fillStyle = "rgba(255, 196, 220, 0.76)";
                        ctx.beginPath();
                        ctx.ellipse(0, 0, pt.size, pt.size * 0.52, 0, 0, Math.PI * 2);
                        ctx.fill();
                    } else {
                        ctx.fillStyle = "rgba(125, 245, 255, 0.62)";
                        ctx.beginPath();
                        ctx.arc(0, 0, pt.size * 0.42, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    ctx.restore();
                }
                ctx.restore();

                // Soft cinema left vignette so scrolling credits remain crystal-readable
                const vig = ctx.createLinearGradient(0, 0, W * 0.66, 0);
                vig.addColorStop(0, "rgba(3, 6, 16, 0.84)");
                vig.addColorStop(0.68, "rgba(3, 6, 16, 0.58)");
                vig.addColorStop(1, "rgba(3, 6, 16, 0.14)");
                ctx.fillStyle = vig;
                ctx.fillRect(0, 0, W, H);
            }

            function stopLoop() {
                if (rafId) {
                    window.cancelAnimationFrame(rafId);
                    rafId = null;
                }
            }

            function tick(now) {
                if (!active.value) {
                    stopLoop();
                    return;
                }
                const sec = (now - startMs) / 1000;
                elapsedSec.value = sec;
                drawEndingScene(sec);
                if (sec >= TOTAL_DURATION) {
                    stopLoop();
                    emit("finish");
                    return;
                }
                rafId = window.requestAnimationFrame(tick);
            }

            watch(active, (isOn) => {
                stopLoop();
                if (isOn) {
                    elapsedSec.value = 0;
                    startMs = performance.now();
                    rafId = window.requestAnimationFrame(tick);
                }
            }, { immediate: true });

            onBeforeUnmount(stopLoop);

            return {
                endingCanvasRef,
                active,
                isClassic,
                currentEndingTrack,
                cycleEndingTrack,
                elapsedSec,
                totalStars,
                progressPct,
                sceneVisible,
                introVisible,
                activePortrait,
                formatScore
            };
        },
        template: `
            <Transition name="ending-fade">
                <div v-if="active" id="endingCinema" class="ending-cinema" role="dialog" aria-label="通关结局与制作人员名单">
                    <!-- Generated Live Animated Twilight Victory Canvas -->
                    <canvas
                        ref="endingCanvasRef"
                        class="ending-canvas"
                        :class="{ 'is-visible': sceneVisible }"
                        width="1024"
                        height="768"
                    ></canvas>

                    <!-- Initial Fade-to-Black Grand Intertitle -->
                    <Transition name="pop">
                        <div v-if="introVisible" class="ending-intertitle">
                            <p class="ending-eyebrow">ALL 100 STAGES CLEARED</p>
                            <h2>{{ isClassic ? '百关远征 · 全面告捷' : '非想天则 · 幻想百关全破' }}</h2>
                            <p class="ending-bgm-note">♪ {{ currentEndingTrack.label }} · {{ currentEndingTrack.subtitle }}</p>
                        </div>
                    </Transition>

                    <!-- Soft Hero Memory Vignette on Right Side (Touhou/Dual) -->
                    <Transition name="pop" mode="out-in">
                        <div v-if="activePortrait" :key="activePortrait.key" class="ending-portrait-card">
                            <img :src="'assets/soku/cutin/' + activePortrait.key + '.png'" :alt="activePortrait.name" />
                            <div class="ending-portrait-caption">
                                <strong>{{ activePortrait.name }}</strong>
                                <small>{{ activePortrait.title }}</small>
                            </div>
                        </div>
                    </Transition>

                    <!-- Vertical Cinema Scrolling Staff Roll -->
                    <div v-if="sceneVisible" class="credits-viewport" aria-label="制作人员滚动名单">
                        <div class="credits-roll">
                            <div class="credit-hero">
                                <p class="credit-kicker">{{ isClassic ? 'MARS DEFENCE FORCE · FINALE' : 'MARS DEFENCE × TOUHOU HISOUTENSOKU' }}</p>
                                <h3>{{ isClassic ? '火箭大战外星人' : '火箭大战外星人 · 幻想弹幕百关版' }}</h3>
                                <p class="credit-sub">— STAFF ROLL · 制作人员 —</p>
                            </div>

                            <div class="credit-block">
                                <h4>ORIGINAL PROJECT · 原始开源项目</h4>
                                <p>37f / alien</p>
                                <small>github.com/37f/alien</small>
                            </div>

                            <div class="credit-block">
                                <h4>UI ARCHITECTURE · 界面与框架升级</h4>
                                <p>Vue 3 响应式指挥台架构</p>
                                <p>深空玻璃拟态视觉与零构建离线方案</p>
                            </div>

                            <div class="credit-block">
                                <h4>DANMAKU ENGINE · 弹幕与关卡系统</h4>
                                <p>Canvas 2D 60fps 离屏渲染引擎</p>
                                <p>10 大星域 / 异变章节 · 100 关递进血条领主战</p>
                                <p>22 种正作 & 战术道具 · 预警激光 · 6 大经典弹幕</p>
                            </div>

                            <div v-if="!isClassic" class="credit-block">
                                <h4>TOUHOU TRIBUTE · 东方幻想乡原作致敬</h4>
                                <p>上海爱丽丝幻乐团 (ZUN)</p>
                                <p>黄昏边境 · 《东方非想天则》《东方绯想天》</p>
                            </div>

                            <div class="credit-block">
                                <h4>SOUNDTRACK · 配乐与音效</h4>
                                <p>Ending BGM · 巨大な影と小さな結末 / 凯旋交响终章（可切换）</p>
                                <p>21 首非想天则原版 Boss 战曲目 · 4 首经典星际配乐</p>
                                <p>Web Audio ZUN-pet 实时程序化合成器</p>
                            </div>

                            <div class="credit-block">
                                <h4>STARRING · 参演自机与领主</h4>
                                <p>火星战机 R-10</p>
                                <template v-if="!isClassic">
                                    <p>博丽灵梦 · 雾雨魔理沙 · 十六夜咲夜 · 东风谷早苗</p>
                                    <p>魂魄妖梦 · 西行寺幽幽子 · 八云紫 · 蕾米莉亚</p>
                                    <p>琪露诺 · 铃仙 · 比那名居天子 · 泄矢诹访子 · 灵乌路空</p>
                                    <p>特别隐藏领主 · 太古大鲶鱼</p>
                                </template>
                                <template v-else>
                                    <p>火星防卫军 R-10 截击编队</p>
                                    <p>十大星域外星母潮领主军团</p>
                                </template>
                            </div>

                            <div v-if="store.result" class="credit-block credit-record">
                                <h4>COMMANDER RECORD · 本次百关通关纪念</h4>
                                <p>通关难度：{{ store.result.difficultyLabel }} ({{ store.result.difficultyEn }})</p>
                                <p>出击自机：{{ store.result.fighterName || '火星战机 R-10' }}</p>
                                <p>最终得分：{{ formatScore(store.result.score) }} · 最高连击 ×{{ store.result.maxCombo }}</p>
                                <p>总计星级：★ {{ totalStars }} / 300</p>
                            </div>

                            <div class="credit-finale">
                                <p class="credit-thanks">THANK YOU FOR PLAYING!</p>
                                <small>感谢指挥官一路陪伴，征服全部 100 关星海与弹幕！</small>
                            </div>
                        </div>
                    </div>

                    <!-- Persistent Ending Track Toggle + ESC Skip Hint & Button -->
                    <div class="ending-controls">
                        <span class="ending-hint">等待结尾播完，或按 <kbd>ESC</kbd> 立即弹出过关提示</span>
                        <button
                            id="switchEndingBgmBtn"
                            type="button"
                            class="ending-bgm-btn"
                            :title="'当前结尾曲：' + currentEndingTrack.label + '（点击切换另一首）'"
                            @click="cycleEndingTrack"
                        >
                            ♪ 切换结尾曲：{{ currentEndingTrack.label }}
                        </button>
                        <button id="skipEndingBtn" type="button" class="ending-skip-btn" @click="$emit('finish')">
                            跳过结尾 (ESC)
                        </button>
                    </div>

                    <div class="ending-progress-bar" aria-hidden="true">
                        <div class="ending-progress-fill" :style="{ width: progressPct + '%' }"></div>
                    </div>
                </div>
            </Transition>
        `
    };

    // =========================================================================
    // Root Vue 3 Application
    // =========================================================================
    const App = {
        name: "AlienGameApp",
        components: {
            TopCommandBar,
            CombatHud,
            BuffStrip,
            SpellCutIn,
            MissionOverlay,
            EndingCredits,
            TouchDeck
        },
        setup() {
            const canvasRef = ref(null);
            const store = reactive({
                view: "menu",
                difficulty: "normal",
                fighter: "rocket",
                themeMode: "dual",
                selectedChapter: 1,
                selectedLevel: 1,
                cheatOpen: false,
                musicOpen: false,
                announcement: "",
                result: null,
                audio: {
                    enabled: true,
                    volume: 75,
                    track: "soku_reimu",
                    musicPlaying: false,
                    bossBgmEnabled: true,
                    bossThemeOverride: "auto",
                    bossBgmPlaying: false,
                    activeBossThemeLabel: "",
                    endingTrack: "default"
                },
                progress: {
                    survivalBest: 0,
                    campaignBest: 0,
                    unlockedLevel: 1,
                    levelStars: {}
                },
                cheats: {
                    invincible: false,
                    rapidFire: false,
                    autoFire: false,
                    maxWeapon: false,
                    infiniteBombs: false
                },
                hud: {
                    status: "ready",
                    mode: null,
                    difficulty: "normal",
                    score: 0,
                    lives: 3,
                    maxLives: 3,
                    bombs: 3,
                    power: 1.0,
                    lifePieces: 0,
                    bombPieces: 0,
                    absorberCount: 0,
                    graze: 0,
                    level: 1,
                    weaponTier: 1,
                    combo: 0,
                    maxCombo: 0,
                    campaignLevel: 1,
                    campaignKills: 0,
                    campaignTarget: 10,
                    bossActive: false,
                    activeSpell: null,
                    cutin: null,
                    focused: false,
                    cheatUsed: false,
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
                    slowMo: 0,
                    elapsed: 0,
                    shotsFired: 0,
                    shotsHit: 0
                }
            });

            const engine = window.createAlienEngine(store);

            const isClassicTheme = computed(() => store.themeMode === "classic");
            const activeChapters = computed(() => isClassicTheme.value ? CLASSIC_CHAPTERS : CHAPTERS);
            const activeLevels = computed(() => isClassicTheme.value ? CLASSIC_LEVELS : CAMPAIGN_LEVELS);

            watch(
                () => store.themeMode,
                (mode) => {
                    document.title = mode === "classic"
                        ? "火箭大战外星人 · 经典百关版"
                        : "火箭大战外星人 · 幻想弹幕百关版";
                },
                { immediate: true }
            );

            function closePopovers() {
                store.cheatOpen = false;
                store.musicOpen = false;
            }

            function onSelectChapter(chIndex) {
                store.selectedChapter = chIndex;
                const firstInChapter = (chIndex - 1) * 10 + 1;
                const lastInChapter = chIndex * 10;
                if (store.selectedLevel < firstInChapter || store.selectedLevel > lastInChapter) {
                    store.selectedLevel = Math.min(lastInChapter, Math.max(firstInChapter, Math.min(store.progress.unlockedLevel, firstInChapter)));
                }
            }

            onMounted(() => {
                if (canvasRef.value) engine.mount(canvasRef.value);
                document.addEventListener("click", closePopovers);
            });

            onBeforeUnmount(() => {
                document.removeEventListener("click", closePopovers);
                engine.unmount();
            });

            return {
                canvasRef,
                store,
                tracks: TRACKS,
                bossThemes: BOSS_THEMES,
                endingTracks: ENDING_TRACKS,
                difficulties: DIFFICULTIES,
                fighters: FIGHTERS,
                isClassicTheme,
                chapters: activeChapters,
                levels: activeLevels,
                width: CONFIG.width,
                height: CONFIG.height,
                onSelectDifficulty: (key) => engine.setDifficulty(key),
                onSelectFighter: (key) => engine.setFighter(key),
                onSelectTheme: (mode) => engine.setThemeMode(mode),
                onChangeTrack: (key) => engine.changeTrack(key),
                onChangeEndingTrack: (key) => engine.changeEndingTrack(key),
                onToggleBossBgm: (val) => engine.setBossBgmEnabled(val),
                onSelectBossTheme: (key) => engine.setBossThemeOverride(key),
                onToggleSound: () => engine.toggleSound(),
                onSetVolume: (vol) => engine.setVolume(vol),
                onTogglePause: () => engine.togglePause(),
                onSetCheat: (name, val, label) => engine.setCheat(name, val, label),
                onSummonBoss: () => engine.summonStageBossNow(),
                onDropFreeze: () => engine.dropFreezeItemsNow(),
                onDropTactical: () => engine.dropTacticalPackNow(),
                onSkipLevel: () => engine.skipCampaignLevel(),
                onUnlockAll: () => engine.unlockAllLevels(),
                onPreviewEnding: () => engine.previewEndingNow(),
                onFinishEnding: () => engine.finishEndingSequence(),
                onStartSurvival: () => engine.startSurvival(),
                onOpenCampaign: () => engine.openCampaignSelect(),
                onStartCampaign: (level, score = 0, cheat = false) => engine.startCampaign(level, score, cheat),
                onSelectChapter,
                onSelectLevel: (level) => { store.selectedLevel = level; },
                onResume: () => engine.resumeGame(),
                onRestart: () => engine.restartCurrentTask(),
                onShowMenu: () => engine.showMainMenu(),
                onTouchControl: (prop, active) => engine.setTouchControl(prop, active),
                onTriggerBomb: () => engine.triggerSpellBomb()
            };
        },
        template: `
            <main class="app-viewport">
                <div class="ambient-glow ambient-glow-a" aria-hidden="true"></div>
                <div class="ambient-glow ambient-glow-b" aria-hidden="true"></div>

                <div class="command-deck">
                    <TopCommandBar
                        :store="store"
                        :tracks="tracks"
                        :boss-themes="bossThemes"
                        :ending-tracks="endingTracks"
                        @change-track="onChangeTrack"
                        @change-ending-track="onChangeEndingTrack"
                        @toggle-boss-bgm="onToggleBossBgm"
                        @select-boss-theme="onSelectBossTheme"
                        @toggle-sound="onToggleSound"
                        @set-volume="onSetVolume"
                        @toggle-pause="onTogglePause"
                        @set-cheat="onSetCheat"
                        @summon-boss="onSummonBoss"
                        @drop-freeze="onDropFreeze"
                        @drop-tactical="onDropTactical"
                        @skip-level="onSkipLevel"
                        @unlock-all="onUnlockAll"
                        @preview-ending="onPreviewEnding"
                    />

                    <section class="stage-frame" aria-label="游戏战场区域">
                        <span class="corner-reticle cr-tl" aria-hidden="true"></span>
                        <span class="corner-reticle cr-tr" aria-hidden="true"></span>
                        <span class="corner-reticle cr-bl" aria-hidden="true"></span>
                        <span class="corner-reticle cr-br" aria-hidden="true"></span>

                        <canvas
                            ref="canvasRef"
                            id="gameCanvas"
                            :width="width"
                            :height="height"
                            tabindex="0"
                            aria-label="火箭大战外星人游戏画面"
                        ></canvas>

                        <CombatHud :store="store" />
                        <BuffStrip :store="store" />
                        <SpellCutIn :cutin="store.hud.cutin" />
                        <EndingCredits
                            :store="store"
                            :ending-tracks="endingTracks"
                            @finish="onFinishEnding"
                            @change-ending-track="onChangeEndingTrack"
                        />

                        <MissionOverlay
                            :store="store"
                            :levels="levels"
                            :chapters="chapters"
                            :difficulties="difficulties"
                            :fighters="fighters"
                            @select-difficulty="onSelectDifficulty"
                            @select-fighter="onSelectFighter"
                            @select-theme="onSelectTheme"
                            @start-survival="onStartSurvival"
                            @open-campaign="onOpenCampaign"
                            @start-campaign="onStartCampaign"
                            @select-chapter="onSelectChapter"
                            @select-level="onSelectLevel"
                            @resume="onResume"
                            @restart="onRestart"
                            @show-menu="onShowMenu"
                        />

                        <TouchDeck :is-classic="isClassicTheme" @touch-control="onTouchControl" @trigger-bomb="onTriggerBomb" />

                        <div id="announcement" class="sr-only" aria-live="polite">{{ store.announcement }}</div>
                    </section>

                    <footer class="deck-footer">
                        <span>{{ isClassicTheme
                            ? 'WASD / 方向键全图飞行 · Shift 低速闪避 · X/B 超能核炮 · 拾取「冰」冻弹缓降、「停」冻结领主'
                            : 'WASD / 方向键全图飞行 · Shift 低速显判定点 · X/B 灵击符卡 · 拾取「冰」冻弹缓降、「停」冻结领主' }}</span>
                        <span>{{ isClassicTheme
                            ? 'Boss 出场停刷杂兵并主动召唤护卫 · 1~6 管递进多层次血条 · 支持四档难度'
                            : 'Boss 出场停刷杂兵并主动召唤眷属 · 1~6 管递进多层次血条 · 四档东方难度' }}</span>
                    </footer>
                </div>
            </main>
        `
    };

    createApp(App).mount("#app");
})();
