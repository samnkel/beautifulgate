<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navbar -->
    <nav class="bg-teal-900 text-white px-6 py-4 flex justify-between items-center">
      <router-link to="/" class="flex items-center gap-3">
        <img src="@/assets/download.jpg" alt="Beautiful Gate SA Logo" class="h-12 w-auto rounded-lg" />
        <span class="text-xl font-bold hidden sm:inline">Beautiful Gate SA</span>
      </router-link>
      <div class="space-x-4">
        <router-link to="/" class="hover:text-orange-400">Home</router-link>
        <router-link to="/about" class="hover:text-orange-400">About</router-link>
        <router-link to="/programs" class="hover:text-orange-400">Programs</router-link>
        <router-link to="/blog" class="hover:text-orange-400">Blog</router-link>
        <router-link to="/donate" class="hover:text-orange-400">Donate</router-link>
        <router-link to="/contact" class="hover:text-orange-400">Contact</router-link>
      </div>
    </nav>

    <!-- Page Content -->
    <router-view class="flex-grow" />

<!-- Footer -->
    <footer class="bg-gradient-to-r from-teal-900 to-orange-600 text-white py-6">
      <div class="container mx-auto px-4">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; 2026 Beautiful Gate South Africa | Empowering Families, Building Communities</p>
          <div class="flex items-center gap-2">
            <span class="text-sm">Designed by</span>
            <img src="@/assets/2ec08094-17b2-459f-ac4b-62fd69ee28a0.png" alt="BlueBrain Technologies" class="h-8 w-auto rounded">
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>
