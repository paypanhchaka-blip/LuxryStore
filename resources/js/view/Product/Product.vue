<template>
    <Navbar :authStore="authStore" />

</template>
<script setup>
import { useAuthStore } from '@/stores/auth'
import Navbar from '../../components/layout/Navbar.vue'

const authStore = useAuthStore()


</script>
<style scoped>
</style>
