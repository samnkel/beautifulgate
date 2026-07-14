<template>
  <div class="min-h-screen flex flex-col bg-gray-50">

    <!-- ================= NAVBAR ================= -->
    <nav class="bg-teal-900 text-white shadow-lg sticky top-0 z-50">
      <div class="container mx-auto px-6 py-4 flex justify-between items-center">

        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-3">
          <img
            src="@/assets/download.jpg"
            alt="Beautiful Gate SA"
            class="h-12 w-auto rounded-lg"
          />

          <span class="text-2xl font-bold hidden md:block">
            Beautiful Gate SA
          </span>
        </router-link>

        <!-- Navigation -->
        <div class="flex items-center gap-2">

          <router-link
            to="/"
            class="nav-link"
          >
            Home
          </router-link>

          <router-link
            to="/about"
            class="nav-link"
          >
            About
          </router-link>

          <router-link
            to="/programs"
            class="nav-link"
          >
            Programs
          </router-link>

          <router-link
            to="/donate"
            class="nav-link"
          >
            Donate
          </router-link>

          <router-link
            to="/contact"
            class="contact-btn"
          >
            Contact Us
          </router-link>

        </div>

      </div>
    </nav>

    <!-- ================= PAGE CONTENT ================= -->

    <main class="flex-grow">
      <router-view />
    </main>

    <!-- ================= FOOTER ================= -->

    <footer class="bg-gradient-to-r from-teal-900 to-orange-600 text-white">

      <div
        class="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4"
      >

        <div class="text-center md:text-left">

          <h3 class="text-xl font-bold">
            Beautiful Gate South Africa
          </h3>

          <p class="text-sm opacity-90 mt-2">
            Empowering Families • Building Communities • Transforming Lives
          </p>

        </div>

        <div class="flex items-center gap-3">

          <span class="text-sm">
            Designed by
          </span>

          <img
            src="@/assets/2ec08094-17b2-459f-ac4b-62fd69ee28a0.png"
            alt="BlueBrains Technologies"
            class="h-10 rounded"
          />

        </div>

      </div>

      <div class="border-t border-white/20 py-4 text-center text-sm">
        © 2026 Beautiful Gate South Africa. All Rights Reserved.
      </div>

    </footer>

  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>

/* ===========================
   NORMAL NAV LINKS
=========================== */

.nav-link{
    padding:10px 18px;
    border-radius:8px;
    transition:all .3s ease;
    font-weight:500;
}

/* Hover */

.nav-link:hover{
    background:#f97316;
    color:white;
}

/* Active Page */

.router-link-active.nav-link{
    background:#f97316;
    color:white;
    font-weight:600;
}

/* ===========================
   CONTACT BUTTON
=========================== */

.contact-btn{

    background:#f97316;
    color:white;

    padding:10px 22px;

    border-radius:9999px;

    font-weight:600;

    transition:all .3s ease;

    box-shadow:0 6px 15px rgba(0,0,0,.15);

}

/* Hover */

.contact-btn:hover{

    background:#ea580c;

    transform:translateY(-2px);

    box-shadow:0 10px 20px rgba(0,0,0,.25);

}

/* Active */

.router-link-active.contact-btn{

    background:white;

    color:#115e59;

}

/* Remove underline */

a{
    text-decoration:none;
}

</style>