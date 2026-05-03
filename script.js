const cards = [
  { zh: "還有", pinyin: "hái yǒu", kr: "또 있다", ex: "我還有水果。" },
  { zh: "還要", pinyin: "hái yào", kr: "더 원하다", ex: "我還要牛奶。" },
  { zh: "牛奶", pinyin: "niúnǎi", kr: "우유", ex: "我喝牛奶。" },
  { zh: "水果", pinyin: "shuǐguǒ", kr: "과일", ex: "我吃水果。" },
  { zh: "麵包", pinyin: "miànbāo", kr: "빵", ex: "我吃麵包。" },
  { zh: "果汁", pinyin: "guǒzhī", kr: "주스", ex: "我喝果汁。" },
  { zh: "今天", pinyin: "jīntiān", kr: "오늘", ex: "我今天吃水果。" },
  { zh: "昨天", pinyin: "zuótiān", kr: "어제", ex: "我昨天喝牛奶。" },
  { zh: "明天", pinyin: "míngtiān", kr: "내일", ex: "我明天吃麵包。" }
];

let index = 0;
let flipped = false;

function showCard() {
  document.getElementById("content").innerText =
    flipped
      ? `${cards[index].pinyin}\n${cards[index].kr}\n${cards[index].ex}`
      : cards[index].zh;
}

function flipCard() {
  flipped = !flipped;
  showCard();
}

function next() {
  index = (index + 1) % cards.length;
  flipped = false;
  showCard();
}

function prev() {
  index = (index - 1 + cards.length) % cards.length;
  flipped = false;
  showCard();
}

showCard();