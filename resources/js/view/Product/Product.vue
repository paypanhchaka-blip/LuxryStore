<template>
    <Navbar />
    <div class="container my-5">
        <main>
            <h2 class="mb-4">Our Products</h2>
            <div class="row g-4">
                <div class="col-lg-3 col-md-6">
                    <div class="card h-100">
                        <img src="https://via.placeholder.com/300x200/FFD700/FFFFFF?text=Product+1" class="card-img-top" alt="Product 1">
                        <div class="card-body">
                            <h5 class="card-title">Product 1</h5>
                            <p class="card-text">High quality product with amazing features and excellent performance.</p>
                            <a href="#" class="btn btn-primary">View Details</a>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6">
                    <div class="card h-100">
                        <img src="https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=Product+2" class="card-img-top" alt="Product 2">
                        <div class="card-body">
                            <h5 class="card-title">Product 2</h5>
                            <p class="card-text">Premium quality with modern design and outstanding durability.</p>
                            <a href="#" class="btn btn-primary">View Details</a>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6">
                    <div class="card h-100">
                        <img src="https://via.placeholder.com/300x200/4ECDC4/FFFFFF?text=Product+3" class="card-img-top" alt="Product 3">
                        <div class="card-body">
                            <h5 class="card-title">Product 3</h5>
                            <p class="card-text">Innovative solution for modern needs with cutting-edge technology.</p>
                            <a href="#" class="btn btn-primary">View Details</a>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6">
                    <div class="card h-100">
                        <img src="https://via.placeholder.com/300x200/95E1D3/FFFFFF?text=Product+4" class="card-img-top" alt="Product 4">
                        <div class="card-body">
                            <h5 class="card-title">Product 4</h5>
                            <p class="card-text">Best value choice with reliable performance and great features.</p>
                            <a href="#" class="btn btn-primary">View Details</a>
                        </div>
                    </div>
                </div>
            </div>

        </main>
    </div>
</template>

<script setup>
import Navbar from '@/components/layout/Navbar.vue';

</script>

<style scoped>


h1 {
    color: #2f2414;
    margin-bottom: 1rem;
}
</style>
