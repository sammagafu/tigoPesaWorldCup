<script setup>
import { computed, ref } from 'vue'
import { useSquadStore } from '@/stores/squad'
import { useUserStore } from '@/stores/user'
import TeamDisplayView from '@/components/TeamDisplayView.vue'
import { currentGameweek } from '@/data/fixtures'
import kitImage from '@/assets/images/mix-kit.svg'

const squad = useSquadStore()
const user = useUserStore()

const selectedGw = ref(currentGameweek)
const totalPlayers = 12937745
const overallRank = 5828287

const overallPoints = computed(() =>
  squad.picks.length ? squad.totalPoints : user.totalPoints
)
const gameweekPoints = computed(() =>
  squad.picks.length ? squad.gameweekPoints : 0
)

function prevGameweek() {
  if (selectedGw.value > 1) selectedGw.value--
}
function nextGameweek() {
  if (selectedGw.value < 38) selectedGw.value++
}
</script>

<template>
  <div class="container py-4 py-md-5">
    <div class="row g-4">
      <!-- Sidebar: Points & Rankings, Fan League, My Leagues -->
      <aside class="col-12 col-lg-4 col-xl-3">
        <div class="card mb-4">
          <div class="card-body">
            <div class="d-flex align-items-center gap-2 mb-2">
              <div class="rounded bg-primary bg-opacity-25 d-flex align-items-center justify-content-center p-2">
                <svg class="text-white" style="width: 20px; height: 20px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              </div>
              <span class="fw-semibold text-white">My Team</span>
            </div>
            <p class="small text-white text-opacity-80 mb-0">Points &amp; results</p>
          </div>
        </div>

        <div class="card mb-4">
          <div class="card-header bg-transparent border-white border-opacity-10 d-flex justify-content-between align-items-center py-3">
            <h2 class="h6 fw-semibold text-white mb-0">Points &amp; Rankings</h2>
            <router-link to="/squad" class="small text-white text-decoration-none">Gameweek History &gt;</router-link>
          </div>
          <div class="card-body small">
            <div class="mb-2"><span class="text-white text-opacity-70">Overall points:</span> <strong class="text-white">{{ overallPoints.toLocaleString() }}</strong></div>
            <div class="mb-2"><span class="text-white text-opacity-70">Overall rank:</span> <strong class="text-white">{{ overallRank.toLocaleString() }}</strong></div>
            <div class="mb-2"><span class="text-white text-opacity-70">Total players:</span> <strong class="text-white">{{ totalPlayers.toLocaleString() }}</strong></div>
            <div><span class="text-white text-opacity-70">Gameweek points:</span> <strong class="text-white">{{ gameweekPoints }}</strong></div>
          </div>
        </div>

        <div class="card mb-4">
          <div class="card-header bg-transparent border-white border-opacity-10 d-flex justify-content-between align-items-center py-3">
            <h2 class="h6 fw-semibold text-white mb-0">Fan League</h2>
            <span class="small text-white text-decoration-none cursor-pointer">View League &gt;</span>
          </div>
          <div class="card-body d-flex align-items-center gap-3">
            <div class="rounded-circle border border-white border-opacity-25 d-flex align-items-center justify-content-center small fw-bold text-white text-opacity-70" style="width: 48px; height: 48px;">MU</div>
            <span class="small text-white">Mix by Yas Fantasy League</span>
          </div>
        </div>

        <div class="card">
          <div class="card-header bg-transparent border-white border-opacity-10 d-flex justify-content-between align-items-center py-3">
            <h2 class="h6 fw-semibold text-white mb-0">My Leagues</h2>
            <router-link to="/join-league" class="small text-white text-decoration-none">Join League &gt;</router-link>
          </div>
          <div class="card-body">
            <div class="mb-3">
              <h3 class="small fw-semibold text-uppercase text-white text-opacity-60 mb-2">Activation Leagues</h3>
              <div class="d-flex justify-content-between py-2 border-bottom border-white border-opacity-10">
                <span class="small text-white">Shabikia Kibabe League</span>
                <span class="small text-danger fw-semibold">726,066</span>
              </div>
            </div>
            <div>
              <h3 class="small fw-semibold text-uppercase text-white text-opacity-60 mb-2">Invitational Classic</h3>
              <ul class="list-unstyled small mb-0">
                <li v-for="(league, i) in ['Kariakoo Crew', 'Lipa Legends', 'Tuma FC', 'Vibanda XI', 'Mexico Dreamers']" :key="i" class="d-flex justify-content-between py-1">
                  <span class="text-white">{{ league }}</span>
                  <span class="text-white text-opacity-70">{{ [37, 4, 29, 18, 7][i] }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main: Gameweek selector, stats bar, team with points -->
      <main class="col-12 col-lg-8 col-xl-9">
        <header class="mb-4">
          <h1 class="h3 fw-bold text-white mb-1">Team results &amp; points</h1>
          <p class="text-white text-opacity-80 small mb-0">View your squad and gameweek point distribution.</p>
        </header>

        <!-- Gameweek selector -->
        <div class="d-flex align-items-center gap-3 mb-3">
          <button type="button" class="btn btn-outline-secondary btn-sm p-2" aria-label="Previous gameweek" @click="prevGameweek">
            <svg style="width: 20px; height: 20px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <h2 class="h5 fw-bold text-white mb-0">Gameweek {{ selectedGw }}</h2>
          <button type="button" class="btn btn-outline-secondary btn-sm p-2" aria-label="Next gameweek" @click="nextGameweek">
            <svg style="width: 20px; height: 20px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

        <!-- Gameweek stats bar -->
        <div class="row g-2 g-sm-3 mb-4">
          <div class="col-6 col-lg">
            <div class="rounded-2 p-3 border border-white border-opacity-10 h-100" style="background: var(--fp-bg-elevated);">
              <span class="small d-block text-white text-opacity-70 mb-1">Average points</span>
              <span class="small fw-bold text-white">46</span>
            </div>
          </div>
          <div class="col-6 col-lg">
            <div class="rounded-2 p-3 border border-white border-opacity-10 h-100" style="background: var(--fp-bg-elevated);">
              <span class="small d-block text-white text-opacity-70 mb-1">Highest points</span>
              <span class="small fw-bold text-white">119</span>
            </div>
          </div>
          <div class="col-6 col-lg">
            <div class="rounded-2 p-3 border border-white border-opacity-10 h-100 d-flex align-items-center gap-3" style="background: var(--fp-bg-elevated);">
              <div
                class="d-flex align-items-center justify-content-center text-white fw-bold position-relative"
                :style="{
                  width: '56px',
                  height: '56px',
                  backgroundImage: `url(${kitImage})`,
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.35))',
                }"
                aria-hidden="true"
              >
                <span
                  class="position-absolute"
                  :style="{
                    right: '-6px',
                    bottom: '-6px',
                    minWidth: '28px',
                    height: '20px',
                    padding: '0 8px',
                    borderRadius: '999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    fontWeight: 800,
                    background: 'rgba(0,0,0,0.65)',
                    border: '1px solid rgba(255,255,255,0.22)',
                    backdropFilter: 'blur(6px)',
                  }"
                >
                  {{ gameweekPoints }}
                </span>
              </div>
              <div class="min-w-0">
                <span class="small d-block text-white text-opacity-70 mb-1">Latest points</span>
                <span class="small fw-bold text-white">{{ gameweekPoints }}</span>
              </div>
            </div>
          </div>
          <div class="col-6 col-lg">
            <div class="rounded-2 p-3 border border-white border-opacity-10 h-100" style="background: var(--fp-bg-elevated);">
              <span class="small d-block text-white text-opacity-70 mb-1">GW Rank</span>
              <span class="small fw-bold text-white">9,110,365</span>
            </div>
          </div>
          <div class="col-6 col-lg">
            <div class="rounded-2 p-3 border border-white border-opacity-10 h-100" style="background: var(--fp-bg-elevated);">
              <span class="small d-block text-white text-opacity-70 mb-1">Transfers</span>
              <span class="small fw-bold text-white">{{ user.transfersUsed ?? 0 }}</span>
            </div>
          </div>
        </div>

        <div class="mb-2">
          <router-link to="/predictions" class="small text-primary text-decoration-none">★ Team of the Week</router-link>
        </div>

        <!-- Team display with gameweek points on each player -->
        <TeamDisplayView
          :picks="squad.picks"
          :team-name="user.teamName || 'My Team'"
          :formation="squad.formation"
          :gameweek-points="gameweekPoints"
          :overall-points="overallPoints"
          :transfers="user.transfersUsed ?? 0"
          :gw-rank="9110365"
          :avg-points="46"
          :highest-points="119"
          :show-gameweek-points="true"
        />

        <p v-if="!squad.picks.length" class="text-white text-opacity-70 small mt-3">
          Build your squad in <router-link to="/squad" class="text-primary">Team creation</router-link> to see results here.
        </p>
      </main>
    </div>
  </div>
</template>
