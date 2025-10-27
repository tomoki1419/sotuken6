// js/menu2.js

// 食べ物メニューのデータ
const featuredFoodItems = [
    // ⬇️ 修正: 画像パスを 'images/' に変更 ⬇️
    {
        image: 'images/ラーメン.jpg',
        name: '特製だし醤油ラーメン',
        price: '¥1,200',
        description: '長時間煮込んだ自家製だしの、あっさりとしたおいしい醤油ラーメンです。'
    },
    {
        image: 'images/酢豚.jpg',
        name: '黒酢香る 酢豚',
        price: '¥1,500',
        description: 'コクのある黒酢の香りと、ジューシーな豚肉のハーモニーが絶品です。'
    },
    {
        image: 'images/麻婆豆腐.jpg',
        name: '本格四川 麻婆豆腐',
        price: '¥1,200',
        description: '痺れる辛さと旨みが食欲をそそる、ご飯が進む本格麻婆豆腐です。'
    },
    {
        image: 'images/餃子.jpg',
        name: '手作り焼き餃子',
        price: '¥580',
        description: '肉汁あふれる餡を薄皮で包んだ、パリパリ食感の手作り焼き餃子です。'
    },
    {
        image: 'images/エビチリ.jpg',
        name: 'プリプリ海老のチリソース',
        price: '¥1,380',
        description: '新鮮な海老を使った、特製チリソースの甘辛さが人気の定番メニューです。'
    },
    {
        image: 'images/天津飯.jpg',
        name: 'ふんわり蟹玉の天津飯',
        price: '¥980',
        description: '特製の甘酢餡がたっぷりかかった、ふんわりとした蟹玉の天津飯です。'
    },
    {
        image: 'images/チャーハン.jpg',
        name: '五目パラパラチャーハン',
        price: '¥880',
        description: 'ご飯一粒一粒がパラパラに仕上がった、五目具材のシンプルでおいしいチャーハンです。'
    },
    // ⬆️ 修正終わり ⬆️
];


// 飲み物メニューのデータ (変更なし)
const featuredDrinkItems = [
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=料理の写真',
        name: 'オレンジジュース',
        price: '¥200',
        description: '100%果汁の爽やかなオレンジジュースです。'
    },
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=料理の写真',
        name: 'ジンジャエール',
        price: '¥200',
        description: 'ピリッとした生姜の風味が効いた、特製ジンジャエール。'
    },
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=料理の写真',
        name: 'オレンジジュース',
        price: '¥200',
        description: '100%果汁の爽やかなオレンジジュースです。'
    },
];

const featuredDesertItems = [
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=料理の写真',
        name: 'いちごのかき氷',
        price: '¥800',
        description: 'ひんやりとした口どけの良い、特製いちごかき氷。'
    },
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=料理の写真',
        name: 'いちごのかき氷',
        price: '¥800',
        description: 'ひんやりとした口どけの良い、特製いちごかき氷。'
    },
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=料理の写真',
        name: 'いちごのかき氷',
        price: '¥800',
        description: 'ひんやりとした口どけの良い、特製いちごかき氷。'
    },
];


// HTMLコンテナの取得 (変更なし)
const chineseFoodContainer = document.getElementById('featured-food-container');
const drinkContainer = document.getElementById('featured-drink-container');
const desertContainer = document.getElementById('featured-desert-container');


// メニューをHTMLに挿入する関数 (変更なし)
function renderMenuItems(items, container) {
  if (!container) return;

  container.innerHTML = '';
  items.forEach(item => {
    const menuItemDiv = document.createElement('div');
    menuItemDiv.classList.add('menu-item');
    menuItemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-info">
        <h4>${item.name}</h4>
        <p class="description">${item.description}</p>
        <p class="price">${item.price}</p>
      </div>
    `;
    container.appendChild(menuItemDiv);
  });
}

// 各カテゴリのメニューを表示 (変更なし)
renderMenuItems(featuredFoodItems, chineseFoodContainer);
renderMenuItems(featuredDrinkItems, drinkContainer);
renderMenuItems(featuredDesertItems, desertContainer);