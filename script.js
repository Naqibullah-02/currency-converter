// لیست محصولات فروشگاه (به راحتی می‌توانید محصولات جدید اضافه کنید)
const products = [
    { id: 1, name: "لپ‌تاپ لنوو Core i7", price: 32000, icon: "💻" },
    { id: 2, name: "هدفون بی‌سیم AirPods Pro", price: 8500, icon: "🎧" },
    { id: 3, name: "کنسول بازی Xbox Series S", price: 24000, icon: "🎮" },
    { id: 4, name: "روتر وای‌فای TP-Link", price: 2200, icon: "📡" },
    { id: 5, name: "ساعت هوشمند ورزشی", price: 3500, icon: "⌚" },
    { id: 6, name: "کیبورد مکانیکال گیمینگ", price: 2800, icon: "⌨️" }
];

let cart = [];

const productsList = document.getElementById("products-list");
const cartItems = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");
const cartCountEl = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");

// نمایش محصولات در صفحه
function renderProducts() {
    productsList.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-icon">${product.icon}</div>
            <h3>${product.name}</h3>
            <p class="price">${product.price.toLocaleString()} افغانی</p>
            <button class="add-btn" onclick="addToCart(${product.id})">افزودن به سبد خرید</button>
        </div>
    `).join("");
}

// افزودن کالا به سبد خرید
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCart();
}

// حذف کالا از سبد خرید
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// به‌روزرسانی سبد خرید و جمع کل قیمت
function updateCart() {
    cartCountEl.innerText = cart.length;

    if (cart.length === 0) {
        cartItems.innerHTML = '<li class="empty-msg">سبد خرید خالی است</li>';
        totalPriceEl.innerText = "0";
        return;
    }

    let total = 0;
    cartItems.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `
            <li class="cart-item">
                <span>${item.name} (${item.price.toLocaleString()})</span>
                <button class="remove-btn" onclick="removeFromCart(${index})">حذف</button>
            </li>
        `;
    }).join("");

    totalPriceEl.innerText = total.toLocaleString();
}

// ثبت نهایی سفارش
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("سبد خرید شما خالی است! لطفاً ابتدا محصولی انتخاب کنید.");
        return;
    }
    alert(`سفارش شما با موفقیت ثبت شد!\nمبلغ قابل پرداخت: ${totalPriceEl.innerText} افغانی`);
    cart = [];
    updateCart();
});

// اجرای اولیه
renderProducts();