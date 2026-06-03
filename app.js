const COLOR_COUNT = 5;

const sampleLyrics = `我把月光写进旧行囊
沿着人海寻找你的方向
风吹过空荡荡的广场
回声还替我说着倔强

后来城市亮到天发白
我还是等一场云散开
把没说完的话交给海
等潮声把答案带回来`;

const charPinyin = {
  我: "wo3", 把: "ba3", 月: "yue4", 光: "guang1", 写: "xie3", 进: "jin4", 旧: "jiu4",
  行: "xing2", 囊: "nang2", 沿: "yan2", 着: "zhe5", 人: "ren2", 海: "hai3", 寻: "xun2",
  找: "zhao3", 你: "ni3", 的: "de5", 方: "fang1", 向: "xiang4", 风: "feng1", 吹: "chui1",
  过: "guo4", 空: "kong1", 荡: "dang4", 广: "guang3", 场: "chang3", 回: "hui2", 声: "sheng1",
  还: "hai2", 替: "ti4", 说: "shuo1", 倔: "jue2", 强: "qiang2", 后: "hou4", 来: "lai2",
  城: "cheng2", 市: "shi4", 亮: "liang4", 到: "dao4", 天: "tian1", 发: "fa1", 白: "bai2",
  是: "shi4", 等: "deng3", 一: "yi1", 云: "yun2", 散: "san4", 开: "kai1", 没: "mei2",
  完: "wan2", 话: "hua4", 交: "jiao1", 给: "gei3", 潮: "chao2", 答: "da2", 案: "an4",
  带: "dai4", 去: "qu4", 在: "zai4", 远: "yuan3", 梦: "meng4", 里: "li3", 藏: "cang2",
  太: "tai4", 阳: "yang2", 夜: "ye4", 雨: "yu3", 路: "lu4", 心: "xin1", 门: "men2",
  窗: "chuang1", 山: "shan1", 河: "he2", 花: "hua1", 火: "huo3", 雪: "xue3", 星: "xing1",
  望: "wang4", 忘: "wang4", 忙: "mang2", 唐: "tang2", 烫: "tang4", 荒: "huang1", 黄: "huang2",
  旁: "pang2", 伤: "shang1", 长: "chang2", 浪: "lang4", 想: "xiang3", 响: "xiang3", 香: "xiang1",
  上: "shang4", 下: "xia4", 爱: "ai4", 拍: "pai1", 败: "bai4", 霾: "mai2", 猜: "cai1",
  新: "xin1", 近: "jin4", 尽: "jin4", 听: "ting1", 停: "ting2", 明: "ming2", 醒: "xing3",
  轻: "qing1", 青: "qing1", 冷: "leng3", 影: "ying3", 永: "yong3", 拥: "yong1", 中: "zhong1",
  终: "zhong1", 钟: "zhong1", 种: "zhong3", 重: "zhong4", 宇: "yu3", 旅: "lv3", 句: "ju4",
  只: "zhi3", 以: "yi3", 可: "ke3", 不: "bu4", 和: "he2", 有: "you3", 无: "wu2", 别: "bie2",
  离: "li2", 归: "gui1", 追: "zhui1", 飞: "fei1", 微: "wei1", 悲: "bei1", 北: "bei3",
  南: "nan2", 蓝: "lan2", 安: "an1", 然: "ran2", 前: "qian2", 边: "bian1", 年: "nian2",
  间: "jian1", 眼: "yan3", 片: "pian4", 见: "jian4", 念: "nian4", 变: "bian4", 甜: "tian2",
  眠: "mian2", 弯: "wan1", 暖: "nuan3", 站: "zhan4", 慢: "man4", 半: "ban4", 岸: "an4"
};

