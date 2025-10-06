document.addEventListener('DOMContentLoaded', () => {
    const products = [
        {
            id: 1,
            name: 'Majestic Gold High-Tops',
            price: 250,
            image: 'https://placehold.co/400x400/000000/ffd700?text=Shoe+1'
        },
        {
            id: 2,
            name: 'Midnight Strike Sneakers',
            price: 180,
            image: 'https://placehold.co/400x400/000000/ffd700?text=Shoe+2'
        },
        {
            id: 3,
            name: 'Golden Weave Loafers',
            price: 300,
            image: 'https://placehold.co/400x400/000000/ffd700?text=Shoe+3'
        }
    ];

    const productGrid = document.getElementById('product-grid');

    function renderProducts() {
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h2>${product.name}</h2>
                <p class="price">$${product.price}</p>
                <button>Add to Cart</button>
            `;
            productGrid.appendChild(productCard);
        });
    }

    renderProducts();
});