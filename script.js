// 商品データ
const products = {
    '1': { name: 'Denim Jacket', price: 12800, image: 'Products/Denim jacket.png' },
    '2': { name: 'Classic White Tee', price: 3200, image: 'Products/Classic White Tee.png' },
    '3': { name: 'Skinny Pants', price: 8900, image: 'Products/Skinny Pants.png' },
    '4': { name: 'Leather Boots', price: 15600, image: 'Products/Leather Boots.png' },
    '5': { name: 'Knit Sweater', price: 9800, image: 'Products/Knit Sweater.png' },
    '6': { name: 'Canvas Tote Bag', price: 6500, image: 'Products/Canvas Tote Bag.png' }
};

// カート管理
let cart = JSON.parse(localStorage.getItem('cart')) || {};

// カートカウント更新
function updateCartCount() {
    const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    const cartCountElement = document.querySelector('.cart-count');
    cartCountElement.textContent = totalItems;

    // アニメーション効果
    cartCountElement.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 200);
}

// カートアイコンのクリック
document.querySelector('.cart-icon').addEventListener('click', () => {
    window.location.href = 'cart.html';
});

// ページ読み込み時にカート数を更新
updateCartCount();

// カートに追加ボタンのイベントリスナー
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();

        const productCard = button.closest('.product-card');
        const productId = productCard.dataset.id;

        // カートに追加
        if (!cart[productId]) {
            cart[productId] = 0;
        }
        cart[productId]++;

        // localStorageに保存
        localStorage.setItem('cart', JSON.stringify(cart));

        // カウント更新
        updateCartCount();

        // ボタンのフィードバック
        button.textContent = 'ADDED!';
        button.classList.add('added');

        setTimeout(() => {
            button.textContent = 'ADD TO CART';
            button.classList.remove('added');
        }, 1500);
    });
});

// CTAボタン - 商品セクションへスクロール
document.querySelector('.cta-button').addEventListener('click', () => {
    document.querySelector('#products').scrollIntoView({
        behavior: 'smooth'
    });
});

// スムーススクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 商品カードのホバーエフェクト
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});