Object.assign(charPinyin, {
  起: "qi3", 公: "gong1", 式: "shi4", 走: "zou3", 楼: "lou2", 梯: "ti1",
  街: "jie1", 角: "jiao3", 笑: "xiao4", 抱: "bao4", 烧: "shao1", 跳: "tiao4",
  逃: "tao2", 告: "gao4", 留: "liu2", 由: "you2", 柔: "rou2", 口: "kou3",
  头: "tou2", 真: "zhen1", 昏: "hun1", 魂: "hun2", 温: "wen1", 纹: "wen2",
  晨: "chen2", 们: "men5", 密: "mi4", 呼: "hu1", 吸: "xi1", 忆: "yi4",
  季: "ji4", 底: "di3", 续: "xu4", 途: "tu2", 孤: "gu1", 独: "du2",
  逐: "zhu2", 出: "chu1", 奔: "ben1", 赴: "fu4", 诉: "su4", 退: "tui4"
});

const suggestions = {
  ang: ["月光", "方向", "远方", "回响", "滚烫", "倔强", "荒唐", "海浪"],
  ai: ["云开", "回来", "人海", "对白", "尘埃", "等待", "热爱", "节拍"],
  an: ["答案", "夜晚", "靠岸", "遗憾", "温暖", "山川", "明天", "从前"],
  ing: ["星星", "曾经", "安静", "梦醒", "风景", "透明", "靠近", "倾听"],
  ong: ["晚风", "心中", "相拥", "霓虹", "始终", "时钟", "汹涌", "普通"],
  iao: ["街角", "微笑", "拥抱", "燃烧", "心跳", "逃跑", "预告", "闪耀"],
  ou: ["以后", "路口", "回头", "宇宙", "温柔", "等候", "停留", "自由"],
  en: ["认真", "黄昏", "远门", "灵魂", "体温", "掌纹", "清晨", "我们"],
  ei: ["座位", "搭配", "疲惫", "后退", "卑微", "北纬", "玫瑰", "结尾"],
  ia: ["楼下", "盛夏", "回答", "牵挂", "融化", "晚霞", "枝桠", "童话"],
  ua: ["回答", "童话", "融化", "牵挂", "晚霞", "长大", "落下", "装傻"],
  ie: ["告别", "世界", "热烈", "熄灭", "深夜", "瓦解", "边界", "改写"],
  uo: ["如果", "沉默", "错过", "轮廓", "花火", "闪烁", "降落", "执着"],
  eng: ["路灯", "永恒", "可能", "失衡", "热忱", "清澄", "风声", "等"],
  a: ["盛夏", "回答", "长大", "晚霞", "牵挂", "落下", "童话", "装傻"],
  o: ["沉默", "错过", "如果", "轮廓", "花火", "闪烁", "降落", "执着"],
  i: ["楼梯", "距离", "秘密", "呼吸", "回忆", "四季", "彻底", "继续"],
  u: ["旅途", "孤独", "追逐", "日出", "奔赴", "庇护", "倾诉", "退路"]
};

const lineResults = document.querySelector("#lineResults");
const groupResults = document.querySelector("#groupResults");
const input = document.querySelector("#lyricsInput");
const lineCount = document.querySelector("#lineCount");
const libraryStatus = document.querySelector("#libraryStatus");
const rhymePattern = document.querySelector("#rhymePattern");
const sampleButton = document.querySelector("#sampleButton");
const loadDictionaryButton = document.querySelector("#loadDictionaryButton");
const dictionaryStatus = document.querySelector("#dictionaryStatus");
const pickedWords = document.querySelector("#pickedWords");
const clearPickedButton = document.querySelector("#clearPickedButton");
const modeButtons = document.querySelectorAll(".mode-button");
const lengthButtons = document.querySelectorAll(".length-button");

let rhymeMode = "pop";
let rhymeLength = 1;
let onlineDictionaryEntries = [];
let onlineDictionaryLoaded = false;
let onlineDictionaryLoading = false;
const selectedWords = new Set();
const groupPages = new Map();
const PAGE_SIZE = 12;

