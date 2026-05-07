/* =====================================================
   韩语学习数据
   - 韩文字符拆解工具 (decomposeHangul, JAMO_INFO)
   - 四十音 (HANGEUL_DATA)
   - 拼读规则 (PRONUNCIATION_RULES)
   - 旅行用语 (TRAVEL_PHRASES)
   - 敬语文化 (CULTURE_CONTENT)
   ===================================================== */

/* ---------- 韩文音节拆解工具 ---------- */
// 韩文 Unicode：U+AC00 ~ U+D7A3，共 11172 个音节
// 公式：code - 0xAC00 = 初声*21*28 + 中声*28 + 终声
const HANGEUL_INITIALS = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const HANGEUL_MEDIALS  = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
const HANGEUL_FINALS   = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

// 字母详细信息：罗马音 / 中文谐音 / 用于发音的可朗读字
const JAMO_INFO = {
    // 元音（用 ㅇ + 元音构成可朗读音节）
    'ㅏ': { romaji: 'a',   cn: '类似"啊"',           speak: '아' },
    'ㅐ': { romaji: 'ae',  cn: '类似"诶"',           speak: '애' },
    'ㅑ': { romaji: 'ya',  cn: '类似"呀"',           speak: '야' },
    'ㅒ': { romaji: 'yae', cn: '类似"耶"',           speak: '얘' },
    'ㅓ': { romaji: 'eo',  cn: '介于"哦/呃"',        speak: '어' },
    'ㅔ': { romaji: 'e',   cn: '类似"欸"',           speak: '에' },
    'ㅕ': { romaji: 'yeo', cn: '类似"哟（短）"',     speak: '여' },
    'ㅖ': { romaji: 'ye',  cn: '类似"耶"',           speak: '예' },
    'ㅗ': { romaji: 'o',   cn: '类似"喔"',           speak: '오' },
    'ㅘ': { romaji: 'wa',  cn: '类似"哇"',           speak: '와' },
    'ㅙ': { romaji: 'wae', cn: '类似"威"',           speak: '왜' },
    'ㅚ': { romaji: 'oe',  cn: '类似"威"',           speak: '외' },
    'ㅛ': { romaji: 'yo',  cn: '类似"哟"',           speak: '요' },
    'ㅜ': { romaji: 'u',   cn: '类似"乌"',           speak: '우' },
    'ㅝ': { romaji: 'wo',  cn: '类似"我"',           speak: '워' },
    'ㅞ': { romaji: 'we',  cn: '类似"威"',           speak: '웨' },
    'ㅟ': { romaji: 'wi',  cn: '类似"威"',           speak: '위' },
    'ㅠ': { romaji: 'yu',  cn: '类似"由"',           speak: '유' },
    'ㅡ': { romaji: 'eu',  cn: '扁口"呃"',           speak: '으' },
    'ㅢ': { romaji: 'ui',  cn: '"乌+伊"快连',         speak: '의' },
    'ㅣ': { romaji: 'i',   cn: '类似"伊"',           speak: '이' },
    // 辅音（用 辅音 + ㅡ 来读字母名）
    'ㄱ': { romaji: 'g/k', cn: '词中g、词首近k',     speak: '그' },
    'ㄲ': { romaji: 'kk',  cn: '紧音"嘎"',           speak: '끄' },
    'ㄴ': { romaji: 'n',   cn: '类似"n"',            speak: '느' },
    'ㄷ': { romaji: 'd/t', cn: '词中d、词首近t',     speak: '드' },
    'ㄸ': { romaji: 'tt',  cn: '紧音"哒"',           speak: '뜨' },
    'ㄹ': { romaji: 'r/l', cn: '近"l/r"',           speak: '르' },
    'ㅁ': { romaji: 'm',   cn: '类似"m"',            speak: '므' },
    'ㅂ': { romaji: 'b/p', cn: '词中b、词首近p',     speak: '브' },
    'ㅃ': { romaji: 'pp',  cn: '紧音"巴"',           speak: '쁘' },
    'ㅅ': { romaji: 's',   cn: '类似"s"',            speak: '스' },
    'ㅆ': { romaji: 'ss',  cn: '紧音"s"',            speak: '쓰' },
    'ㅇ': { romaji: '∅/ng',cn: '初声不发音；收音念ng', speak: '으' },
    'ㅈ': { romaji: 'j',   cn: '类似"z/j"',          speak: '즈' },
    'ㅉ': { romaji: 'jj',  cn: '紧音"咋"',           speak: '쯔' },
    'ㅊ': { romaji: 'ch',  cn: '送气"ch"',           speak: '츠' },
    'ㅋ': { romaji: 'k',   cn: '送气"k"',            speak: '크' },
    'ㅌ': { romaji: 't',   cn: '送气"t"',            speak: '트' },
    'ㅍ': { romaji: 'p',   cn: '送气"p"',            speak: '프' },
    'ㅎ': { romaji: 'h',   cn: '类似"h"',            speak: '흐' },
    // 复合收音（拆开两部分念，但实际发音以代表音为准）
    'ㄳ': { romaji: 'k',   cn: 'ㄱ+ㅅ，发[k]',        speak: '읽' },
    'ㄵ': { romaji: 'n',   cn: 'ㄴ+ㅈ，发[n]',        speak: '느' },
    'ㄶ': { romaji: 'n',   cn: 'ㄴ+ㅎ，发[n]',        speak: '느' },
    'ㄺ': { romaji: 'k/l', cn: 'ㄹ+ㄱ，发[k]',        speak: '르' },
    'ㄻ': { romaji: 'm',   cn: 'ㄹ+ㅁ，发[m]',        speak: '므' },
    'ㄼ': { romaji: 'l/p', cn: 'ㄹ+ㅂ，发[l]',        speak: '르' },
    'ㄽ': { romaji: 'l',   cn: 'ㄹ+ㅅ，发[l]',        speak: '르' },
    'ㄾ': { romaji: 'l',   cn: 'ㄹ+ㅌ，发[l]',        speak: '르' },
    'ㄿ': { romaji: 'p',   cn: 'ㄹ+ㅍ，发[p]',        speak: '프' },
    'ㅀ': { romaji: 'l',   cn: 'ㄹ+ㅎ，发[l]',        speak: '르' },
    'ㅄ': { romaji: 'p',   cn: 'ㅂ+ㅅ，发[p]',        speak: '브' },
};

