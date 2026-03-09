<template>
    <nav class="navbar navbar-expand-lg shop-navbar">
        <div class="container-fluid navbar-shell">
            <RouterLink class="navbar-brand brand-link" to="/">
                <img :src="logoUrl" alt="MyShop logo" width="90" height="60" class="brand-logo">
                <span class="brand-name">Jurx Shop</span>
            </RouterLink>

            <button
                class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav mx-auto mb-2 mb-lg-0 nav-links">
                    <li class="nav-item">
                        <RouterLink class="nav-link" :class="{ active: route.path === '/' }" to="/">Home</RouterLink>
                    </li>
                    <li class="nav-item"><a class="nav-link" href="/">Products</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">About Us</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">Contact</a></li>
                </ul>

                <div class="d-flex align-items-center gap-2 auth-actions">
                    <template v-if="!authStore.isLoggedIn">
                        <RouterLink to="/login" class="btn btn-outline-dark btn-sm rounded-pill px-3">Login</RouterLink>
                        <RouterLink to="/register" class="btn btn-warning btn-sm rounded-pill px-3 fw-semibold">Sign Up</RouterLink>
                    </template>
                    <template v-else>
                        <span class="user-greeting text-dark me-2 d-none d-lg-inline">Hi, {{ authStore.user?.name || 'User' }}</span>
                        <button @click="handleLogout" class="btn btn-danger btn-sm rounded-pill px-3 fw-semibold">
                            <span class="d-none d-sm-inline">Logout</span>
                            <span class="d-inline d-sm-none">🚪</span>
                        </button>
                    </template>
                </div>
            </div>
        </div>
    </nav>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const logoUrl = `${import.meta.env.BASE_URL}image/logo.jpg`

const handleLogout = async () => {
    await authStore.logout()
    router.push('/login')
}
</script>

<style scoped>
.shop-navbar {
    background: linear-gradient(135deg, #fffdf8 0%, #fff6e8 100%);
    border-bottom: 1px solid #f0e3c6;
    box-shadow: 0 8px 24px rgba(63, 45, 11, 0.08);
    position: sticky;
    top: 0;
    z-index: 1000;
}

.navbar-shell {
    padding-top: 0.45rem;
    padding-bottom: 0.45rem;
}

.brand-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    text-decoration: none;
}

.brand-logo {
    object-fit: contain;
    transition: transform 0.2s ease;
}

.brand-link:hover .brand-logo {
    transform: translateY(-1px);
}

.brand-name {
    font-size: 1.3rem;
    font-weight: 800;
    letter-spacing: 0.02em;
    color: #2f2414;
}

.nav-links {
    gap: 0.5rem;
}

.nav-link {
    color: #5c4a2f;
    font-weight: 600;
    border-radius: 999px;
    padding: 0.45rem 0.9rem;
    transition: all 0.2s ease;
}

.nav-link:hover {
    color: #2f2414;
    background-color: rgba(206, 166, 82, 0.18);
}

.nav-link.active {
    color: #2f2414;
    background-color: rgba(255, 191, 63, 0.32);
}

.auth-actions .btn {
    white-space: nowrap;
}

.user-greeting {
    font-weight: 600;
    font-size: 0.9rem;
}

@media (max-width: 991px) {
    .brand-name {
        font-size: 1.1rem;
    }

    .nav-links {
        margin-top: 0.75rem;
        margin-bottom: 0.75rem;
        gap: 0.35rem;
    }

    .auth-actions {
        padding-bottom: 0.5rem;
    }
}

@media (max-width: 576px) {
    .brand-name {
        display: none;
    }

    .brand-logo {
        width: 72px;
        height: 48px;
    }

    .auth-actions {
        width: 100%;
    }

    .auth-actions .btn {
        flex: 1;
    }
}
</style>
