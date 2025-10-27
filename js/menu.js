// js/menu.js

// ====================================
// 1. データ定義
// 食べ物メニューのデータ
// ====================================
const featuredFoodItems = [
    {
        image: 'images/ラーメン.jpg',
        name: '特製だし醤油ラーメン',
        price: '¥1,200',
        description: '長時間煮込んだ自家製だしの、あっさりとしたおいしい醤油ラーメンです。'
    },
    {
        image: 'images/チャーハン.jpg',
        name: '五目パラパラチャーハン',
        price: '¥880',
        description: 'ご飯一粒一粒がパラパラに仕上がった、五目具材のシンプルでおいしいチャーハンです。'
    },
    {
        image: 'images/餃子.jpg',
        name: '手作り焼き餃子',
        price: '¥580',
        description: '肉汁あふれる餡を薄皮で包んだ、パリパリ食感の手作り焼き餃子です。'
    },
    {
        image: 'images/麻婆豆腐.jpg',
        name: '本格四川 麻婆豆腐',
        price: '¥1,200',
        description: '痺れる辛さと旨みが食欲をそそる、ご飯が進む本格麻婆豆腐です。'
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
        image: 'images/酢豚.jpg',
        name: '黒酢香る 酢豚',
        price: '¥1,500',
        description: 'コクのある黒酢の香りと、ジューシーな豚肉のハーモニーが絶品です。'
    },
];

// 飲み物メニューのデータ (変更なし)
const featuredDrinkItems = [
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=ドリンク',
        name: 'オレンジジュース',
        price: '¥200',
        description: '100%果汁の爽やかなオレンジジュースです。'
    },
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=ドリンク',
        name: 'ジンジャエール',
        price: '¥200',
        description: 'ピリッとした生姜の風味が効いた、特製ジンジャエール。'
    },
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=ドリンク',
        name: 'ウーロン茶',
        price: '¥150',
        description: 'さっぱりとした中華に合う定番のウーロン茶です。'
    },
];

const featuredDesertItems = [
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=デザート',
        name: '杏仁豆腐',
        price: '¥400',
        description: 'なめらかな口どけと豊かな杏仁の香りが広がる自家製デザート。'
    },
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=デザート',
        name: 'ごま団子',
        price: '¥500',
        description: '外はカリッと、中はもちもちとした熱々のごま団子です。'
    },
    {
        image: 'https://placehold.co/400x300/e0e0e0/333333?text=デザート',
        name: 'マンゴープリン',
        price: '¥650',
        description: '濃厚なマンゴーの風味が楽しめる、さっぱりとしたプリンです。'
    },
];

// ⬇️ トップページ用のおすすめメニューデータ (3つに限定) ⬇️
const featuredTopItems = [
    featuredFoodItems[0], // ラーメン
    featuredFoodItems[1], // チャーハン
    featuredFoodItems[2]  // 餃子
];


// ====================================
// 2. HTML生成関数
// ====================================
function createMenuItemHTML(item) {
    return `
        <div class="menu-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-info">
                <h4>${item.name}</h4>
                <p class="description">${item.description}</p>
                <p class="price">${item.price}</p>
            </div>
        </div>
    `;
}

// ====================================
// 3. トップページ用メニュー描画関数
// ====================================
// index.htmlの renderFeaturedMenu と置き換える
function renderTopFeaturedMenu() {
    const container = document.getElementById('featured-menu-container');
    if (!container) return;

    container.innerHTML = '';
    featuredTopItems.forEach(item => {
        container.innerHTML += createMenuItemHTML(item);
    });
}

// ページロード時に実行される関数 (index.jsがこのファイルを読み込む前提)
document.addEventListener('DOMContentLoaded', () => {
    // トップページのみ実行
    renderTopFeaturedMenu();
});