/**
 * 拆解一个韩文音节字（如 "안" → 初声 ㅇ / 中声 ㅏ / 终声 ㄴ）
 * @param {string} char 单个韩文字
 * @returns {{char,initial,medial,final}|null}
 */
function decomposeHangul(char) {
    if (!char) return null;
    const code = char.charCodeAt(0);
    if (code < 0xAC00 || code > 0xD7A3) return null;
    const idx = code - 0xAC00;
    const initialIdx = Math.floor(idx / (21 * 28));
    const medialIdx  = Math.floor((idx % (21 * 28)) / 28);
    const finalIdx   = idx % 28;
    return {
        char,
        initial: HANGEUL_INITIALS[initialIdx],
        medial:  HANGEUL_MEDIALS[medialIdx],
        final:   HANGEUL_FINALS[finalIdx]
    };
}

/** 获取一个音节字的简化罗马音表示 */
function getRomajiFor(decomp) {
    if (!decomp) return '';
    const i = (JAMO_INFO[decomp.initial] || {}).romaji || '';
    const m = (JAMO_INFO[decomp.medial]  || {}).romaji || '';
    const f = decomp.final ? ((JAMO_INFO[decomp.final] || {}).romaji || '') : '';
    // ㅇ 在初声不发音
    const init = decomp.initial === 'ㅇ' ? '' : i.split('/')[0];
    const final = f ? f.split('/')[0] : '';
    return (init + m + final).replace(/^y/, 'y');
}

