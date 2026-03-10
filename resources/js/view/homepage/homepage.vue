<template>
    <Navbar />
    <br>
    <div class="container carousel-wrapper">
        <div id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
            <div class="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide-to="2" aria-label="Slide 3"></button>
            </div>
            <div class="carousel-inner">
                <div class="carousel-item active">
                    <img :src="slide1" class="d-block w-100" alt="Slide 1">
                </div>
                <div class="carousel-item">
                    <img :src="slide2" class="d-block w-100" alt="Slide 2">
                </div>
                <div class="carousel-item">
                    <img :src="slide3" class="d-block w-100" alt="Slide 3">
                </div>
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Next</span>
            </button>
        </div>
    </div>
    <div class="container products-section">
        <h2 class="section-title">Featured Products</h2>
        <div class="row g-4">
            <div v-for="product in products" :key="product.id" class="col-lg-4 col-md-6">
                <div class="product-card">
                    <div class="product-image">
                        <img :src="product.image_url" class="card-img-top" :alt="product.name">
                        <span v-if="product.badge" class="product-badge">{{ product.badge }}</span>
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">{{ product.name }}</h5>
                        <p class="card-text">{{ product.description }}</p>
                        <div class="product-footer">
                            <span class="product-price">${{ product.price }}</span>
                            <button @click="buyProduct(product)" class="btn btn-primary btn-sm">Buy Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import Navbar from '@/components/layout/Navbar.vue';

const slide1 = `${import.meta.env.BASE_URL}image/1.jpg`
const slide2 = `${import.meta.env.BASE_URL}image/2.jpg`
const slide3 = `${import.meta.env.BASE_URL}image/3.jpg`
const productImageBase = `${import.meta.env.BASE_URL}image/products/`


const products = ref([
  {
    id: 1,
    name: 'Luxury Face Serum',
    description: 'Hydrating serum with vitamin C and hyaluronic acid',
    price: 49.99,
    badge: 'Sale',
        
        
  },
  {
    id: 2,
    name: 'Premium Night Cream',
    description: 'Rich moisturizer for deep nourishment overnight',
    price: 65.00,
        image_url: `${productImageBase}night-cream.jpg`
  },
  {
    id: 3,
    name: 'Exotic Perfume',
    description: 'Long-lasting fragrance with oriental notes',
    price: 89.99,
    badge: 'New',
        image_url: `${productImageBase}exotic-perfume.jpg`
  },
  {
    id: 4,
    name: 'Professional Makeup Set',
    description: 'Complete 12-piece makeup collection',
    price: 120.00,
    badge: 'Best Seller',
        image_url: `${productImageBase}makeup-set.jpg`
  },
  {
    id: 5,
    name: 'Moisturizing Cleanser',
    description: 'Gentle formula that removes makeup',
    price: 35.00,
        image_url: `${productImageBase}cleanser.jpg`
  },
  {
    id: 6,
    name: 'Matte Lipstick Collection',
    description: 'Set of 6 long-wearing matte lipsticks',
    price: 55.00,
        image_url: `${productImageBase}lipstick.jpg`
  }
]);

const buyProduct = (product) => {
  alert(`${product.name} added to cart!`);
  // Add your cart logic here
}
</script>

<style scoped>
.container {
    margin-top: 1rem;
}

.carousel-wrapper {
    margin-top: 0;
    padding: 0;
}

#carouselExampleAutoplaying {
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.carousel-inner {
    border-radius: 12px;
}

.carousel-item {
    min-height: 400px;
}

.carousel-item img {
    object-fit: cover;
    height: 400px;
    width: 100%;
}

.carousel-indicators {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 15;
}

.carousel-indicators button {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.7);
    background: rgba(255, 255, 255, 0.3);
    transition: all 0.3s ease;
    margin: 0 6px;
}

.carousel-indicators button.active {
    background: rgba(255, 255, 255, 1);
    border-color: rgba(255, 255, 255, 1);
    transform: scale(1.2);
}

.carousel-control-prev,
.carousel-control-next {
    width: 50px;
    height: 50px;
    top: 50%;
    transform: translateY(-50%);
    opacity: 0.6;
    transition: all 0.3s ease;
}

.carousel-control-prev:hover,
.carousel-control-next:hover {
    opacity: 1;
}

.carousel-control-prev {
    left: 20px;
}

.carousel-control-next {
    right: 20px;
}

.carousel-control-prev-icon,
.carousel-control-next-icon {
    width: 30px;
    height: 30px;
    background-size: contain;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

.products-section {
    margin-top: 3rem;
    margin-bottom: 3rem;
}

.section-title {
    text-align: center;
    font-size: 2rem;
    font-weight: 800;
    color: #1a1a1a;
    margin-bottom: 2.5rem;
}

.product-card {
    border: 1px solid #e8e8e8;
    border-radius: 10px;
    overflow: hidden;
    transition: all 0.3s ease;
    height: 100%;
    display: flex;
    flex-direction: column;
    background: white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.product-card:hover {
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
    transform: translateY(-6px);
    border-color: #d0d0d0;
}

.product-image {
    position: relative;
    width: 100%;
    height: 250px;
    overflow: hidden;
    background: #f5f5f5;
}

.product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
    transform: scale(1.08);
}

.product-badge {
    position: absolute;
    top: 12px;
    right: 12px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
}

.card-body {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
}

.card-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
    line-height: 1.3;
}

.card-text {
    font-size: 0.9rem;
    color: #666;
    margin: 0 0 1rem 0;
    flex-grow: 1;
    line-height: 1.4;
}

.product-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-top: auto;
    padding-top: 1rem;
    border-top: 1px solid #f0f0f0;
}

.product-price {
    font-size: 1.4rem;
    font-weight: 800;
    color: #050505;
}

.btn-primary {
    background: #667eea;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    font-weight: 600;
    transition: all 0.2s ease;
    white-space: nowrap;
}

.btn-primary:hover {
    background: #5568d3;
    transform: scale(1.02);
}

.slide-panel {
    min-height: 380px;
    border-radius: 12px;
    padding: 2rem;
    color: #fff;
}

.slide-content h2 {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
}

.slide-content p {
    margin: 0;
    font-size: 1.05rem;
}

.slide-one {
    background: linear-gradient(135deg, #d89b00 0%, #f4c542 100%);
}

.slide-two {
    background: linear-gradient(135deg, #d96a3e 0%, #f08a5d 100%);
}

.slide-three {
    background: linear-gradient(135deg, #8f2748 0%, #b83b5e 100%);
}

@media (max-width: 768px) {
    .carousel-item {
        min-height: 300px;
    }

    .carousel-item img {
        height: 300px;
    }

    .carousel-control-prev,
    .carousel-control-next {
        width: 40px;
        height: 40px;
        left: 10px;
        right: 10px;
    }

    .carousel-indicators button {
        width: 10px;
        height: 10px;
        margin: 0 4px;
    }

    .slide-panel {
        min-height: 260px;
        padding: 1.25rem;
    }

    .slide-content h2 {
        font-size: 1.5rem;
    }

    .section-title {
        font-size: 1.5rem;
    }

    .product-image {
        height: 200px;
    }

    .card-title {
        font-size: 1rem;
    }
}
</style>
