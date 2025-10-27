// js/index.js

// ====================================
// 1. データ定義
// ====================================
// おすすめメニューのデータ（menu.jsから抜粋・調整）
const featuredMenuData = [
    {
        name: "オムライス",
        description: "ふわとろ卵とケチャップを使ったオムライス",
        price: "¥1,500 (税込)",
        image: "images/オムライス.jpg"
    },
    {
        name: "ハンバーグ",
        description: "ジューシーな肉汁が溢れる自家製ハンバーグに、濃厚なデミグラスソースをたっぷりかけました。",
        price: "¥1,200 (税込)",
        image: "images/ハンバーグ.jpg"
    },
    {
        name: "パスタ",
            description: "ニンニクと唐辛子をオリーブオイルでじっくり炒めた、シンプルな中にも奥深い味わいのアラビアータです。",
            price: "¥1,800 (税込)",
            image: "images/パスタ.jpg"
    }
];

// ====================================
// 2. スライダー機能
// ====================================
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
    if (!slides.length) return;

    // スライドインデックスを調整
    if (n >= slides.length) { slideIndex = 0; }
    else if (n < 0) { slideIndex = slides.length - 1; }
    else { slideIndex = n; }

    // 全てのスライドを非表示にし、現在のアクティブスライドを表示
    slides.forEach(slide => slide.classList.remove('active'));
    slides[slideIndex].classList.add('active');
}

function next() { showSlide(slideIndex + 1); }
function prev() { showSlide(slideIndex - 1); }

// グローバル関数として公開
window.next = next;
window.prev = prev;


// ====================================
// 3. お知らせ描画機能 (news.jsが実行するため、ここではダミー関数として残す)
// ====================================
function renderNews() {
    // news.jsが非同期で実行するため、ここでは何もしません
}

// ====================================
// 4. おすすめメニュー描画機能
// ====================================
function renderFeaturedMenu() {
    const container = document.getElementById('featured-menu-container');
    if (container) {
        featuredMenuData.forEach((item, index) => {
            // 縦積みレイアウトなので、交互配置のクラス生成を削除

            const html = `
                <div class="featured-item">
                    <div class="item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <span class="item-price">${item.price}</span>
                        <p>${item.description}</p>
                    </div>
                </div>
            `;
            container.innerHTML += html;
        });
    }
}


// ====================================
// 5. 初期化処理 (⭐️ ハンバーガーメニューの処理を修正 ⭐️)
// ====================================
document.addEventListener('DOMContentLoaded', () => {
    // スライダーを初期化 (index.html のみ実行)
    if (slides.length > 0) {
        showSlide(0);
        // 3秒ごとにスライドを自動で切り替え
        setInterval(() => next(), 3000);
    }

    // おすすめメニューを描画 (index.html のみ実行)
    renderFeaturedMenu();

    // ⭐️ 修正点: ハンバーガーメニューの開閉処理を shopinfo.css の形式に統一 ⭐️
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mainNav = document.getElementById('main-nav');

    if (hamburgerBtn && mainNav) {
        hamburgerBtn.addEventListener('click', () => {
            // .open クラスをトグルするだけで、CSS側でスライドインとX印変形を制御
            hamburgerBtn.classList.toggle('open');
            mainNav.classList.toggle('open');
        });
    }
});