/* ---------- 四十音 ---------- */
// 注：发音时使用辅音 ㅇ + 元音组成完整音节，如 ㅏ → 아（更易朗读）
const HANGEUL_DATA = {
    'basic-vowel': {
        title: '基本元音',
        items: [
            { char: 'ㅏ', speak: '아', romaji: 'a',  cn: '类似"啊"' },
            { char: 'ㅑ', speak: '야', romaji: 'ya', cn: '类似"呀"' },
            { char: 'ㅓ', speak: '어', romaji: 'eo', cn: '介于"哦/呃"' },
            { char: 'ㅕ', speak: '여', romaji: 'yeo',cn: '类似"哟（短）"' },
            { char: 'ㅗ', speak: '오', romaji: 'o',  cn: '类似"喔"' },
            { char: 'ㅛ', speak: '요', romaji: 'yo', cn: '类似"哟"' },
            { char: 'ㅜ', speak: '우', romaji: 'u',  cn: '类似"乌"' },
            { char: 'ㅠ', speak: '유', romaji: 'yu', cn: '类似"由"' },
            { char: 'ㅡ', speak: '으', romaji: 'eu', cn: '扁口"呃"' },
            { char: 'ㅣ', speak: '이', romaji: 'i',  cn: '类似"伊"' },
        ]
    },
    'compound-vowel': {
        title: '复合元音',
        items: [
            { char: 'ㅐ', speak: '애', romaji: 'ae', cn: '类似"诶"' },
            { char: 'ㅒ', speak: '얘', romaji: 'yae',cn: '类似"耶"' },
            { char: 'ㅔ', speak: '에', romaji: 'e',  cn: '类似"欸"（与ㅐ近似）' },
            { char: 'ㅖ', speak: '예', romaji: 'ye', cn: '类似"耶"' },
            { char: 'ㅘ', speak: '와', romaji: 'wa', cn: '类似"哇"' },
            { char: 'ㅙ', speak: '왜', romaji: 'wae',cn: '类似"威"' },
            { char: 'ㅚ', speak: '외', romaji: 'oe', cn: '类似"威"（同ㅙ）' },
            { char: 'ㅝ', speak: '워', romaji: 'wo', cn: '类似"我"' },
            { char: 'ㅞ', speak: '웨', romaji: 'we', cn: '类似"威"' },
            { char: 'ㅟ', speak: '위', romaji: 'wi', cn: '类似"威"' },
            { char: 'ㅢ', speak: '의', romaji: 'ui', cn: '"乌+伊"快速连读' },
        ]
    },
    'basic-consonant': {
        title: '基本辅音',
        items: [
            { char: 'ㄱ', speak: '가', romaji: 'g/k', cn: '类似"g"，词首接近"k"' },
            { char: 'ㄴ', speak: '나', romaji: 'n',   cn: '类似"n"' },
            { char: 'ㄷ', speak: '다', romaji: 'd/t', cn: '类似"d"，词首近"t"' },
            { char: 'ㄹ', speak: '라', romaji: 'r/l', cn: '近"l/r"，词中颤音' },
            { char: 'ㅁ', speak: '마', romaji: 'm',   cn: '类似"m"' },
            { char: 'ㅂ', speak: '바', romaji: 'b/p', cn: '类似"b"，词首近"p"' },
            { char: 'ㅅ', speak: '사', romaji: 's',   cn: '类似"s"，遇ㅣ变"sh"' },
            { char: 'ㅇ', speak: '아', romaji: '∅/ng',cn: '初辅音不发音；收音念ng' },
            { char: 'ㅈ', speak: '자', romaji: 'j',   cn: '类似"z/j"' },
            { char: 'ㅊ', speak: '차', romaji: 'ch',  cn: '送气"ch"' },
            { char: 'ㅋ', speak: '카', romaji: 'k',   cn: '送气"k"' },
            { char: 'ㅌ', speak: '타', romaji: 't',   cn: '送气"t"' },
            { char: 'ㅍ', speak: '파', romaji: 'p',   cn: '送气"p"' },
            { char: 'ㅎ', speak: '하', romaji: 'h',   cn: '类似"h"' },
        ]
    },
    'double-consonant': {
        title: '双辅音（紧音）',
        items: [
            { char: 'ㄲ', speak: '까', romaji: 'kk', cn: '硬"g"，类"嘎"加紧' },
            { char: 'ㄸ', speak: '따', romaji: 'tt', cn: '硬"d"，类"哒"加紧' },
            { char: 'ㅃ', speak: '빠', romaji: 'pp', cn: '硬"b"，类"巴"加紧' },
            { char: 'ㅆ', speak: '싸', romaji: 'ss', cn: '硬"s"，强吐气感' },
            { char: 'ㅉ', speak: '짜', romaji: 'jj', cn: '硬"z"，类"咋"加紧' },
        ]
    }
};

