// =============================================================
// キャラクターはこの配列を編集してください。
// "キャラ名", の形で自由に追加・削除できます。
// =============================================================
const characters = [
  "旅人（風）",
  "旅人（岩）",
  "旅人（雷）",
  "旅人（草）",
  "旅人（水）",
  "旅人（炎）",
  "旅人（氷）",
  "アンバー",
  "ガイア",
  "リサ",
  "バーバラ",
  "香菱",
  "ノエル",
  "フィッシュル",
  "スクロース",
  "七七",
  "九条裟羅",
  "雲菫",
  "ゴロー",
  "エウルア",
  "八重神子",
  "凝光",
  "刻晴",
  "北斗",
  "クレー",
  "アーロイ",
  "宵宮",
  "トーマ",
  "早柚",
  "楓原万葉",
  "ウェンティ",
  "煙緋",
  "珊瑚宮心海",
  "ベネット",
  "ジン",
  "甘雨",
  "申鶴",
  "神里綾人",
  "神里綾華",
  "ロサリア",
  "胡桃",
  "荒瀧一斗",
  "モナ",
  "行秋",
  "辛炎",
  "タルタリヤ",
  "ディルック",
  "ディオナ",
  "重雲",
  "鍾離",
  "アルベド",
  "レザー",
  "雷電将軍",
  "魈",
  "夜蘭",
  "久岐忍",
  "鹿野院平蔵",
  "ティナリ",
  "コレイ",
  "ドリー",
  "ニィロウ",
  "セノ",
  "キャンディス",
  "ナヒーダ",
  "レイラ",
  "ファルザン",
  "放浪者",
  "ヨォーヨ",
  "アルハイゼン",
  "ミカ",
  "ディシア",
  "カーヴェ",
  "白朮",
  "綺良々",
  "リネット",
  "リネ",
  "フレミネ",
  "リオセスリ",
  "ヌヴィレット",
  "フリーナ",
  "シャルロット",
  "ナヴィア",
  "シュヴルーズ",
  "閑雲",
  "嘉明",
  "千織",
  "アルレッキーノ",
  "クロリンデ",
  "シグウィン",
  "セトス",
  "エミリエ",
  "キィニチ",
  "カチーナ",
  "ムアラニ",
  "シロネン",
  "オロルン",
  "チャスカ",
  "マーヴィカ",
  "シトラリ",
  "藍硯",
  "夢見月瑞希",
  "ヴァレサ",
  "イアンサ",
  "エスコフィエ",
  "イファ",
  "スカーク",
  "ダリア",
  "イネファ",
  "ラウマ",
  "アイノ",
  "フリンズ",
  "ネフェル",
  "ドゥリン",
  "ヤフォダ",
  "ドール（男）",
  "ドール（女）",
  "コロンビーナ",
  "茲白",
  "イルーガ",
  "ファルカ",
  "リンネア",
  "ニコ",
  "ローエン",
  "プルーネ",
  "サンドローネ",
  "オデット",
  "アリョーシャ",
  "ヴェスナ",
  "ヴォジャニーツァ",
  "ミティヤ",
  "バレリー",
];

const defaultMemberNames = ["MEMBER 01", "MEMBER 02", "MEMBER 03", "MEMBER 04"];
let savedMemberNames = null;
try {
  savedMemberNames = JSON.parse(localStorage.getItem("memberNames") || "null");
} catch {
  localStorage.removeItem("memberNames");
}
const memberNames = Array.isArray(savedMemberNames)
  ? defaultMemberNames.map((defaultName, index) => savedMemberNames[index] || defaultName)
  : [...defaultMemberNames];

const PARTY_SIZE = 4;
const list = document.querySelector("#character-list");
const button = document.querySelector("#draw-button");
const status = document.querySelector("#status");

function shuffle(items) {
  const copied = [...items];
  for (let i = copied.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copied[i], copied[j]] = [copied[j], copied[i]];
  }
  return copied;
}

function createCard(characterName, index) {
  const card = document.createElement("article");
  card.className = "character-card";

  const info = document.createElement("div");
  info.className = "character-info";

  const slot = document.createElement("input");
  slot.type = "text";
  slot.className = "slot-number";
  slot.value = memberNames[index] || `MEMBER 0${index + 1}`;
  slot.setAttribute("aria-label", `${index + 1}枠目のメンバー名`);
  slot.maxLength = 30;
  slot.addEventListener("input", () => {
    memberNames[index] = slot.value;
    localStorage.setItem("memberNames", JSON.stringify(memberNames));
  });

  const name = document.createElement("h2");
  name.className = "character-name";
  name.textContent = characterName;

  info.append(slot, name);
  card.append(info);
  return card;
}

function drawParty() {
  const available = characters.filter(
    (character) => typeof character === "string" && character.trim()
  );

  if (available.length < PARTY_SIZE) {
    list.replaceChildren();
    status.textContent = `キャラクターをあと${PARTY_SIZE - available.length}人追加してください。`;
    button.disabled = true;
    return;
  }

  const selected = shuffle(available).slice(0, PARTY_SIZE);
  list.replaceChildren(...selected.map(createCard));
  status.textContent = `${available.length}人の中から選出しました`;
  button.querySelector("span:last-child").textContent = "もう一度選ぶ";
}

button.addEventListener("click", drawParty);
drawParty();
