<template>
    <nav class="shop-navbar">
        <div class="container-fluid navbar-shell">
            <div class="utility-row">
                <div class="utility-left">
                    <button class="plain-action" type="button">
                        English
                        <span class="chevron">v</span>
                    </button>
                    <a href="#" class="plain-link">Stores</a>
                    <a href="#" class="plain-link">Customer Care</a>
                </div>

                <RouterLink class="brand-link" to="/">
                    <img :src="logoUrl" alt="MyShop logo" width="54" height="54" class="brand-logo">
                    <span class="brand-name">JURX SHOP</span>
                </RouterLink>

                <div class="utility-right">
                    <template v-if="!authStore.isLoggedIn">
                        <RouterLink to="/login" class="sign-in-link">Sign in</RouterLink>
                        <RouterLink to="/register" class="sign-up-link">Join</RouterLink>
                    </template>
                    <template v-else>
                        <span class="user-greeting">Hi, {{ authStore.user?.name || 'User' }}</span>
                        <button @click="handleLogout" class="logout-link" type="button">Logout</button>
                    </template>
                </div>
            </div>

            <div class="nav-row navbar navbar-expand-lg">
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
                    <ul class="navbar-nav nav-links">
                        <li class="nav-item">
                            <RouterLink class="nav-link" :class="{ active: route.path === '/' }" to="/">Home </RouterLink>
                        </li>
                        <li class="nav-item">
                            <RouterLink class="nav-link" :class="{ active: route.path === '/product' }" to="/product">Product</RouterLink>
                        </li>
                        <li class="nav-item">
                            <RouterLink class="nav-link" :class="{ active: route.path === '/about' }" to="/about">About Us</RouterLink>
                        </li>
                        <li class="nav-item">
                            <RouterLink class="nav-link" :class="{ active: route.path === '/contact' }" to="/contact">Contact Us</RouterLink>
                        </li>
                    </ul>

                    <form class="search-box" role="search" @submit.prevent>
                        <input type="search" placeholder="Search entire store here..." aria-label="Search">
                        <button type="submit" aria-label="Search">Search</button>
                    </form>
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
    background: #ffffff;
    border-top: 2px solid #b6d6ea;
    border-bottom: 1px solid #e6e6e6;
    box-shadow: 0 10px 28px rgba(8, 8, 8, 0.08);
    position: sticky;
    top: 0;
    z-index: 1000;
}

.navbar-shell {
    max-width: 1500px;
    padding: 0.6rem 1.6rem 0.8rem;
}

.utility-row {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 1rem;
    margin-bottom: 0.6rem;
}

.utility-left,
.utility-right {
    display: flex;
    align-items: center;
    gap: 1.25rem;
}

.utility-right {
    justify-content: flex-end;
}

.plain-action,
.plain-link,
.sign-in-link,
.sign-up-link,
.logout-link {
    border: 0;
    background: transparent;
    color: #191919;
    text-decoration: none;
    font-size: 0.98rem;
    font-weight: 500;
    line-height: 1;
    padding: 0;
}

.plain-action {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    cursor: pointer;
}

.chevron {
    font-size: 0.72rem;
}

.brand-link {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    color: #050505;
    text-decoration: none;
}

.brand-logo {
    width: 44px;
    height: 44px;
    object-fit: contain;
}

.brand-name {
    letter-spacing: 0.07em;
    font-size: clamp(1.15rem, 1.8vw, 2rem);
    font-weight: 800;
}

.user-greeting {
    font-weight: 600;
    font-size: 0.95rem;
    color: #202020;
}

.nav-row {
    align-items: center;
    border-top: 1px solid #f0f0f0;
    padding-top: 0.55rem;
}

.nav-links {
    display: flex;
    gap: 0.8rem;
    margin-right: auto;
}

.nav-link {
    font-weight: 700;
    font-size: 1rem;
    color: #1a1a1a;
    padding: 0.35rem 0.45rem;
}

.nav-link:hover,
.nav-link.active {
    color: #000000;
    text-decoration: underline;
    text-underline-offset: 0.25rem;
}

.search-box {
    width: min(360px, 100%);
    display: grid;
    grid-template-columns: 1fr auto;
    border: 1px solid #9f9f9f;
    height: 42px;
}

.search-box input {
    border: 0;
    padding: 0 0.85rem;
    font-size: 0.98rem;
    outline: none;
}

.search-box button {
    border: 0;
    border-left: 1px solid #9f9f9f;
    background: #ffffff;
    width: 80px;
    font-weight: 600;
    cursor: pointer;
}

@media (max-width: 1199px) {
    .nav-links {
        gap: 0.45rem;
    }

    .nav-link {
        font-size: 0.92rem;
    }
}

@media (max-width: 991px) {
    .utility-row {
        grid-template-columns: 1fr;
        justify-items: center;
        gap: 0.8rem;
    }

    .utility-left,
    .utility-right {
        justify-content: center;
        flex-wrap: wrap;
        gap: 0.9rem;
    }

    .nav-row {
        padding-top: 0.3rem;
    }

    .nav-links {
        margin: 0.7rem 0;
        width: 100%;
    }

    .search-box {
        width: 100%;
        margin-bottom: 0.4rem;
    }

    .navbar-toggler {
        margin-left: auto;
    }
}

@media (max-width: 576px) {
    .navbar-shell {
        padding: 0.6rem 0.8rem 0.75rem;
    }

    .utility-left,
    .utility-right {
        font-size: 0.9rem;
    }

    .brand-name {
        font-size: 1.05rem;
        letter-spacing: 0.04em;
    }

    .brand-logo {
        width: 34px;
        height: 34px;
    }

    .plain-link:nth-of-type(2) {
        display: none;
    }
}
</style>