const CEDICT_MODULE_URLS = [
  "https://esm.sh/cedict-json@1.3.20251213",
  "https://cdn.jsdelivr.net/npm/cedict-json@1.3.20251213/+esm"
];
const CEDICT_JSON_URL = "https://cdn.jsdelivr.net/npm/cedict-json@1.3.20251213/cedict.json";
const LYRIC_CHARS = "爱梦夜风雨光星月海云山河花火雪心路城街灯窗门酒泪笑哭等走追飞回远近冷暖孤独自由温柔遗憾答案未来从前人间世界夏天春秋冬晚晨黄昏黎明远方方向回忆秘密呼吸拥抱告别热烈沉默错过如果闪烁降落执着玫瑰结尾座位搭配疲惫后退卑微北纬楼下盛夏回答牵挂融化晚霞童话";
const COMMON_LYRIC_WORDS = new Set([
  "月光", "方向", "远方", "回响", "滚烫", "倔强", "荒唐", "海浪", "云开", "回来",
  "人海", "对白", "尘埃", "等待", "热爱", "节拍", "答案", "夜晚", "靠岸", "遗憾",
  "温暖", "山川", "明天", "从前", "星星", "曾经", "安静", "梦醒", "风景", "透明",
  "靠近", "倾听", "晚风", "心中", "相拥", "霓虹", "始终", "时钟", "汹涌", "普通",
  "街角", "微笑", "拥抱", "燃烧", "心跳", "逃跑", "预告", "闪耀", "以后", "路口",
  "回头", "宇宙", "温柔", "等候", "停留", "自由", "认真", "黄昏", "远门", "灵魂",
  "体温", "掌纹", "清晨", "我们", "座位", "搭配", "疲惫", "后退", "卑微", "北纬",
  "玫瑰", "结尾", "楼下", "盛夏", "回答", "牵挂", "融化", "晚霞", "童话", "世界",
  "热烈", "深夜", "边界", "改写", "如果", "沉默", "错过", "轮廓", "花火", "闪烁",
  "降落", "执着", "路灯", "永恒", "可能", "风声", "楼梯", "距离", "秘密", "呼吸",
  "回忆", "四季", "彻底", "继续", "旅途", "孤独", "追逐", "日出", "奔赴", "倾诉", "退路"
]);
const DICTIONARY_NOISE_PATTERNS = [
  /^一[个-龥]/,
  /^[一二三四五六七八九十百千万几]?[年月日时分秒天上下左右前后里外]$/,
  /^[一二三四五六七八九十百千万]/,
  /[、·]/,
  /(classifier|measure word|variant of|old variant|surname|abbr\.|see |CL:|archaic|erhua)/i
];

