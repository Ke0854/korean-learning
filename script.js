/* =====================================================
   韩语学堂 · 交互逻辑
   - 韩语真人级 TTS（有道词典 mp3 + Web Speech 降级）
   - 拼读示范（音节拆解 + 分步发音）
   - Tab / Sub-Tab 切换、数据渲染、移动端导航
   ===================================================== */

(function () {
    'use strict';

    /* ---------------- 韩语 TTS ---------------- */
    /**
     * 优先使用有道词典韩语真人级 TTS（mp3，音质接近真人）
     * 失败时降级到浏览器 Web Speech API（合成音）
     */
    const Speech = (function () {
        const YOUDAO_TTS = 'https://dict.youdao.com/dictvoice?le=ko&audio=';
        const audioCache = new Map(); // text -> HTMLAudioElement
        let currentAudio = null;
        let currentUtter = null;
        const synth = window.speechSynthesis || null;
        let voices = [];
        let koreanVoice = null;

        function loadVoices() {
            if (!synth) return;
            voices = synth.getVoices();
            koreanVoice =
                voices.find(v => /^ko[-_]KR/i.test(v.lang)) ||
                voices.find(v => /^ko/i.test(v.lang)) ||
                voices.find(v => /korean/i.test(v.name)) ||
                null;
        }

        if (synth) {
            loadVoices();
            if (typeof synth.onvoiceschanged !== 'undefined') {
                synth.onvoiceschanged = loadVoices;
            }
        }

        function stop() {
            if (currentAudio) {
                try {
                    currentAudio.pause();
                    currentAudio.currentTime = 0;
                } catch (e) {}
                currentAudio = null;
            }
            if (synth) {
                try { synth.cancel(); } catch (e) {}
            }
            currentUtter = null;
        }

        function getAudio(text) {
            if (audioCache.has(text)) {
                return audioCache.get(text);
            }
            const audio = new Audio(YOUDAO_TTS + encodeURIComponent(text));
            audio.preload = 'auto';
            audioCache.set(text, audio);
            return audio;
        }

        /**
         * 播放真人级 TTS
         * @param {string} text 韩语文本
         * @param {object} options { rate, onend, onerror }
         * @returns Promise<void>
         */
        function speakReal(text, options) {
            options = options || {};
            return new Promise((resolve) => {
                if (!text) return resolve();
                stop();

                const audio = getAudio(text);
                currentAudio = audio;
                audio.playbackRate = options.rate || 1.0;
                audio.currentTime = 0;

                const cleanup = () => {
                    audio.removeEventListener('ended', onEnded);
                    audio.removeEventListener('error', onError);
                    if (currentAudio === audio) currentAudio = null;
                };
                const onEnded = () => {
                    cleanup();
                    if (typeof options.onend === 'function') options.onend();
                    resolve();
                };
                const onError = () => {
                    cleanup();
                    // 降级到 Web Speech
                    speakSynth(text, options).then(resolve);
                };
                audio.addEventListener('ended', onEnded);
                audio.addEventListener('error', onError);

                const playPromise = audio.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(() => onError());
                }
            });
        }

        function speakSynth(text, options) {
            options = options || {};
            return new Promise((resolve) => {
                if (!synth || !text) {
                    showToast('当前浏览器不支持发音功能');
                    return resolve();
                }
                try { synth.cancel(); } catch (e) {}
                const utter = new SpeechSynthesisUtterance(text);
                utter.lang = 'ko-KR';
                utter.rate = options.rate || 0.9;
                utter.pitch = 1;
                utter.volume = 1;
                if (koreanVoice) utter.voice = koreanVoice;
                utter.onend = () => {
                    if (typeof options.onend === 'function') options.onend();
                    resolve();
                };
                utter.onerror = () => {
                    showToast('发音失败');
                    resolve();
                };
                currentUtter = utter;
                synth.speak(utter);
            });
        }

        /** 智能播放：先真人音，失败降级 */
        function speak(text, options) {
            return speakReal(text, options);
        }

        /**
         * 顺序播放一组文本（用于拼读示范）
         * @param {Array<{text:string, beforePlay?:Function, afterPlay?:Function, gap?:number, rate?:number}>} steps
         */
        async function speakSequence(steps) {
            stop();
            for (let i = 0; i < steps.length; i++) {
                const s = steps[i];
                if (typeof s.beforePlay === 'function') s.beforePlay();
                await speak(s.text, { rate: s.rate || 1.0 });
                if (typeof s.afterPlay === 'function') s.afterPlay();
                if (s.gap) await new Promise(r => setTimeout(r, s.gap));
            }
        }

        /** 预加载常用音频 */
        function prefetch(textList) {
            (textList || []).forEach(t => getAudio(t));
        }

        return { speak, speakReal, speakSynth, speakSequence, stop, prefetch };
    })();

    /* ---------------- Toast 提示 ---------------- */
    let toastTimer = null;
    function showToast(text) {
        const el = document.getElementById('audioToast');
        if (!el) return;
        el.textContent = text;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 1500);
    }

    /* ---------------- 通用：点击发音 + 高亮 ---------------- */
    function bindSpeakOnClick(element, text, options) {
        options = options || {};
        element.addEventListener('click', function (e) {
            e.preventDefault();
            element.classList.add('playing');
            if (!options.silent) showToast('🔊 ' + text);
            Speech.speak(text, {
                rate: options.rate || 1.0,
                onend: () => element.classList.remove('playing')
            });
            setTimeout(() => element.classList.remove('playing'), 4000);
        });
    }

    /* ---------------- 渲染：四十音 ---------------- */
    function renderHangeul(subKey) {
        const grid = document.getElementById('hangeulGrid');
        const data = HANGEUL_DATA[subKey];
        if (!grid || !data) return;
        grid.innerHTML = '';
        data.items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'hangeul-card';
            card.innerHTML = `
                <span class="hangeul-speaker">🔊</span>
                <div class="hangeul-char">${item.char}</div>
                <div class="hangeul-romaji">${item.romaji}</div>
                <div class="hangeul-cn">${item.cn}</div>
            `;
            bindSpeakOnClick(card, item.speak || item.char);
            grid.appendChild(card);
        });
    }

    /* ---------------- 渲染：拼读规则 ---------------- */
    function renderRules() {
        const container = document.getElementById('rulesContainer');
        if (!container) return;
        container.innerHTML = '';
        PRONUNCIATION_RULES.forEach(rule => {
            const card = document.createElement('div');
            card.className = 'rule-card';
            card.innerHTML = `
                <h3><span class="rule-badge">${rule.badge}</span>${rule.title}</h3>
                <p class="rule-desc">${rule.desc}</p>
                <div class="rule-examples"></div>
            `;
            const exContainer = card.querySelector('.rule-examples');
            rule.examples.forEach(ex => {
                const exEl = document.createElement('div');
                exEl.className = 'rule-example';
                exEl.innerHTML = `
                    <div class="example-kr">${ex.kr} 🔊</div>
                    <div class="example-romaji">${ex.romaji}</div>
                    <div class="example-cn">${ex.cn}</div>
                `;
                bindSpeakOnClick(exEl, ex.kr);
                exContainer.appendChild(exEl);
            });
            container.appendChild(card);
        });
    }

    /* ---------------- 渲染：互动拼读示范 ---------------- */
    function renderSpellingDemo() {
        const root = document.getElementById('spellingDemo');
        if (!root) return;

        // 推荐示范字
        const demoChars = ['아', '안', '강', '학', '국', '밥', '물', '집', '한', '글', '책', '꽃'];
        const examplesHtml = demoChars.map(c => `<button class="demo-char-btn" data-char="${c}">${c}</button>`).join('');

        root.innerHTML = `
            <div class="spelling-input-row">
                <label class="spelling-label">输入或选择一个韩文字：</label>
                <div class="spelling-input-group">
                    <input type="text" id="spellingInput" maxlength="1" placeholder="如：안" autocomplete="off" spellcheck="false">
                    <button class="btn-primary spelling-go" id="spellingGo">解析拼读</button>
                </div>
            </div>
            <div class="demo-chars">
                <span class="demo-chars-label">快捷示范：</span>
                ${examplesHtml}
            </div>
            <div class="spelling-result" id="spellingResult"></div>
        `;

        const input = root.querySelector('#spellingInput');
        const goBtn = root.querySelector('#spellingGo');
        const result = root.querySelector('#spellingResult');

        function explain(char) {
            const decomp = decomposeHangul(char);
            if (!decomp) {
                result.innerHTML = `<div class="spelling-empty">⚠️ "${char}" 不是有效的韩文字（韩文字范围 가~힣）</div>`;
                return;
            }
            renderSpellingResult(result, decomp);
        }

        goBtn.addEventListener('click', () => {
            const v = (input.value || '').trim();
            if (!v) {
                showToast('请先输入一个韩文字');
                return;
            }
            explain(v.charAt(0));
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') goBtn.click();
        });
        input.addEventListener('input', () => {
            const v = (input.value || '').trim();
            if (v && /[\uAC00-\uD7A3]/.test(v)) {
                explain(v.charAt(0));
            }
        });

        root.querySelectorAll('.demo-char-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                input.value = btn.dataset.char;
                explain(btn.dataset.char);
            });
        });

        // 默认演示一个
        explain('안');
    }

    function renderSpellingResult(container, decomp) {
        const { char, initial, medial, final } = decomp;
        const initInfo = JAMO_INFO[initial] || { romaji: '?', cn: '?', speak: initial };
        const medInfo = JAMO_INFO[medial] || { romaji: '?', cn: '?', speak: medial };
        const finalInfo = final ? (JAMO_INFO[final] || { romaji: '?', cn: '?', speak: final }) : null;

        // 初声+中声组合（不带收音）
        const noFinalCode = 0xAC00 + (HANGEUL_INITIALS.indexOf(initial) * 21 + HANGEUL_MEDIALS.indexOf(medial)) * 28;
        const noFinalChar = String.fromCharCode(noFinalCode);

        // 步骤定义
        const steps = [];
        steps.push({
            label: '第 1 步',
            tag: '初声 (초성)',
            char: initial,
            ipa: initInfo.romaji,
            cn: initInfo.cn,
            note: initial === 'ㅇ' ? '⚠️ ㅇ 在初声位置不发音，相当于占位符' : '',
            speakText: initInfo.speak
        });
        steps.push({
            label: '第 2 步',
            tag: '中声 (중성)',
            char: medial,
            ipa: medInfo.romaji,
            cn: medInfo.cn,
            note: '元音才是音节的"主角"',
            speakText: medInfo.speak
        });
        steps.push({
            label: '第 3 步',
            tag: finalInfo ? '初+中' : '完整音节',
            char: noFinalChar,
            ipa: initInfo.romaji.replace('/', '') + medInfo.romaji.replace(/^y?/, ''),
            cn: '把上面两个音连起来',
            note: '',
            speakText: noFinalChar
        });
        if (finalInfo) {
            steps.push({
                label: '第 4 步',
                tag: '加收音 (종성)',
                char: final,
                ipa: finalInfo.romaji,
                cn: finalInfo.cn,
                note: '收音不单独发音，要"贴"在前面音节末尾',
                speakText: finalInfo.speak
            });
            steps.push({
                label: '第 5 步',
                tag: '完整音节',
                char: char,
                ipa: getRomajiFor(decomp),
                cn: '一气呵成读出来',
                note: '',
                isFinal: true,
                speakText: char
            });
        }

        container.innerHTML = `
            <div class="spelling-target">
                <div class="spelling-target-char" data-speak-target>${char}</div>
                <div class="spelling-target-info">
                    <div class="spelling-target-romaji">${getRomajiFor(decomp)}</div>
                    <div class="spelling-target-jamo">${initial} + ${medial}${final ? ' + ' + final : ''}</div>
                </div>
                <div class="spelling-actions">
                    <button class="btn-primary spelling-play-all" id="spellingPlayAll">▶ 一键拼读教学</button>
                    <button class="btn-ghost spelling-play-slow" id="spellingPlaySlow">🐢 慢速完整朗读</button>
                </div>
            </div>
            <div class="spelling-steps">
                ${steps.map((s, i) => `
                    <div class="spelling-step${s.isFinal ? ' is-final' : ''}" data-step="${i}">
                        <div class="step-head">
                            <span class="step-label">${s.label}</span>
                            <span class="step-tag">${s.tag}</span>
                        </div>
                        <div class="step-body">
                            <div class="step-char">${s.char || '∅'}</div>
                            <div class="step-meta">
                                <div class="step-romaji">${s.ipa}</div>
                                <div class="step-cn">${s.cn}</div>
                                ${s.note ? `<div class="step-note">${s.note}</div>` : ''}
                            </div>
                            <button class="step-play" aria-label="播放">🔊</button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="spelling-tip">
                💡 点击每一步的 🔊 听单独发音；或点击"一键拼读教学"听完整的分步示范朗读。
            </div>
        `;

        // 目标字直接点击发音
        const targetChar = container.querySelector('[data-speak-target]');
        targetChar.addEventListener('click', () => Speech.speak(char));

        // 各步骤单独发音
        const stepEls = container.querySelectorAll('.spelling-step');
        stepEls.forEach((el, i) => {
            const playBtn = el.querySelector('.step-play');
            playBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (!steps[i].speakText) return;
                el.classList.add('playing');
                Speech.speak(steps[i].speakText, {
                    onend: () => el.classList.remove('playing')
                });
                setTimeout(() => el.classList.remove('playing'), 4000);
            });
            el.addEventListener('click', () => playBtn.click());
        });

        // 一键拼读教学
        container.querySelector('#spellingPlayAll').addEventListener('click', async () => {
            // 清除其他高亮
            stepEls.forEach(el => el.classList.remove('playing'));
            const sequence = steps
                .filter(s => s.speakText)
                .map((s, idx) => ({
                    text: s.speakText,
                    rate: s.isFinal ? 1.0 : 0.9,
                    gap: 350,
                    beforePlay: () => {
                        stepEls.forEach(el => el.classList.remove('playing'));
                        const target = container.querySelector(`.spelling-step[data-step="${steps.indexOf(s)}"]`);
                        if (target) {
                            target.classList.add('playing');
                            target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }
                    }
                }));
            await Speech.speakSequence(sequence);
            stepEls.forEach(el => el.classList.remove('playing'));
        });

        // 慢速完整朗读
        container.querySelector('#spellingPlaySlow').addEventListener('click', async () => {
            await Speech.speak(char, { rate: 0.7 });
        });
    }

    /* ---------------- 渲染：旅行用语 ---------------- */
    function renderTravelTabs() {
        const tabs = document.getElementById('travelTabs');
        if (!tabs) return;
        tabs.innerHTML = '';
        TRAVEL_CATEGORIES.forEach((cat, idx) => {
            const btn = document.createElement('button');
            btn.className = 'sub-tab' + (idx === 0 ? ' active' : '');
            btn.dataset.sub = cat.key;
            btn.textContent = cat.label;
            btn.addEventListener('click', () => {
                tabs.querySelectorAll('.sub-tab').forEach(t => t.classList.remove('active'));
                btn.classList.add('active');
                renderTravelPhrases(cat.key);
            });
            tabs.appendChild(btn);
        });
    }

    function renderTravelPhrases(key) {
        const list = document.getElementById('phraseList');
        const phrases = TRAVEL_PHRASES[key] || [];
        if (!list) return;
        list.innerHTML = '';
        phrases.forEach(p => {
            const card = document.createElement('div');
            card.className = 'phrase-card';
            card.innerHTML = `
                <div class="phrase-main">
                    <div class="phrase-kr">${p.kr}</div>
                    <div class="phrase-romaji">${p.romaji}</div>
                    <div class="phrase-cn">${p.cn}</div>
                </div>
                <div class="phrase-actions">
                    <button class="phrase-play-btn" data-rate="1" aria-label="播放">▶</button>
                    <button class="phrase-play-btn slow" data-rate="0.7" aria-label="慢速播放">🐢</button>
                </div>
            `;
            const play = (rate) => {
                card.classList.add('playing');
                Speech.speak(p.kr, {
                    rate: rate,
                    onend: () => card.classList.remove('playing')
                });
                setTimeout(() => card.classList.remove('playing'), 6000);
            };
            card.addEventListener('click', () => play(1));
            card.querySelectorAll('.phrase-play-btn').forEach(b => {
                b.addEventListener('click', (e) => {
                    e.stopPropagation();
                    play(parseFloat(b.dataset.rate));
                });
            });
            list.appendChild(card);
        });
    }

    /* ---------------- 渲染：文化模块 ---------------- */
    function renderCulture() {
        const container = document.getElementById('cultureContainer');
        if (!container) return;
        container.innerHTML = '';
        CULTURE_CONTENT.forEach(section => {
            const sec = document.createElement('div');
            sec.className = 'culture-section';
            sec.innerHTML = `
                <h3><span class="emoji">${section.emoji}</span>${section.title}</h3>
                <p>${section.desc}</p>
                <div class="culture-table"></div>
                ${section.tip ? `<div class="culture-tip">${section.tip}</div>` : ''}
            `;
            const table = sec.querySelector('.culture-table');
            section.rows.forEach(row => {
                const r = document.createElement('div');
                r.className = 'culture-row';
                r.innerHTML = `
                    <div class="culture-level ${row.cls || ''}">${row.level}</div>
                    <div>
                        <div class="culture-kr">${row.kr}</div>
                        <div class="culture-cn">${row.cn}</div>
                    </div>
                    <div class="culture-tag">${row.tag || ''}</div>
                `;
                bindSpeakOnClick(r, row.kr);
                table.appendChild(r);
            });
            container.appendChild(sec);
        });
    }

    /* ---------------- 主导航切换 ---------------- */
    function initNavigation() {
        const links = document.querySelectorAll('.nav-link');
        const panels = document.querySelectorAll('.panel');
        const heroJumpBtns = document.querySelectorAll('[data-jump]');
        const navToggle = document.getElementById('navToggle');
        const mainNav = document.getElementById('mainNav');

        function activate(target) {
            links.forEach(l => l.classList.toggle('active', l.dataset.target === target));
            panels.forEach(p => p.classList.toggle('active', p.id === target));
            mainNav.classList.remove('open');
            navToggle.classList.remove('open');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        links.forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                activate(link.dataset.target);
                history.replaceState(null, '', '#' + link.dataset.target);
            });
        });

        heroJumpBtns.forEach(btn => {
            btn.addEventListener('click', () => activate(btn.dataset.jump));
        });

        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
            navToggle.classList.toggle('open');
        });

        const hash = (location.hash || '#hangeul').slice(1);
        if (document.getElementById(hash)) {
            activate(hash);
        }
    }

    /* ---------------- 四十音子 Tab 切换 ---------------- */
    function initHangeulTabs() {
        const tabs = document.querySelectorAll('#hangeulTabs .sub-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                renderHangeul(tab.dataset.sub);
            });
        });
    }

    /* ---------------- Hero 区点击发音 ---------------- */
    function initHero() {
        document.querySelectorAll('[data-speak]').forEach(el => {
            bindSpeakOnClick(el, el.dataset.speak);
        });
    }

    /* ---------------- 启动 ---------------- */
    function init() {
        renderHangeul('basic-vowel');
        initHangeulTabs();
        renderSpellingDemo();
        renderRules();
        renderTravelTabs();
        renderTravelPhrases('greeting');
        renderCulture();
        initHero();
        initNavigation();

        // 预加载常用音频，提升点击响应速度
        Speech.prefetch(['안녕하세요', '감사합니다', '사랑해요', '안', '아', '학', '강']);

        // iOS Safari 等需首次触屏才能播放音频，这里用一个静默音解锁
        let unlocked = false;
        document.addEventListener('click', function unlock() {
            if (unlocked) return;
            unlocked = true;
            try {
                const a = new Audio();
                a.src = 'data:audio/mpeg;base64,SUQzAwAAAAAAClRBTEIAAAAGAAAAUWVtcHR5//uQxAAAAAAAAAAAAAAAAAAAAAAA';
                a.volume = 0;
                a.play().catch(() => {});
            } catch (e) {}
            document.removeEventListener('click', unlock);
        }, { once: false });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