/* ---------- 拼读规则 ---------- */
const PRONUNCIATION_RULES = [
    {
        badge: '组合',
        title: '音节构成：辅音 + 元音（+ 收音）',
        desc: '韩文以"音节方块"为单位书写。每个方块由 1 个初声辅音 + 1 个中声元音组成，可选末尾再加 1~2 个收音辅音。元音"竖式"(如ㅏ)写在辅音右侧，"横式"(如ㅗ)写在辅音下方。',
        examples: [
            { kr: '가', romaji: 'ga',  cn: 'ㄱ + ㅏ（左右结构）' },
            { kr: '고', romaji: 'go',  cn: 'ㄱ + ㅗ（上下结构）' },
            { kr: '강', romaji: 'gang',cn: 'ㄱ + ㅏ + ㅇ（带收音）' },
            { kr: '닭', romaji: 'dak', cn: '收音是双辅音 ㄺ' },
        ]
    },
    {
        badge: '收音',
        title: '收音的 7 种代表音',
        desc: '韩语收音虽然写法多样，但实际只发 7 个代表音：ㄱ、ㄴ、ㄷ、ㄹ、ㅁ、ㅂ、ㅇ。例如 ㅋ、ㄲ 作收音都念 [k]；ㅅ、ㅈ、ㅊ、ㅌ、ㅎ 作收音都念 [t]。',
        examples: [
            { kr: '책', romaji: 'chaek', cn: '书（ㄱ收音 [k]）' },
            { kr: '산', romaji: 'san',   cn: '山（ㄴ收音 [n]）' },
            { kr: '옷', romaji: 'ot',    cn: '衣服（ㅅ收音念 [t]）' },
            { kr: '밥', romaji: 'bap',   cn: '饭（ㅂ收音 [p]）' },
        ]
    },
    {
        badge: '连音',
        title: '连音化（연음법칙）',
        desc: '当一个有收音的字后面跟着以 ㅇ 开头的字时，收音会"移"到下一个字的位置发音。这是最常见、最重要的音变。',
        examples: [
            { kr: '음악', romaji: '으막 [eu-mak]', cn: '音乐 → 念作"으막"' },
            { kr: '한국어', romaji: '한구거 [han-gu-geo]', cn: '韩国语 → "한구거"' },
            { kr: '맛있어요', romaji: '마시써요', cn: '好吃 → "마시써요"' },
            { kr: '직업', romaji: '지겁 [ji-geop]', cn: '职业 → "지겁"' },
        ]
    },
    {
        badge: '鼻音',
        title: '鼻音化（비음화）',
        desc: '收音 ㄱ/ㄷ/ㅂ 后接 ㄴ/ㅁ 时，会同化为相应的鼻音 ㅇ/ㄴ/ㅁ。听起来更柔和顺畅。',
        examples: [
            { kr: '국물', romaji: '궁물 [gung-mul]', cn: '汤 → "궁물"' },
            { kr: '한국말', romaji: '한궁말', cn: '韩国话 → "한궁말"' },
            { kr: '입니다', romaji: '임니다 [im-ni-da]', cn: '是… → "임니다"' },
            { kr: '받는다', romaji: '반는다', cn: '收到 → "반는다"' },
        ]
    },
    {
        badge: '紧音',
        title: '紧音化（경음화）',
        desc: '收音 ㄱ/ㄷ/ㅂ 后接 ㄱ/ㄷ/ㅂ/ㅅ/ㅈ 时，后者会变为对应的紧音 ㄲ/ㄸ/ㅃ/ㅆ/ㅉ。',
        examples: [
            { kr: '학교', romaji: '학꾜 [hak-kkyo]', cn: '学校 → "학꾜"' },
            { kr: '식당', romaji: '식땅', cn: '餐厅 → "식땅"' },
            { kr: '입국', romaji: '입꾹', cn: '入境 → "입꾹"' },
            { kr: '먹다', romaji: '먹따', cn: '吃 → "먹따"' },
        ]
    },
    {
        badge: '送气',
        title: '激音化（격음화 / 与ㅎ结合）',
        desc: '当收音 ㄱ/ㄷ/ㅂ/ㅈ 与 ㅎ 相遇时，会合并为送气音 ㅋ/ㅌ/ㅍ/ㅊ。',
        examples: [
            { kr: '좋다', romaji: '조타 [jo-ta]', cn: '好 → "조타"' },
            { kr: '많다', romaji: '만타', cn: '多 → "만타"' },
            { kr: '축하', romaji: '추카', cn: '祝贺 → "추카"' },
            { kr: '입학', romaji: '이팍', cn: '入学 → "이팍"' },
        ]
    },
    {
        badge: '腭化',
        title: 'ㄷ/ㅌ 的颚音化（구개음화）',
        desc: '收音 ㄷ/ㅌ 后接 이 时，会发生颚音化，分别变为 ㅈ/ㅊ 的音。',
        examples: [
            { kr: '같이', romaji: '가치 [ga-chi]', cn: '一起 → "가치"' },
            { kr: '굳이', romaji: '구지 [gu-ji]', cn: '硬要 → "구지"' },
            { kr: '해돋이', romaji: '해도지', cn: '日出 → "해도지"' },
            { kr: '미닫이', romaji: '미다지', cn: '推拉门 → "미다지"' },
        ]
    },
];

