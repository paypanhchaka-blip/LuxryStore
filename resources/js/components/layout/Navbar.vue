<template>


    <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
            <a class="navbar-brand" href="#">Navbar</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <a class="nav-link active" aria-current="page" href="#">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Link</a>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                            aria-expanded="false">
                            Dropdown
                        </a>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="#">Action</a></li>
                            <li><a class="dropdown-item" href="#">Another action</a></li>
                            <li>
                                <hr class="dropdown-divider">
                            </li>
                            <li><a class="dropdown-item" href="#">Something else here</a></li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link disabled" aria-disabled="true">Disabled</a>
                    </li>
                </ul>
                <form class="d-flex" role="search">
                    <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                    <button class="btn btn-outline-success" type="submit">Search</button>
                </form>
            </div>
        </div>
    </nav>


</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// State
const mobileMenuOpen = ref(false)
const showAccountMenu = ref(false)
const searchQuery = ref('')

// Mock values - replace with actual store/composables
const isAuthenticated = ref(false)
const cartCount = ref(0)

// Methods
const closeMobileMenu = () => {
    mobileMenuOpen.value = false
}

const toggleMobileMenu = () => {
    mobileMenuOpen.value = !mobileMenuOpen.value
    if (mobileMenuOpen.value) {
        showAccountMenu.value = false
    }
}

const toggleAccountMenu = () => {
    showAccountMenu.value = !showAccountMenu.value
    if (showAccountMenu.value) {
        mobileMenuOpen.value = false
    }
}

const handleSearch = () => {
    if (searchQuery.value.trim()) {
        router.push({
            name: 'products',
            query: { search: searchQuery.value }
        })
        searchQuery.value = ''
        closeMobileMenu()
    }
}

const logout = () => {
    showAccountMenu.value = false
    // Add logout logic here
    console.log('User logged out')
}

// Close menus when clicking outside
const closeMenus = () => {
    mobileMenuOpen.value = false
    showAccountMenu.value = false
}

// Watch for route changes
watch(() => router.currentRoute.value.path, () => {
    closeMenus()
})
</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.navbar {
    background-color: #ffffff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    position: sticky;
    top: 0;
    z-index: 999;
}

/* Top Bar */
.navbar-top {
    background: linear-gradient(135deg, #f5e6d3 0%, #fff5f0 100%);
    padding: 8px 0;
    font-size: 13px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.top-bar-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
}

.promo-text {
    color: #d4543a;
    font-weight: 500;
}

.top-links {
    display: flex;
    gap: 20px;
}

.top-link {
    color: #666;
    text-decoration: none;
    transition: color 0.3s ease;
}

.top-link:hover {
    color: #d4543a;
}

/* Main Navbar */
.navbar-main {
    padding: 12px 0;
    border-bottom: 1px solid #eee;
}

.navbar-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}

.container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 15px;
}

.logo-section {
    flex-shrink: 0;
}

.logo {
    display: flex;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    font-size: 24px;
    font-weight: 700;
    color: #2c2c2c;
    transition: color 0.3s ease;
}

.logo:hover {
    color: #d4543a;
}

.logo-icon {
    font-size: 28px;
}

.logo-text {
    background: linear-gradient(135deg, #d4543a 0%, #f5a623 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* Search Bar */
.search-bar {
    flex: 1;
    max-width: 500px;
    display: flex;
    background: #f5f5f5;
    border-radius: 25px;
    padding: 5px;
    align-items: center;
    transition: box-shadow 0.3s ease;
}

.search-bar:focus-within {
    box-shadow: 0 0 0 2px rgba(212, 84, 58, 0.1);
}

.search-input {
    flex: 1;
    border: none;
    background: transparent;
    padding: 8px 15px;
    font-size: 14px;
    outline: none;
}

.search-input::placeholder {
    color: #999;
}

.search-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0 15px;
    font-size: 18px;
    transition: transform 0.2s ease;
}

.search-btn:hover {
    transform: scale(1.1);
}

/* Right Section */
.navbar-right {
    display: flex;
    align-items: center;
    gap: 15px;
    flex-shrink: 0;
}

.icon-btn {
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
    position: relative;
    padding: 5px 10px;
    transition: transform 0.2s ease;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
}

.icon-btn:hover {
    transform: scale(1.1);
}

.badge {
    position: absolute;
    top: 0;
    right: 0;
    background: #d4543a;
    color: white;
    border-radius: 50%;
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 600;
}

.cart-badge {
    width: 20px;
    height: 20px;
    font-size: 11px;
}

.account-section {
    position: relative;
}

.dropdown-menu {
    position: absolute;
    top: 100%;
    right: 0;
    background: white;
    border: 1px solid #eee;
    border-radius: 8px;
    min-width: 200px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    margin-top: 8px;
    z-index: 1000;
}

.dropdown-item {
    display: block;
    width: 100%;
    padding: 12px 16px;
    text-align: left;
    text-decoration: none;
    color: #333;
    border: none;
    background: none;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;
    font-size: 14px;
}

.dropdown-item:hover {
    background-color: #f5f5f5;
    color: #d4543a;
}

.dropdown-divider {
    margin: 8px 0;
    border: none;
    border-top: 1px solid #eee;
}

.logout-btn {
    color: #d4543a;
    font-weight: 500;
}

.cart-btn {
    color: #2c2c2c;
}

/* Mobile Toggle */
.mobile-toggle {
    display: none;
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    padding: 5px;
}

/* Navigation Menu */
.navbar-menu {
    background: white;
    border-top: 1px solid #eee;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
}

.navbar-menu.open {
    max-height: 500px;
    overflow-y: auto;
}

.menu-container {
    padding: 20px 0;
}

.menu-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 40px;
}

.menu-column {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.menu-title {
    font-size: 12px;
    font-weight: 700;
    color: #999;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 10px;
}

.menu-link {
    color: #2c2c2c;
    text-decoration: none;
    padding: 8px 0;
    font-size: 14px;
    transition: color 0.2s ease;
    border-left: 2px solid transparent;
    padding-left: 10px;
}

.menu-link:hover {
    color: #d4543a;
    border-left-color: #d4543a;
}

/* Responsive Design */
@media (max-width: 1024px) {
    .menu-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 30px;
    }

    .search-bar {
        max-width: 300px;
    }

    .top-bar-content {
        gap: 10px;
    }

    .top-links {
        gap: 15px;
        font-size: 12px;
    }
}

@media (max-width: 768px) {
    .navbar-content {
        gap: 10px;
    }

    .search-bar {
        display: none;
    }

    .menu-grid {
        grid-template-columns: 1fr;
        gap: 20px;
    }

    .mobile-toggle {
        display: block;
    }

    .top-bar-content {
        justify-content: center;
        flex-direction: column;
        gap: 8px;
    }

    .top-links {
        justify-content: center;
    }

    .navbar-menu {
        max-height: 0;
    }

    .navbar-menu.open {
        max-height: 600px;
    }

    .promo-text {
        text-align: center;
    }

    .logo-text {
        display: none;
    }
}

@media (max-width: 480px) {
    .logo-icon {
        font-size: 24px;
    }

    .navbar-content {
        gap: 5px;
    }

    .navbar-right {
        gap: 10px;
    }

    .icon-btn {
        padding: 5px;
    }

    .menu-title {
        font-size: 11px;
    }

    .menu-link {
        font-size: 13px;
    }

    .top-links {
        gap: 12px;
        font-size: 11px;
    }

    .top-link {
        white-space: nowrap;
    }
}
</style>
