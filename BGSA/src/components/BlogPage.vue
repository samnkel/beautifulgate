<template>
  <div class="blog-page">
    <!-- HERO -->
    <section class="hero">
      <h1>Community Blog</h1>
      <p>Stories, updates, and impact from Beautiful Gate South Africa</p>
    </section>

    <!-- FILTERS -->
    <div class="filters">
      <button
        v-for="cat in categories"
        :key="cat"
        :class="{ active: activeCategory === cat }"
        @click="activeCategory = cat"
      >
        {{ cat }}
      </button>
    </div>

    <!-- BLOG GRID -->
    <div class="blog-grid">
      <div
        v-for="post in filteredPosts"
        :key="post.title"
        class="blog-card"
      >
        <span class="category">{{ post.category }}</span>
        <h2>{{ post.title }}</h2>
        <p>{{ post.excerpt }}</p>
        <button class="read-btn">Read More</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue"

const posts = ref([
  {
    title: "Empowering Communities Through Care",
    excerpt:
      "Supporting children and families through education and healthcare programs.",
    category: "Community",
  },
  {
    title: "Youth Development Initiatives",
    excerpt:
      "Helping young people unlock their potential with mentorship and training.",
    category: "Youth",
  },
  {
    title: "Healthcare Outreach Impact",
    excerpt:
      "Improving access to healthcare services in underserved areas.",
    category: "Health",
  },
])

const categories = ["All", "Community", "Youth", "Health"]
const activeCategory = ref("All")

const filteredPosts = computed(() => {
  if (activeCategory.value === "All") return posts.value
  return posts.value.filter((p) => p.category === activeCategory.value)
})
</script>

<style scoped>
.blog-page {
  min-height: 100vh;
  background: #f8fafc;
}

/* HERO */
.hero {
  background: linear-gradient(135deg, #0d1b2a, #1e88e5);
  color: white;
  text-align: center;
  padding: 5rem 1rem;
}

.hero h1 {
  font-size: 2.8rem;
  margin-bottom: 1rem;
}

.hero p {
  color: #cbd5f5;
}

/* FILTERS */
.filters {
  display: flex;
  justify-content: center;
  gap: 10px;
  padding: 2rem;
}

.filters button {
  padding: 0.5rem 1.2rem;
  border-radius: 20px;
  border: none;
  background: white;
  color: #1e88e5;
  cursor: pointer;
  transition: 0.3s;
}

.filters button.active {
  background: #1e88e5;
  color: white;
}

/* GRID */
.blog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  padding: 2rem;
}

/* CARD */
.blog-card {
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  transition: 0.3s;
}

.blog-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.category {
  color: #1e88e5;
  font-weight: 600;
  font-size: 0.85rem;
}

.read-btn {
  margin-top: 1rem;
  background: #1e88e5;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
}
</style>
