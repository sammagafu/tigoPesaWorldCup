<script setup>
import { ref } from 'vue'

const rewards = ref([
  { id: 1, type: 'Daily Cash', description: 'Transact during a live match and enter the 1M TZS draw', status: 'Available', bar: null },
  { id: 2, type: 'Hisense Prize', description: 'Correct score streak plus Mixx app transaction entry', status: 'Redeemed', bar: 'Kariakoo Viewing Zone' },
  { id: 3, type: 'Mexico Trip', description: 'Grand-prize entry from fantasy play and match-day Mixx usage', status: 'Locked', bar: null },
])
</script>

<template>
  <div class="container py-4 py-md-5">
    <header class="mb-5 mb-md-5">
      <h1 class="h3 fw-bold text-white mb-1">Rewards</h1>
      <p class="text-white text-opacity-80 mb-0">
        Shabikia Kibabe with Mixx. Lipa, Tuma, and make predictions during matches to unlock daily and grand-prize entries.
      </p>
    </header>

    <div class="card mb-5 overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover table-dark mb-0" aria-label="Your rewards">
          <thead>
            <tr>
              <th class="border-white border-opacity-10 px-3 py-3 small fw-semibold">Type</th>
              <th class="border-white border-opacity-10 px-3 py-3 small fw-semibold">Description</th>
              <th class="border-white border-opacity-10 px-3 py-3 small fw-semibold">Status</th>
              <th class="border-white border-opacity-10 px-3 py-3 small fw-semibold">Activated at</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in rewards" :key="r.id">
              <td class="px-3 py-3 small fw-medium text-white">{{ r.type }}</td>
              <td class="px-3 py-3 small text-white text-opacity-85">{{ r.description }}</td>
              <td class="px-3 py-3">
                <span
                  class="badge px-2 py-1 small"
                  :class="r.status === 'Redeemed' ? 'bg-dark text-white' : r.status === 'Locked' ? 'bg-secondary text-white' : 'bg-danger text-dark'"
                >
                  {{ r.status }}
                </span>
              </td>
              <td class="px-3 py-3 small text-white text-opacity-85">{{ r.bar || '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card border border-white border-opacity-10">
      <div class="card-body p-4 p-md-5">
        <h2 class="h6 fw-bold text-white mb-4">How to win</h2>
        <ol class="text-white text-opacity-85 small mb-0 ps-3">
          <li class="mb-2">Download and open Mixx Super App before kickoff.</li>
          <li class="mb-2">Use Mixx to Lipa or Tuma during a match moment.</li>
          <li class="mb-2">Make your score and Man of the Match predictions in the fantasy app.</li>
          <li>Instant and daily winners are announced through the app and activation venues.</li>
        </ol>
      </div>
    </div>
  </div>
</template>
