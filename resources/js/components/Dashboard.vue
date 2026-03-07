<template>
  <Navbar />
  <br>
    <main>
    <div class="container">
      <div class="row">
        <div class="col-md-6 offset-md-3">
          <div class="card shadow-sm">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">Dashboard</h5>
            </div>
            <div class="card-body">
              <h5 class="card-title">Welcome, {{ auth.user?.name || 'User' }}</h5>
              <p class="card-text">
                <strong>Email:</strong> {{ auth.user?.email }}
              </p>
              <button 
                @click="handleLogout" 
                :disabled="loading"
                class="btn btn-danger w-100"
              >
                <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                {{ loading ? 'Logging out...' : 'Logout' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </main>
    
  </template>
  


<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import Navbar from '@/components/layout/Navbar.vue';



const router = useRouter();
const auth = useAuthStore();
const loading = ref(false);

async function handleLogout() {
  loading.value = true;
  try {
    await auth.logout();
    router.push('/login');
  } catch (error) {
    alert('Logout failed.');
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.container {
  min-height: 80vh;
}
</style>