function cleanLine(line) {
  return line.replace(/[，。！？、,.!?;；:："'“”‘’（）()《》【】\[\]\s]+$/g, "");
}

function getTailChar(line) {
  const cleaned = cleanLine(line);
  const match = cleaned.match(/[\u4e00-\u9fff](?!.*[\u4e00-\u9fff])/);
  return match ? match[0] : "";
}

function getTailText(line, count = rhymeLength) {
  return [...cleanLine(line)]
    .filter((char) => /[\u4e00-\u9fff]/.test(char))
    .slice(-count)
    .join("");
}

function parsePinyin(pinyin) {
  if (!pinyin) return { base: "", final: "", tone: "" };
  const tone = pinyin.match(/[1-5]$/)?.[0] || "";
  const base = pinyin.replace(/[1-5]$/, "");
  const initials = ["zh", "ch", "sh", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "r", "z", "c", "s", "y", "w"];
  const initial = initials.find((item) => base.startsWith(item)) || "";
  const final = base.slice(initial.length) || base;
  return { base, final, tone };
}

function normalizeFinal(final) {
  const replacements = {
    iang: "ang",
    uang: "ang",
    ong: "ong",
    iong: "ong",
    uai: "ai",
    eng: "eng",
    ing: "ing",
    ian: "an",
    uan: "an",
    van: "an",
    iao: "iao",
    uo: "uo",
    ie: "ie",
    ve: "ue"
  };
  return replacements[final] || final;
}

function familyFinal(final) {
  if (!final) return "";
  if (rhymeMode === "strict") return final;
  const normalized = normalizeFinal(final);
  const pop = {
    iang: "ang", uang: "ang", ang: "ang",
    ian: "an", uan: "an", an: "an",
    ai: "ai", uai: "ai",
    ing: "ing", in: "ing",
    eng: "eng", en: "eng",
    ong: "ong", iong: "ong",
    ei: "ei", ui: "ei"
  };
  if (rhymeMode === "pop") return pop[final] || normalized;
  const loose = {
    ang: "ang/an", an: "ang/an", eng: "eng/en", en: "eng/en",
    ing: "ing/in", in: "ing/in", ai: "ai/ei", ei: "ai/ei",
    uai: "ai/ei", ong: "ong/eng", ou: "ou/uo", uo: "ou/uo"
  };
  return loose[pop[final] || normalized] || pop[final] || normalized;
}

function analyzeLyrics(text) {
  return text
    .split(/\r?\n/)
    .map((raw, index) => ({ raw, cleaned: cleanLine(raw), index }))
    .filter((line) => line.cleaned.length > 0)
    .map((line) => {
      const tail = getTailChar(line.cleaned);
      const rhymeText = getTailText(line.cleaned);
      const syllables = getPinyinSyllables(line.cleaned);
      const pinyin = syllables.at(-1) || getPinyinForTail(tail, line.cleaned);
      const parsed = parsePinyin(pinyin);
      const key = rhymeKeyFromSyllables(syllables.length ? syllables : [pinyin]);
      return { ...line, tail, rhymeText, pinyin, syllables, ...parsed, key, unresolved: !pinyin };
    });
}

function getPinyinSyllables(lineText) {
  const api = globalThis.pinyinPro?.pinyin;
  if (!api) return [];

  try {
    const syllables = api(lineText, {
      toneType: "num",
      type: "array",
      removeNonZh: true,
      surname: "off"
    });
    return Array.isArray(syllables)
      ? syllables.map(normalizeLibraryPinyin).filter(Boolean)
      : [];
  } catch (error) {
    return [];
  }
}

function rhymeKeyFromSyllables(syllables) {
  const finals = syllables
    .map((syllable) => familyFinal(parsePinyin(syllable).final))
    .filter(Boolean);
  return rhymeKeyFromFinals(finals);
}

function rhymeKeyFromFinals(finals) {
  if (finals.length < rhymeLength) return "";
  return finals.slice(-rhymeLength).join("-");
}

function getPinyinForTail(tail, lineText) {
  if (!tail) return "";
  const fromLibrary = getLibraryPinyinForTail(tail, lineText);
  return fromLibrary || charPinyin[tail] || "";
}

function getLibraryPinyinForTail(tail, lineText) {
  const api = globalThis.pinyinPro?.pinyin;
  if (!api) return "";

  try {
    const linePinyin = api(lineText, {
      toneType: "num",
      type: "array",
      removeNonZh: true,
      surname: "off"
    });
    const last = Array.isArray(linePinyin) ? linePinyin.at(-1) : "";
    if (last && /[a-zvü]+[1-5]?$/i.test(last)) return normalizeLibraryPinyin(last);
  } catch (error) {
    // Fall back to single-character lookup below.
  }

  try {
    const single = api(tail, {
      toneType: "num",
      type: "array",
      removeNonZh: true,
      surname: "off"
    });
    return normalizeLibraryPinyin(Array.isArray(single) ? single[0] : single);
  } catch (error) {
    return "";
  }
}

function normalizeLibraryPinyin(value) {
  if (!value) return "";
  return String(value).toLowerCase().replaceAll("ü", "v").replace(/\s+/g, "");
}

async function loadOnlineDictionary() {
  if (onlineDictionaryLoaded || onlineDictionaryLoading) return;

  onlineDictionaryLoading = true;
  loadDictionaryButton.disabled = true;
  dictionaryStatus.textContent = "加载中...";

  try {
    const entries = await fetchCedictEntries();
    onlineDictionaryEntries = entries
      .map(normalizeDictionaryEntry)
      .filter(Boolean);
    if (!onlineDictionaryEntries.length) {
      throw new Error("词库数据为空");
    }
    onlineDictionaryLoaded = true;
    dictionaryStatus.textContent = `已加载 ${onlineDictionaryEntries.length.toLocaleString()} 词`;
  } catch (error) {
    dictionaryStatus.textContent = `加载失败：${error.message || "网络或跨域限制"}`;
    loadDictionaryButton.disabled = false;
  } finally {
    onlineDictionaryLoading = false;
    render();
  }
}

async function fetchCedictEntries() {
  const errors = [];

  try {
    const response = await fetch(CEDICT_JSON_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const entries = await response.json();
    if (Array.isArray(entries)) return entries;
    errors.push("cedict.json 没有返回数组");
  } catch (error) {
    errors.push(`cedict.json: ${error.message || "失败"}`);
  }

  for (const url of CEDICT_MODULE_URLS) {
    try {
      const module = await import(url);
      const entries = module.default || module.cedict || module.entries;
      if (Array.isArray(entries)) return entries;
      errors.push(`${new URL(url).host} 没有返回数组`);
    } catch (error) {
      errors.push(`${new URL(url).host}: ${error.message || "失败"}`);
    }
  }

  throw new Error(errors.join("；"));
}

function normalizeDictionaryEntry(entry) {
  const word = entry?.simplified;
  const pinyin = normalizeDictionaryPinyin(entry?.pinyin || "");
  if (!word || !pinyin) return null;
  if (!/^[\u4e00-\u9fff]{2,4}$/.test(word)) return null;
  if (isDictionaryNoise(word, entry)) return null;

  const syllables = pinyin.split(/\s+/).filter(Boolean);
  const lastSyllable = syllables.at(-1);
  const parsed = parsePinyin(lastSyllable);
  if (!parsed.final) return null;
  const finals = syllables.map((syllable) => parsePinyin(syllable).final).filter(Boolean);

  return {
    word,
    pinyin,
    final: parsed.final,
    finals,
    english: Array.isArray(entry.english) ? entry.english.join("; ") : "",
    score: scoreDictionaryWord(word, entry)
  };
}

function isDictionaryNoise(word, entry) {
  const english = Array.isArray(entry?.english) ? entry.english.join("; ") : "";
  return DICTIONARY_NOISE_PATTERNS.some((pattern) => pattern.test(word) || pattern.test(english));
}

function scoreDictionaryWord(word, entry) {
  const english = Array.isArray(entry?.english) ? entry.english.join("; ") : "";
  let score = 0;

  if (COMMON_LYRIC_WORDS.has(word)) score += 120;
  if (word.length === 2) score += 45;
  if (word.length === 3) score += 12;
  if (word.length === 4) score -= 18;
  if ([...word].some((char) => LYRIC_CHARS.includes(char))) score += 28;
  if ([...word].every((char) => LYRIC_CHARS.includes(char))) score += 36;
  if (/[爱梦夜风雨光星月海云心泪笑路灯花火雪远暖冷]/.test(word)) score += 22;
  if (/[的了着过们]/.test(word)) score -= 18;
  if (/^[一不在有是为和与及把被将]/.test(word)) score -= 30;
  if (/(idiom|proverb|Buddhist|Daoist|surname|variant|classifier|measure word)/i.test(english)) score -= 60;
  if (/[县镇村省市区路号]/.test(word)) score -= 28;

  return score;
}

function normalizeDictionaryPinyin(value) {
  if (!value) return "";
  return String(value).toLowerCase().replaceAll("ü", "v").replace(/\s+/g, " ").trim();
}

function getOnlineSuggestions(groupKey) {
  if (!onlineDictionaryLoaded) return [];
  return rankDictionarySuggestions(groupKey).map((entry) => entry.word);
}

function rankDictionarySuggestions(groupKey, usedTails = new Set()) {
  const seen = new Set();
  const targetParts = groupKey.split("-").filter(Boolean);
  const targetTail = targetParts.at(-1);
  return onlineDictionaryEntries
    .filter((entry) => {
      const entryParts = entry.finals.map(familyFinal);
      return entryParts.length >= rhymeLength && entryParts.at(-1) === targetTail;
    })
    .map((entry) => ({
      ...entry,
      displayScore:
        entry.score +
        multiRhymeScore(targetParts, entry.finals.map(familyFinal)) -
        (usedTails.has(getTailChar(entry.word)) ? 110 : 0)
    }))
    .sort((a, b) => b.displayScore - a.displayScore || a.word.length - b.word.length)
    .filter((entry) => {
      if (seen.has(entry.word)) return false;
      seen.add(entry.word);
      return true;
    })
}

function multiRhymeScore(targetParts, entryParts) {
  let score = 0;
  for (let offset = 1; offset <= rhymeLength; offset += 1) {
    if (targetParts.at(-offset) === entryParts.at(-offset)) {
      score += offset === 1 ? 80 : 48 - offset * 4;
    }
  }
  return score;
}

function patternFor(lines) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const seen = new Map();
  let next = 0;
  return lines.map((line) => {
    if (line.unresolved) return "待查";
    if (!seen.has(line.key)) {
      seen.set(line.key, alphabet[next] || "?");
      next += 1;
    }
    return seen.get(line.key);
  }).join(" ");
}

function zdicLink(char) {
  return `https://www.zdic.net/hans/${encodeURIComponent(char)}`;
}

function render() {
  const lines = analyzeLyrics(input.value);
  groupPages.clear();
  libraryStatus.textContent = globalThis.pinyinPro?.pinyin ? "pinyin-pro" : "本地兜底";
  lineCount.textContent = `${lines.length} 行`;
  rhymePattern.textContent = lines.length ? patternFor(lines) : "-";

  if (!lines.length) {
    lineResults.className = "line-results empty-state";
    lineResults.textContent = "输入歌词后，这里会显示每一句的尾字、拼音和韵组。";
    groupResults.innerHTML = "";
    return;
  }

  lineResults.className = "line-results";
  const groupIndex = buildGroupIndex(lines);

  lineResults.innerHTML = lines.map((line) => {
    const displayKey = line.unresolved ? "待查字音" : line.key;
    const toneClass = `tone-${groupIndex.get(displayKey) % COLOR_COUNT}`;
    const displayPinyin = line.pinyin || "未识别";
    const displayFinal = line.final || "-";
    const displayedTail = line.rhymeText || line.tail || "?";
    const dictionary = displayedTail
      ? `<a href="${zdicLink(displayedTail)}" target="_blank" rel="noreferrer">查「${displayedTail}」</a>`
      : "";
    return `
      <article class="lyric-line ${toneClass}">
        <div class="line-index">${line.index + 1}</div>
        <div class="line-body">
          <div class="lyric-text">
            <span>${escapeHtml(line.cleaned.slice(0, -displayedTail.length))}</span>
            <span class="tail-char ${displayedTail.length > 1 ? "tail-token" : ""}">${escapeHtml(displayedTail)}</span>
          </div>
          <div class="line-meta">
            <span>拼音 ${displayPinyin}</span>
            <span>韵母 ${displayFinal}</span>
            <span>韵组 ${displayKey}</span>
            ${dictionary}
          </div>
        </div>
      </article>
    `;
  }).join("");

  renderGroups(lines, groupIndex);
}

function renderGroups(lines, groupIndex) {
  const groups = [...groupIndex.keys()].map((key) => ({
    key,
    lines: lines.filter((line) => (line.unresolved ? "待查字音" : line.key) === key)
  }));

  groupResults.innerHTML = groups.map((group) => {
    const toneClass = `tone-${groupIndex.get(group.key) % COLOR_COUNT}`;
    const usedTails = new Set(group.lines.map((line) => line.tail).filter(Boolean));
    const onlineWords = onlineDictionaryLoaded
      ? rankDictionarySuggestions(group.key, usedTails).map((entry) => entry.word)
      : [];
    const allWords = group.key === "待查字音"
      ? ["先点词典查音", "也可以补进字音库"]
      : onlineWords.length
        ? onlineWords
        : rhymeLength > 1
          ? ["先联网加载词库", "多押会更精准"]
          : suggestions[group.key] || suggestions[group.key.split("/")[0]] || ["暂无推荐词", "识别正常", "词库待补"];
    const page = groupPages.get(group.key) || 0;
    const pageCount = Math.max(1, Math.ceil(allWords.length / PAGE_SIZE));
    const safePage = Math.min(page, pageCount - 1);
    const words = allWords.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
    const pager = allWords.length > PAGE_SIZE
      ? `<div class="suggestion-pager">
          <button class="pager-button" data-page-action="prev" data-group-key="${escapeHtml(group.key)}" ${safePage === 0 ? "disabled" : ""}>上一页</button>
          <span>${safePage + 1} / ${pageCount}</span>
          <button class="pager-button" data-page-action="next" data-group-key="${escapeHtml(group.key)}" ${safePage >= pageCount - 1 ? "disabled" : ""}>下一页</button>
        </div>`
      : "";
    return `
      <article class="rhyme-group ${toneClass}">
        <div class="group-head">
          <span class="group-key">${group.key}</span>
          <span class="meta-pill">${group.lines.length} 句</span>
        </div>
        <div class="group-lines">
          ${group.lines.map((line) => `<span>第 ${line.index + 1} 行 · ${escapeHtml(line.rhymeText || line.tail || "?")}</span>`).join("")}
        </div>
        <div class="suggestions">
          ${words.map((word) => `<button class="suggestion-chip ${selectedWords.has(word) ? "selected" : ""}" data-word="${escapeHtml(word)}" type="button">${word}</button>`).join("")}
        </div>
        ${pager}
      </article>
    `;
  }).join("");
}

function renderPickedWords() {
  if (!selectedWords.size) {
    pickedWords.className = "picked-words empty-picked";
    pickedWords.textContent = "点击推荐词，把感兴趣的词先放到这里。";
    return;
  }

  pickedWords.className = "picked-words";
  pickedWords.innerHTML = [...selectedWords]
    .map((word) => `<button class="picked-chip" data-word="${escapeHtml(word)}" type="button">${word}</button>`)
    .join("");
}

function buildGroupIndex(lines) {
  const groupIndex = new Map();
  lines.forEach((line) => {
    const key = line.unresolved ? "待查字音" : line.key;
    if (!groupIndex.has(key)) groupIndex.set(key, groupIndex.size);
  });
  return groupIndex;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

input.addEventListener("input", render);
sampleButton.addEventListener("click", () => {
  input.value = sampleLyrics;
  render();
});

loadDictionaryButton.addEventListener("click", loadOnlineDictionary);
groupResults.addEventListener("click", (event) => {
  const chip = event.target.closest(".suggestion-chip");
  if (chip) {
    const word = chip.dataset.word;
    if (selectedWords.has(word)) {
      selectedWords.delete(word);
    } else {
      selectedWords.add(word);
    }
    renderPickedWords();
    const lines = analyzeLyrics(input.value);
    renderGroups(lines, buildGroupIndex(lines));
    return;
  }

  const button = event.target.closest(".pager-button");
  if (!button) return;

  const key = button.dataset.groupKey;
  const current = groupPages.get(key) || 0;
  const next = button.dataset.pageAction === "next" ? current + 1 : Math.max(0, current - 1);
  const lines = analyzeLyrics(input.value);
  groupPages.set(key, next);
  renderGroups(lines, buildGroupIndex(lines));
});

pickedWords.addEventListener("click", (event) => {
  const chip = event.target.closest(".picked-chip");
  if (!chip) return;

  selectedWords.delete(chip.dataset.word);
  renderPickedWords();
  const lines = analyzeLyrics(input.value);
  renderGroups(lines, buildGroupIndex(lines));
});

clearPickedButton.addEventListener("click", () => {
  selectedWords.clear();
  renderPickedWords();
  const lines = analyzeLyrics(input.value);
  renderGroups(lines, buildGroupIndex(lines));
});

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modeButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    rhymeMode = button.dataset.mode;
    render();
  });
});

lengthButtons.forEach((button) => {
  button.addEventListener("click", () => {
    lengthButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    rhymeLength = Number(button.dataset.length);
    render();
  });
});

input.value = sampleLyrics;
renderPickedWords();
render();
