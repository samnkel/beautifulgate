s
<template>
  <div class="donate-page">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1>Support Our Mission</h1>
        <p>Your generosity helps us empower communities and change lives</p>
      </div>
    </section>

    <!-- Donation Options -->
    <section class="donation-options">
      <h2>Make a Difference Today</h2>
      <div class="options-grid">
        <div class="option-card" v-for="option in donationOptions" :key="option.amount">
          <div class="amount">{{ option.amount }}</div>
          <p class="description">{{ option.description }}</p>
          <button class="donate-btn" @click="handleConnect(option.amount)">Connect Now</button>
        </div>
      </div>
    </section>

    <!-- Bank Details -->
    <section class="bank-details">
      <h2>Bank Transfer Details</h2>
      <div class="details-card">
        <p><strong>Bank Name:</strong> First National Bank</p>
        <p><strong>Account Name:</strong> Beautiful Gate South Africa</p>
        <p><strong>Account Number:</strong> 1234567890</p>
        <p><strong>Branch Code:</strong> 250655</p>
        <p><strong>Reference:</strong> Your Name + Donation</p>
      </div>
    </section>

    <!-- Other Ways to Donate -->
    <section class="other-ways">
      <h2>Other Ways to Support</h2>
      <div class="ways-grid">
        <div class="way-card" v-for="way in supportWays" :key="way.title">
          <div class="icon">{{ way.icon }}</div>
          <h3>{{ way.title }}</h3>
          <p>{{ way.description }}</p>
        </div>
      </div>
    </section>

    <!-- Volunteer Section -->
    <section class="volunteer-section">
      <h2>Donate Your Time</h2>
      <p>Beyond financial support, we welcome volunteers to join our programs</p>
      <button class="volunteer-btn">Join as Volunteer</button>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const donationOptions = ref([
  { amount: 'R100', description: 'Provides school supplies for one child' },
  { amount: 'R250', description: 'Funds healthcare checkup for a family' },
  { amount: 'R500', description: 'Supports after-school tutoring program' },
  { amount: 'R1000', description: 'Sponsors a child for a month' },
])

const supportWays = ref([
  { 
    icon: '🎁', 
    title: 'Corporate Partnerships', 
    description: 'Partner with us to make a larger impact in communities' 
  },
  { 
    icon: '🏠', 
    title: 'Host Fundraising Event', 
    description: 'Organize a fundraiser in your community or workplace' 
  },
  { 
    icon: '📢', 
    title: 'Spread the Word', 
    description: 'Share our mission on social media and with friends' 
  },
  { 
    icon: '💼', 
    title: 'Skills Volunteer', 
    description: 'Offer your professional skills to support our programs' 
  },
])

const router = useRouter()

const handleConnect = (amount: string) => {
  router.push(`/checkout?type=donate&amount=${encodeURIComponent(amount)}`)
}
</script>

<style scoped>
.donate-page {
  min-height: 100vh;
  background: #f8fafc;
}

/* Hero */
.hero {
   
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
  font-size: 1.2rem;
}

/* Donation Options */
.donation-options {
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.donation-options h2 {
  text-align: center;
  color: #0d1b2a;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.options-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.option-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  border: 2px solid #e2e8f0;
  transition: 0.3s;
}

.option-card:hover {
  border-color: #1e88e5;
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.amount {
  font-size: 2rem;
  font-weight: bold;
  color: #0d1b2a;
  margin-bottom: 0.5rem;
}

.description {
  color: #64748b;
  margin-bottom: 1rem;
}

.donate-btn {
  background: #f97316;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
  width: 100%;
}

.donate-btn:hover {
  background: #ea580c;
}

/* Bank Details */
.bank-details {
  padding: 4rem 2rem;
  background: white;
}

.bank-details h2 {
  text-align: center;
  color: #0d1b2a;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.details-card {
  max-width: 600px;
  margin: 0 auto;
  background: #f8fafc;
  padding: 2rem;
  border-radius: 12px;
  border-left: 4px solid #1e88e5;
}

.details-card p {
  margin: 0.75rem 0;
  font-size: 1.1rem;
  color: #334155;
}

/* Other Ways */
.other-ways {
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.other-ways h2 {
  text-align: center;
  color: #0d1b2a;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.ways-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.way-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  border: 1px solid #e2e8f0;
  transition: 0.3s;
}

.way-card:hover {
  border-color: #f97316;
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.way-card h3 {
  color: #0d1b2a;
  margin-bottom: 0.5rem;
}

.way-card p {
  color: #64748b;
}

/* Volunteer */
.volunteer-section {
  background: linear-gradient(135deg, #0d1b2a, #334155);
  color: white;
  text-align: center;
  padding: 4rem 2rem;
}

.volunteer-section h2 {
  margin-bottom: 1rem;
}

.volunteer-section p {
  color: #cbd5f5;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.volunteer-btn {
  background: #f97316;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: 0.3s;
}

.volunteer-btn:hover {
  background: #ea580c;
}
</style>
