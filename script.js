// Product Data
const products = [
    { id: 1, name: "Premium Basmati Rice", price: "Rs. 350 / kg", category: "Grocery", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=80" },
    { id: 2, name: "Daal Chana (Lentils)", price: "Rs. 250 / kg", category: "Grocery", img: "https://images.unsplash.com/photo-1585933646706-7c3fa1bc1025?auto=format&fit=crop&w=500&q=80" },
    { id: 3, name: "Cooking Oil 1L", price: "Rs. 450", category: "Pantry", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=500&q=80" },
    { id: 4, name: "Black Tea 500g", price: "Rs. 600", category: "Beverages", img: "https://images.unsplash.com/photo-1576092762791-dd9e2220abd4?auto=format&fit=crop&w=500&q=80" },
    { id: 5, name: "Refined Sugar", price: "Rs. 150 / kg", category: "Grocery", img: "https://images.unsplash.com/photo-1581428982868-e410dd1278ff?auto=format&fit=crop&w=500&q=80" },
    { id: 6, name: "Fresh Milk 1L", price: "Rs. 200", category: "Dairy", img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=500&q=80" },
    { id: 7, name: "Washing Powder 1kg", price: "Rs. 300", category: "Cleaning", img: "https://images.unsplash.com/photo-1584824486516-0555a07fc511?auto=format&fit=crop&w=500&q=80" },
    { id: 8, name: "Bath Soap x4", price: "Rs. 250", category: "Personal Care", img: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=500&q=80" },
    { id: 9, name: "Tomato Ketchup 800g", price: "Rs. 350", category: "Pantry", img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=500&q=80" },
    { id: 10, name: "Mineral Water 1.5L", price: "Rs. 80", category: "Beverages", img: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=500&q=80" },
    { id: 11, name: "Mixed Fruit Jam", price: "Rs. 280", category: "Breakfast", img: "https://images.unsplash.com/photo-1517454228913-aa9aaebd25f8?auto=format&fit=crop&w=500&q=80" },
    { id: 12, name: "Table Salt 800g", price: "Rs. 50", category: "Grocery", img: "https://images.unsplash.com/photo-1518118014377-ce9aa6f51be8?auto=format&fit=crop&w=500&q=80" },
    { id: 13, name: "Red Chilli Powder", price: "Rs. 400 / 500g", category: "Spices", img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=500&q=80" },
    { id: 14, name: "Desi Ghee 1kg", price: "Rs. 1500", category: "Dairy", img: "https://images.unsplash.com/photo-1616422285323-eb5d45d8bda2?auto=format&fit=crop&w=500&q=80" },
    { id: 15, name: "Whole Wheat Flour 10kg", price: "Rs. 1400", category: "Grocery", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80" },
    { id: 16, name: "Herbal Shampoo 500ml", price: "Rs. 450", category: "Personal Care", img: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=500&q=80" },
    { id: 17, name: "Men's Casual Shoes", price: "Rs. 2500", category: "Footwear", img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=500&q=80" },
    { id: 18, name: "Cosmetics Full Kit", price: "Rs. 1800", category: "Cosmetics", img: "https://images.unsplash.com/photo-1596462502278-27bf85033e54?auto=format&fit=crop&w=500&q=80" },
    { id: 19, name: "Face Wash 150ml", price: "Rs. 350", category: "Cosmetics", img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80" },
    { id: 20, name: "Toothpaste 150g", price: "Rs. 180", category: "Personal Care", img: "https://images.unsplash.com/photo-1559599189-bc8dbcb49080?auto=format&fit=crop&w=500&q=80" },
    { id: 21, name: "Nourishing Body Lotion", price: "Rs. 550", category: "Cosmetics", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80" },
    { id: 22, name: "Hair Oil 200ml", price: "Rs. 250", category: "Personal Care", img: "https://images.unsplash.com/photo-1629198725841-5df78673f32c?auto=format&fit=crop&w=500&q=80" },
    { id: 23, name: "Women's Comfort Sandals", price: "Rs. 1500", category: "Footwear", img: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=500&q=80" },
    { id: 24, name: "Laundry Soap x4", price: "Rs. 200", category: "Cleaning", img: "https://images.unsplash.com/photo-1610557892470-4edb13149c9a?auto=format&fit=crop&w=500&q=80" },
    { id: 25, name: "Dishwash Liquid 500ml", price: "Rs. 220", category: "Cleaning", img: "https://images.unsplash.com/photo-1584852928812-7bb38ac2a373?auto=format&fit=crop&w=500&q=80" },
    { id: 26, name: "Room Air Freshener", price: "Rs. 300", category: "Household", img: "https://images.unsplash.com/photo-1595531988880-928efdcfb489?auto=format&fit=crop&w=500&q=80" },
    { id: 27, name: "Soft Tissue Roll x4", price: "Rs. 280", category: "Household", img: "https://images.unsplash.com/photo-1584556812952-b8ec66ac0652?auto=format&fit=crop&w=500&q=80" },
    { id: 28, name: "Antibacterial Hand Wash", price: "Rs. 250", category: "Personal Care", img: "https://images.unsplash.com/photo-1584305574647-063b8d141e6c?auto=format&fit=crop&w=500&q=80" },
    { id: 29, name: "Deodorant Body Spray", price: "Rs. 450", category: "Cosmetics", img: "https://images.unsplash.com/photo-1616401784845-180882ba1f7c?auto=format&fit=crop&w=500&q=80" },
    { id: 30, name: "Kids School Shoes", price: "Rs. 1200", category: "Footwear", img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=500&q=80" },
    { id: 31, name: "Luxury French Perfume", price: "Rs. 3500", category: "Cosmetics", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80" },
    { id: 32, name: "Matte Lipstick Set", price: "Rs. 1200", category: "Cosmetics", img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80" },
    { id: 33, name: "Liquid Foundation", price: "Rs. 1800", category: "Cosmetics", img: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=500&q=80" },
    { id: 34, name: "Waterproof Eyeliner", price: "Rs. 600", category: "Cosmetics", img: "https://images.unsplash.com/photo-1625088654877-96a1a45a32eb?auto=format&fit=crop&w=500&q=80" },
    { id: 35, name: "Designer Leather Handbag", price: "Rs. 4500", category: "Fashion", img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=500&q=80" },
    { id: 36, name: "UV Polarized Sunglasses", price: "Rs. 1500", category: "Fashion", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80" },
    { id: 37, name: "Men's Luxury Wrist Watch", price: "Rs. 3200", category: "Fashion", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80" },
    { id: 38, name: "White Casual T-Shirt", price: "Rs. 800", category: "Fashion", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80" },
    { id: 39, name: "Classic Denim Jeans", price: "Rs. 1800", category: "Fashion", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80" },
    { id: 40, name: "Men's Formal Blue Shirt", price: "Rs. 1400", category: "Fashion", img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ce3?auto=format&fit=crop&w=500&q=80" },
    { id: 41, name: "Premium A4 Notebooks", price: "Rs. 500", category: "Stationery", img: "https://images.unsplash.com/photo-1531346878377-2ccfb6b1d1db?auto=format&fit=crop&w=500&q=80" },
    { id: 42, name: "Ballpoint Pens Box", price: "Rs. 300", category: "Stationery", img: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=500&q=80" },
    { id: 43, name: "Durable Travel Backpack", price: "Rs. 2500", category: "Accessories", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80" },
    { id: 44, name: "Insulated Water Bottle", price: "Rs. 1200", category: "Accessories", img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=500&q=80" },
    { id: 45, name: "Windproof Black Umbrella", price: "Rs. 850", category: "Accessories", img: "https://images.unsplash.com/photo-1552066344-245ed029c15d?auto=format&fit=crop&w=500&q=80" }
];

let cartCount = 0;

// Render Products
const productsContainer = document.getElementById('products-container');

products.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'product-card animate';
    card.style.animationDelay = `${0.1 * (index % 5)}s`; // Staggered animation

    card.innerHTML = `
        <div class="product-img">
            <span class="category-tag">${product.category}</span>
            <img src="${product.img}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">${product.price}</div>
            <button class="add-to-cart" onclick="addToCart(this)">
                <i class="fa-solid fa-cart-plus"></i> Add to Cart
            </button>
        </div>
    `;

    productsContainer.appendChild(card);
});

// Cart Functionality
function addToCart(btn) {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;

    // Quick animation effect for cart icon
    const cartBtn = document.querySelector('.cart-btn');
    cartBtn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartBtn.style.transform = 'scale(1)';
    }, 200);

    // Button feedback
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
    btn.style.backgroundColor = 'var(--primary)';
    btn.style.color = 'white';

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.backgroundColor = '';
        btn.style.color = '';
    }, 1500);
}
