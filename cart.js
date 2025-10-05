// 商品データ
const products = {
    '1': { name: 'Denim Jacket', price: 12800, image: 'Products/Denim jacket.png' },
    '2': { name: 'Classic White Tee', price: 3200, image: 'Products/Classic White Tee.png' },
    '3': { name: 'Skinny Pants', price: 8900, image: 'Products/Skinny Pants.png' },
    '4': { name: 'Leather Boots', price: 15600, image: 'Products/Leather Boots.png' },
    '5': { name: 'Knit Sweater', price: 9800, image: 'Products/Knit Sweater.png' },
    '6': { name: 'Canvas Tote Bag', price: 6500, image: 'Products/Canvas Tote Bag.png' }
};

// カートデータ取得
let cart = JSON.parse(localStorage.getItem('cart')) || {};

// カートカウント更新
function updateCartCount() {
    const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    const cartCountElement = document.querySelector('.cart-count');
    cartCountElement.textContent = totalItems;
}

// カートアイコンのクリック
document.querySelector('.cart-icon').addEventListener('click', () => {
    window.location.href = 'cart.html';
});

// カート表示
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartSummary = document.getElementById('cart-summary');

    // カートが空の場合
    if (Object.keys(cart).length === 0 || Object.values(cart).every(qty => qty === 0)) {
        cartItemsContainer.classList.remove('active');
        cartSummary.classList.remove('active');
        cartEmpty.classList.add('active');
        return;
    }

    // カートに商品がある場合
    cartEmpty.classList.remove('active');
    cartItemsContainer.classList.add('active');
    cartSummary.classList.add('active');

    // カートアイテムを表示
    cartItemsContainer.innerHTML = '';
    let subtotal = 0;

    Object.keys(cart).forEach(productId => {
        const quantity = cart[productId];
        if (quantity === 0) return;

        const product = products[productId];
        const itemTotal = product.price * quantity;
        subtotal += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${product.name}</div>
                <div class="cart-item-price">¥${product.price.toLocaleString()}</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn minus" data-id="${productId}">-</button>
                    <span class="quantity-display">${quantity}</span>
                    <button class="quantity-btn plus" data-id="${productId}">+</button>
                </div>
                <button class="remove-btn" data-id="${productId}">削除</button>
            </div>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    // 合計金額を表示
    document.getElementById('subtotal').textContent = `¥${subtotal.toLocaleString()}`;
    document.getElementById('total').textContent = `¥${subtotal.toLocaleString()}`;

    // イベントリスナーを追加
    addCartEventListeners();
}

// カートイベントリスナー追加
function addCartEventListeners() {
    // マイナスボタン
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = btn.dataset.id;
            if (cart[productId] > 1) {
                cart[productId]--;
            } else {
                delete cart[productId];
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            renderCart();
        });
    });

    // プラスボタン
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = btn.dataset.id;
            cart[productId]++;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            renderCart();
        });
    });

    // 削除ボタン
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = btn.dataset.id;
            delete cart[productId];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            renderCart();
        });
    });
}

// ページ読み込み時に実行
updateCartCount();
renderCart();

// 購入手続きボタン
document.querySelector('.checkout-button')?.addEventListener('click', () => {
    alert('購入手続きは未実装です');
});
