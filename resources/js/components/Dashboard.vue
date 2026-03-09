<template>
  <Navbar />
  <br>
    <main>
      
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