/* ---------- 旅行用语 ---------- */
const TRAVEL_CATEGORIES = [
    { key: 'greeting',  label: '问候寒暄' },
    { key: 'airport',   label: '机场交通' },
    { key: 'hotel',     label: '酒店住宿' },
    { key: 'restaurant',label: '餐厅美食' },
    { key: 'shopping',  label: '购物砍价' },
    { key: 'direction', label: '问路指路' },
    { key: 'emergency', label: '紧急求助' },
    { key: 'numbers',   label: '数字时间' },
];

const TRAVEL_PHRASES = {
    greeting: [
        { kr: '안녕하세요.',          romaji: 'Annyeonghaseyo.',         cn: '您好。（最常用，全天候适用）' },
        { kr: '안녕히 가세요.',       romaji: 'Annyeonghi gaseyo.',      cn: '再见。（对离开的人说）' },
        { kr: '안녕히 계세요.',       romaji: 'Annyeonghi gyeseyo.',     cn: '再见。（自己离开时说）' },
        { kr: '감사합니다.',          romaji: 'Gamsahamnida.',           cn: '谢谢。' },
        { kr: '죄송합니다.',          romaji: 'Joesonghamnida.',         cn: '对不起。' },
        { kr: '괜찮아요.',            romaji: 'Gwaenchanayo.',           cn: '没关系。' },
        { kr: '네.',                  romaji: 'Ne.',                     cn: '是。/好。' },
        { kr: '아니요.',              romaji: 'Aniyo.',                  cn: '不是。' },
        { kr: '처음 뵙겠습니다.',     romaji: 'Cheoeum boepgetseumnida.',cn: '初次见面。' },
        { kr: '잘 부탁드립니다.',     romaji: 'Jal butakdeurimnida.',    cn: '请多关照。' },
    ],
    airport: [
        { kr: '여권을 보여 주세요.',          romaji: 'Yeogwoneul boyeo juseyo.',    cn: '请出示护照。' },
        { kr: '관광 목적이에요.',             romaji: 'Gwangwang mokjeogieyo.',      cn: '我是来旅游的。' },
        { kr: '와이파이는 어디에 있어요?',    romaji: 'Waipaineun eodie isseoyo?',   cn: '请问 Wi-Fi 在哪里？' },
        { kr: '택시 정류장이 어디예요?',      romaji: 'Taeksi jeongnyujangi eodiyeyo?', cn: '出租车站在哪里？' },
        { kr: '명동까지 가 주세요.',          romaji: 'Myeongdongkkaji ga juseyo.',  cn: '请送我到明洞。' },
        { kr: '얼마나 걸려요?',               romaji: 'Eolmana geollyeoyo?',          cn: '需要多久？' },
        { kr: '지하철은 어떻게 타요?',        romaji: 'Jihacheoreun eotteoke tayo?', cn: '地铁怎么坐？' },
        { kr: '교통카드를 충전하고 싶어요.',  romaji: 'Gyotongkadeureul chungjeonhago sipeoyo.', cn: '我想给交通卡充值。' },
        { kr: '여기서 내릴게요.',             romaji: 'Yeogiseo naerilgeyo.',        cn: '我在这里下车。' },
    ],
    hotel: [
        { kr: '체크인 부탁드립니다.',           romaji: 'Chekeuin butakdeurimnida.',           cn: '请帮我办理入住。' },
        { kr: '예약했어요. 이름은 OOO 입니다.',  romaji: 'Yeyakhaesseoyo. Ireumeun OOO imnida.',cn: '我有预订，名字是 OOO。' },
        { kr: '와이파이 비밀번호가 뭐예요?',     romaji: 'Waipai bimilbeonhoga mwoyeyo?',       cn: 'Wi-Fi 密码是什么？' },
        { kr: '뜨거운 물이 안 나와요.',          romaji: 'Tteugeoun muri an nawayo.',           cn: '没有热水。' },
        { kr: '수건 한 장 더 주세요.',           romaji: 'Sugeon han jang deo juseyo.',         cn: '请再给一条毛巾。' },
        { kr: '체크아웃 시간이 몇 시예요?',      romaji: 'Chekeuaut sigani myeot siyeyo?',      cn: '退房时间是几点？' },
        { kr: '짐을 맡길 수 있어요?',            romaji: 'Jimeul matgil su isseoyo?',           cn: '可以寄存行李吗？' },
        { kr: '하루 더 묵고 싶어요.',            romaji: 'Haru deo mukgo sipeoyo.',             cn: '我想再住一晚。' },
    ],
    restaurant: [
        { kr: '메뉴 좀 주세요.',              romaji: 'Menyu jom juseyo.',           cn: '请给我菜单。' },
        { kr: '이거 주세요.',                 romaji: 'Igeo juseyo.',                cn: '请来这个。（指着菜单）' },
        { kr: '추천 메뉴가 뭐예요?',          romaji: 'Chucheon menyuga mwoyeyo?',   cn: '有什么推荐？' },
        { kr: '맵지 않게 해 주세요.',         romaji: 'Maepji anke hae juseyo.',     cn: '请做不辣的。' },
        { kr: '물 좀 주세요.',                romaji: 'Mul jom juseyo.',             cn: '请给我水。' },
        { kr: '계산해 주세요.',               romaji: 'Gyesanhae juseyo.',           cn: '请结账。' },
        { kr: '카드로 결제할게요.',           romaji: 'Kadeuro gyeoljehalgeyo.',     cn: '我用卡付。' },
        { kr: '포장해 주세요.',               romaji: 'Pojanghae juseyo.',           cn: '请帮我打包。' },
        { kr: '맛있어요!',                    romaji: 'Masisseoyo!',                 cn: '好吃！' },
        { kr: '잘 먹겠습니다.',               romaji: 'Jal meokgetseumnida.',        cn: '我开动了。（饭前）' },
        { kr: '잘 먹었습니다.',               romaji: 'Jal meogeotseumnida.',        cn: '我吃饱了/谢谢款待。（饭后）' },
    ],
    shopping: [
        { kr: '얼마예요?',                     romaji: 'Eolmayeyo?',                cn: '多少钱？' },
        { kr: '너무 비싸요.',                  romaji: 'Neomu bissayo.',            cn: '太贵了。' },
        { kr: '좀 깎아 주세요.',               romaji: 'Jom kkakka juseyo.',        cn: '请便宜一点。' },
        { kr: '입어 봐도 돼요?',               romaji: 'Ibeo bwado dwaeyo?',        cn: '可以试穿吗？' },
        { kr: '다른 색깔 있어요?',             romaji: 'Dareun saekkkal isseoyo?',  cn: '有其他颜色吗？' },
        { kr: '한 사이즈 큰 거 주세요.',       romaji: 'Han saijeu keun geo juseyo.', cn: '请给我大一码的。' },
        { kr: '이거로 할게요.',                romaji: 'Igeoro halgeyo.',           cn: '我要这个。' },
        { kr: '면세 가능해요?',                romaji: 'Myeonse ganeunghaeyo?',     cn: '可以免税吗？' },
        { kr: '영수증 주세요.',                romaji: 'Yeongsujeung juseyo.',      cn: '请给我收据。' },
    ],
    direction: [
        { kr: '실례합니다.',                   romaji: 'Sillyehamnida.',            cn: '打扰一下。' },
        { kr: '여기가 어디예요?',              romaji: 'Yeogiga eodiyeyo?',         cn: '这里是哪里？' },
        { kr: '화장실은 어디에 있어요?',       romaji: 'Hwajangsireun eodie isseoyo?', cn: '洗手间在哪里？' },
        { kr: '지도를 보여 주세요.',           romaji: 'Jidoreul boyeo juseyo.',    cn: '请给我看看地图。' },
        { kr: '걸어서 갈 수 있어요?',          romaji: 'Georeoseo gal su isseoyo?', cn: '可以走过去吗？' },
        { kr: '직진하세요.',                   romaji: 'Jikjinhaseyo.',             cn: '请直走。' },
        { kr: '오른쪽으로 가세요.',            romaji: 'Oreunjjogeuro gaseyo.',     cn: '请往右边走。' },
        { kr: '왼쪽으로 가세요.',              romaji: 'Oenjjogeuro gaseyo.',       cn: '请往左边走。' },
        { kr: '길을 잃었어요.',                romaji: 'Gireul ireosseoyo.',        cn: '我迷路了。' },
    ],
    emergency: [
        { kr: '도와주세요!',                    romaji: 'Dowajuseyo!',                cn: '请帮帮我！' },
        { kr: '경찰을 불러 주세요.',           romaji: 'Gyeongchareul bulleo juseyo.', cn: '请叫警察。' },
        { kr: '병원에 가야 해요.',             romaji: 'Byeongwone gaya haeyo.',     cn: '我需要去医院。' },
        { kr: '몸이 안 좋아요.',               romaji: 'Momi an joayo.',             cn: '我身体不舒服。' },
        { kr: '여권을 잃어버렸어요.',          romaji: 'Yeogwoneul ireobeoryeosseoyo.', cn: '我护照丢了。' },
        { kr: '한국어를 잘 못해요.',           romaji: 'Hangugeoreul jal motaeyo.',  cn: '我韩语说得不好。' },
        { kr: '중국어 할 줄 아세요?',          romaji: 'Junggugeo hal jul aseyo?',   cn: '您会说中文吗？' },
        { kr: '천천히 말씀해 주세요.',         romaji: 'Cheoncheonhi malsseumhae juseyo.', cn: '请说慢一点。' },
        { kr: '다시 한 번 말해 주세요.',       romaji: 'Dasi han beon malhae juseyo.', cn: '请再说一遍。' },
    ],
    numbers: [
        { kr: '하나, 둘, 셋, 넷, 다섯', romaji: 'hana, dul, set, net, daseot', cn: '1-5（固有数字，用于年龄/时辰/数物）' },
        { kr: '여섯, 일곱, 여덟, 아홉, 열', romaji: 'yeoseot, ilgop, yeodeol, ahop, yeol', cn: '6-10（固有数字）' },
        { kr: '일, 이, 삼, 사, 오',     romaji: 'il, i, sam, sa, o',          cn: '1-5（汉字音数字，用于价格/电话/分钟）' },
        { kr: '육, 칠, 팔, 구, 십',     romaji: 'yuk, chil, pal, gu, sip',    cn: '6-10（汉字音数字）' },
        { kr: '백, 천, 만',             romaji: 'baek, cheon, man',           cn: '百、千、万' },
        { kr: '지금 몇 시예요?',         romaji: 'Jigeum myeot siyeyo?',       cn: '现在几点了？' },
        { kr: '오늘이 며칠이에요?',      romaji: 'Oneuri myeochirieyo?',       cn: '今天几号？' },
        { kr: '월요일, 화요일, 수요일',  romaji: 'woryoil, hwayoil, suyoil',   cn: '周一、周二、周三' },
        { kr: '목요일, 금요일, 토요일, 일요일', romaji: 'mogyoil, geumyoil, toyoil, iryoil', cn: '周四、周五、周六、周日' },
    ],
};

