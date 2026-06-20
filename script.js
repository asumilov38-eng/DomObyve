let currentFilter = 'Все';

function renderFilters() {
    const categories = ['Все', ...new Set(products.map(p => p.category))];
    const filtersContainer = document.getElementById('filters');
    
    filtersContainer.innerHTML = categories.map(cat => `
        <button class="filter-btn ${cat === currentFilter ? 'active' : ''}" 
                onclick="setFilter('${cat}')">${cat}</button>
    `).join('');
}

function setFilter(category) {
    if (currentFilter === category) return;
    currentFilter = category;
    renderFilters();
    renderProducts();
}

function renderProducts() {
    const container = document.getElementById('products');
    const filtered = currentFilter === 'Все' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    
    container.innerHTML = '';
    
    requestAnimationFrame(() => {
        container.innerHTML = filtered.map((product, index) => `
            <div class="product-card" onclick="openModal(${product.id})" style="animation-delay: ${index * 0.08}s">
                <img src="${product.mainImage}" alt="${product.name}" class="product-image" 
                     onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22280%22 height=%22300%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22280%22 height=%22300%22/%3E%3Ctext fill=%22%23999%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22%3EНет фото%3C/text%3E%3C/svg%3E'">
                <div class="product-info">
                    ${product.oldPrice ? `<span class="discount-badge">СКИДКА</span>` : ''}
                    <div class="product-category">${product.category}</div>
                    <div class="product-name">${product.name}</div>
                    ${product.sizes && product.sizes.length > 0 ? `
                        <div class="product-sizes-preview">
                            Размеры: ${product.sizes.slice(0, 4).join(', ')}${product.sizes.length > 4 ? '...' : ''}
                        </div>
                    ` : ''}
                    <div class="product-price">
                        ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ₽</span>` : ''}
                        ${product.price} ₽
                    </div>
                </div>
            </div>
        `).join('');
        
        const cards = container.querySelectorAll('.product-card');
        cards.forEach(card => {
            card.style.animation = 'none';
            card.offsetHeight;
            card.style.animation = '';
        });
    });
}

function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('modal-main-image').src = product.mainImage;
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-description').textContent = product.description;
    
    const priceHtml = product.oldPrice 
        ? `<span class="old-price">${product.oldPrice} ₽</span> ${product.price} ₽`
        : `${product.price} ₽`;
    document.getElementById('modal-price').innerHTML = priceHtml;
    
    // Размеры
    const sizesContainer = document.getElementById('modal-sizes');
    if (product.sizes && product.sizes.length > 0) {
        sizesContainer.innerHTML = `
            <div class="sizes-title">Размеры в наличии:</div>
            <div class="sizes-grid">
                ${product.sizes.map(size => `
                    <div class="size-chip" onclick="selectSize(this)">${size}</div>
                `).join('')}
            </div>
        `;
        sizesContainer.style.display = 'block';
    } else {
        sizesContainer.innerHTML = '';
        sizesContainer.style.display = 'none';
    }
    
    const thumbsContainer = document.getElementById('modal-thumbnails');
    const allImages = [product.mainImage, ...(product.images || [])];
    
    thumbsContainer.innerHTML = allImages.map((img, idx) => `
        <img src="${img}" class="${idx === 0 ? 'active' : ''}" 
             onclick="changeMainImage('${img}', this)" 
             onerror="this.style.display='none'">
    `).join('');
    
    const modal = document.getElementById('modal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function selectSize(element) {
    document.querySelectorAll('.size-chip').forEach(chip => {
        chip.classList.remove('selected');
    });
    element.classList.add('selected');
}

function changeMainImage(src, element) {
    const mainImage = document.getElementById('modal-main-image');
    mainImage.style.opacity = '0';
    
    setTimeout(() => {
        mainImage.src = src;
        mainImage.style.opacity = '1';
    }, 300);
    
    document.querySelectorAll('.modal-thumbnails img').forEach(img => {
        img.classList.remove('active');
    });
    element.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

renderFilters();
renderProducts();