<template>
  <div class="home-page">
    <!-- Carousel -->
    <div class="carousel-container">
      <div class="carousel-slide" :style="{ backgroundImage: `url(${currentImage})` }">
        <div class="carousel-overlay">
          <h1 class="text-4xl font-bold mb-4">Protecting Children, Empowering Families</h1>
          <p class="text-lg mb-6">Serving Philippi for over 30 years with love and dignity.</p>
          <router-link to="/programs" class="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold">
            Explore Programs
          </router-link>
        </div>
      </div>
      <button class="carousel-btn prev" @click="prevSlide">&#10094;</button>
      <button class="carousel-btn next" @click="nextSlide">&#10095;</button>
      <div class="carousel-dots">
        <span 
          v-for="(dot, index) in images" 
          :key="index" 
          class="dot" 
          :class="{ active: currentIndex === index }"
          @click="currentIndex = index"
        ></span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import img1 from '@/assets/515496157_10161418346998388_4414972121381071948_n.jpg'
import img2 from '@/assets/672304985_1533841438787547_1755212410311995522_n.jpg'
import img3 from '@/assets/673535880_1529443519227339_4312980971866072218_n.jpg'

const images = ref([
  img1,
  img2,
  img3,
])

const currentIndex = ref(0)

const currentImage = computed(() => images.value[currentIndex.value])

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % images.value.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + images.value.length) % images.value.length
}

let interval: ReturnType<typeof setInterval>

onMounted(() => {
  interval = setInterval(nextSlide, 5000)
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>

<style scoped>
.carousel-container {
  position: relative;
  width: 100%;
  height: 80vh;
  min-height: 600px;
  overflow: hidden;
}

.carousel-slide {
  width: 100%;
  height: 100%;
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-image 0.5s ease-in-out;
}

.carousel-overlay {
  background: rgba(0, 0, 0, 0.65);
  padding: 3rem;
  border-radius: 1rem;
  text-align: center;
  color: white;
  max-width: 800px;
}

.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.25);
  border: none;
  color: white;
  font-size: 2.5rem;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  cursor: pointer;
  transition: 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.carousel-btn:hover {
  background: rgba(255, 255, 255, 0.5);
}

.prev {
  left: 2rem;
}

.next {
  right: 2rem;
}

.carousel-dots {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 1rem;
}

.dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: 0.3s;
  border: 2px solid white;
}

.dot.active {
  background: #f97316;
  border-color: #f97316;
  transform: scale(1.2);
}

.dot:hover {
  background: rgba(255, 255, 255, 0.8);
}

@media (max-width: 768px) {
  .carousel-container {
    height: 60vh;
    min-height: 400px;
  }
  
  .carousel-overlay {
    padding: 1.5rem;
    margin: 1rem;
  }
  
  .carousel-btn {
    width: 40px;
    height: 40px;
    font-size: 1.5rem;
  }
  
  .dot {
    width: 12px;
    height: 12px;
  }
}
</style>