/* ---------- 敬语与文化 ---------- */
const CULTURE_CONTENT = [
    {
        emoji: '🎎',
        title: '什么是"敬语"？',
        desc: '韩语和日语类似，根据"说话人 vs 听话人 vs 话题人物"的身份差异，存在多套语阶系统。简单理解就是：跟谁说话，决定了你句尾用什么样的词缀。乱用语阶在韩国是非常严重的失礼。',
        rows: [],
        tip: '💡 一句"你好"在韩国可以有 6 种以上的不同说法，本质都来源于"语阶"差异。'
    },
    {
        emoji: '📚',
        title: '三大常用语阶对照',
        desc: '日常对话中你会高频遇到这三种：합니다体（最正式）、해요体（敬语口语）、해体/반말（平语）。同一句"我吃饭"会有完全不同的句尾。',
        rows: [
            { level: '합니다体', tag: '正式书面/商务/服务业', kr: '저는 밥을 먹습니다.',  cn: '我吃饭。', cls: 'formal' },
            { level: '해요体',   tag: '日常敬语，最实用',     kr: '저는 밥을 먹어요.',    cn: '我吃饭。', cls: 'polite' },
            { level: '반말',     tag: '亲密朋友/晚辈',        kr: '나는 밥을 먹어.',      cn: '我吃饭。', cls: 'casual' },
            { level: '합니다体', tag: '问候',                 kr: '안녕하십니까?',         cn: '您好。',   cls: 'formal' },
            { level: '해요体',   tag: '问候',                 kr: '안녕하세요?',           cn: '你好。',   cls: 'polite' },
            { level: '반말',     tag: '问候',                 kr: '안녕!',                 cn: '嗨！',    cls: 'casual' },
        ],
        tip: '🌟 学习建议：先把"해요体"练熟，它在 90% 旅行/工作场景都得体；与初次见面或长辈交流，再升级到"합니다体"；반말 只在被对方明确允许后再使用。'
    },
    {
        emoji: '🙏',
        title: '尊敬动词 / 尊敬名词',
        desc: '韩语不仅靠句尾区分语阶，部分动词和名词本身就有"尊敬版本"。提到长辈、上司或客人时，要主动替换成尊敬词。',
        rows: [
            { level: '吃',  tag: '动词',  kr: '먹다 → 드시다 / 잡수시다', cn: '吃 → 用餐（尊敬）', cls: 'polite' },
            { level: '在',  tag: '动词',  kr: '있다 → 계시다',            cn: '在 → 在（尊敬）',   cls: 'polite' },
            { level: '睡', tag: '动词',  kr: '자다 → 주무시다',           cn: '睡 → 就寝',         cls: 'polite' },
            { level: '说', tag: '动词',  kr: '말하다 → 말씀하시다',        cn: '说 → 讲（尊敬）',   cls: 'polite' },
            { level: '家', tag: '名词',  kr: '집 → 댁',                   cn: '家 → 府上',         cls: 'polite' },
            { level: '名字',tag: '名词', kr: '이름 → 성함',                cn: '名字 → 尊姓大名',   cls: 'polite' },
            { level: '岁数',tag: '名词', kr: '나이 → 연세',                cn: '年龄 → 高寿',       cls: 'polite' },
            { level: '生日',tag: '名词', kr: '생일 → 생신',                cn: '生日 → 寿辰',       cls: 'polite' },
        ],
        tip: '💡 例：要问长辈"吃饭了吗"，不能说 "밥 먹었어요?"，应说 "식사 하셨어요?"（您用餐了吗？）。'
    },
    {
        emoji: '🎓',
        title: '称谓背后的"长幼有序"',
        desc: '韩国受儒家文化影响深远，社会对"前后辈/年龄/职位"的区分非常细致，韩国人甚至会在见面三句话内确认彼此的"年龄/出生年份"，目的就是确定该用敬语还是平语、该称呼为哥哥姐姐还是弟弟妹妹。',
        rows: [
            { level: '오빠', tag: '女生 → 比自己年长的男生', kr: '오빠',  cn: '哥哥（女生用）', cls: 'casual' },
            { level: '형',   tag: '男生 → 比自己年长的男生', kr: '형',    cn: '哥哥（男生用）', cls: 'casual' },
            { level: '언니', tag: '女生 → 比自己年长的女生', kr: '언니',  cn: '姐姐（女生用）', cls: 'casual' },
            { level: '누나', tag: '男生 → 比自己年长的女生', kr: '누나',  cn: '姐姐（男生用）', cls: 'casual' },
            { level: '선배', tag: '学校/公司前辈',           kr: '선배님', cn: '前辈/学长（敬称加 -님）', cls: 'polite' },
            { level: '후배', tag: '学校/公司后辈',           kr: '후배',  cn: '后辈/学弟妹', cls: 'casual' },
            { level: '아저씨',tag: '中年男性',                kr: '아저씨', cn: '大叔', cls: 'casual' },
            { level: '아주머니',tag: '中年女性',              kr: '아주머니', cn: '大婶/阿姨', cls: 'casual' },
        ],
        tip: '🌟 在不熟的场合，安全做法是用「OOO 씨」(OOO 先生/小姐) 称呼平辈；对长辈或职位高者，加敬称「-님」如 "선생님（老师）"、"사장님（社长）"。'
    },
    {
        emoji: '🍶',
        title: '生活礼仪小知识',
        desc: '语言之外，韩国还有很多与"长幼/敬意"相关的行为礼仪，是融入当地文化的重要一环。',
        rows: [
            { level: '倒酒', tag: '餐桌',  kr: '두 손으로 따라 드려요.', cn: '给长辈倒酒要双手持瓶；自己接酒也要双手。', cls: 'formal' },
            { level: '喝酒', tag: '餐桌',  kr: '고개를 옆으로 돌려요.',  cn: '在长辈面前喝酒要侧头，不直视长辈。',       cls: 'formal' },
            { level: '递物', tag: '日常',  kr: '두 손으로 드립니다.',     cn: '递东西/收东西用双手，是基本敬意。',       cls: 'polite' },
            { level: '鞠躬', tag: '问候',  kr: '인사할 때 고개를 숙여요.',cn: '见面/告别会轻轻鞠躬，比握手更普遍。',     cls: 'polite' },
            { level: '脱鞋', tag: '室内',  kr: '집에 들어갈 때 신발을 벗어요.', cn: '进家、传统餐厅、寺庙前要脱鞋。',  cls: 'polite' },
        ],
        tip: '✨ 礼仪不是束缚，而是表达善意的语言。哪怕韩语说得磕磕巴巴，"双手递物 + 微微鞠躬"就能瞬间获得韩国人的好感。'
    },
];
