<template>
  <div class="checkout-page min-h-screen bg-gradient-to-br from-orange-50 to-teal-50 py-12 px-4">
    <div class="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-teal-900 mb-2">Complete Your Connection</h1>
        <p class="text-gray-600">{{ type === 'donate' ? 'Secure donation checkout' : 'Program enrollment payment' }}</p>
      </div>

      <!-- Summary -->
      <div class="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-lg mb-6">
        <h3 class="font-semibold text-teal-900 mb-2">Summary</h3>
        <div class="space-y-2">
          <p><span class="font-medium">Type:</span> {{ typeLabel }}</p>
          <p v-if="amount"><span class="font-medium">Amount:</span> {{ amount }}</p>
          <p v-if="program"><span class="font-medium">Program:</span> {{ program }}</p>
        </div>
      </div>

      <!-- Form -->
      <form @submit.prevent="processPayment" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input v-model="form.name" type="text" required class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input v-model="form.email" type="email" required class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500" />
        </div>

        <div v-if="type === 'donate'">
          <label class="block text-sm font-medium text-gray-700 mb-2">Donation Amount</label>
          <input v-model="form.amount" type="number" min="10" step="10" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500" />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
            <label class="flex items-center p-3 border-2 border-gray-200 rounded-lg hover:border-teal-400 cursor-pointer">
              <input type="radio" v-model="form.paymentMethod" value="payfast" class="mr-3" />
              <span>PayFast 💳</span>
            </label>
            <label class="flex items-center p-3 border-2 border-gray-200 rounded-lg hover:border-teal-400 cursor-pointer">
              <input type="radio" v-model="form.paymentMethod" value="snapscan" class="mr-3" />
              <span>SnapScan 📱</span>
            </label>
            <label class="flex items-center p-3 border-2 border-gray-200 rounded-lg hover:border-teal-400 cursor-pointer">
              <input type="radio" v-model="form.paymentMethod" value="bank" class="mr-3" />
              <span>Bank EFT</span>
            </label>
          </div>
        </div>

        <button type="submit" :disabled="processing" class="w-full bg-gradient-to-r from-teal-600 to-orange-500 hover:from-teal-700 hover:to-orange-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
          {{ processing ? 'Processing...' : 'Complete Payment & Connect' }}
        </button>
      </form>

      <!-- Success/Error Messages -->
      <div v-if="successMessage" class="mt-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
        {{ successMessage }}
      </div>
      <div v-if="errorMessage" class="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
        {{ errorMessage }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { RouteLocationNormalizedLoaded } from 'vue-router'

const route = useRoute()
const router = useRouter()

const type = ref<'donate' | 'program'>('donate')
const amount = ref<string>('')
const program = ref<string>('')

const typeLabel = computed(() => type.value === 'donate' ? 'Donation' : 'Program Enrollment')

onMounted(() => {
  const queryType = (route.query.type as string)?.toLowerCase()
  if (queryType === 'program') {
    type.value = 'program'
    program.value = route.query.program as string || ''
  } else {
    type.value = 'donate'
    amount.value = route.query.amount as string || ''
  }
})

const form = ref({
  name: '',
  email: '',
  amount: '',
  paymentMethod: 'payfast'
})

const processing = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const processPayment = async () => {
  processing.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Simulate success
    successMessage.value = `Thank you, ${form.value.name}! Your ${type.value} connection has been processed successfully via ${form.value.paymentMethod}. Welcome to the Beautiful Gate family!`
    
    // Reset form after 5s
    setTimeout(() => {
      router.push('/donate')
    }, 5000)
  } catch (error) {
    errorMessage.value = 'Payment processing failed. Please try again.'
  } finally {
    processing.value = false
  }
}
</script>

<style scoped>
.checkout-page {
  /* Full viewport height with gradient */
}

.max-w-2xl {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
}
</style>
