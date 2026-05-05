<script setup>
import { RouterLink } from 'vue-router'
import logoUrl from '@/assets/images/mix-by-yas-logo.jpg'
import {
  activationChannels,
  ambassadorUniform,
  campaignMechanics,
  campaignSlogans,
} from '@/data/campaign'
</script>

<template>
  <div>
    <section class="home-hero position-relative overflow-hidden" aria-labelledby="hero-heading">
      <div class="home-hero-pattern position-absolute top-0 start-0 w-100 h-100" aria-hidden="true" />
      <div class="position-relative z-1 container py-5 px-4">
        <div class="row align-items-center g-5 hero-row">
          <div class="col-12 col-lg-7">
            <img :src="logoUrl" class="hero-logo mb-4" alt="Mix by Yas" />
            <p class="brand-pill mb-3">Mixx Super App - World Cup 2026</p>
            <h1 id="hero-heading" class="hero-title text-white mb-3">
              {{ campaignSlogans.primary }}
            </h1>
            <p class="lead text-white text-opacity-90 mb-4">
              Build your fantasy squad, predict the moments, and turn match-day transactions into chances to win.
            </p>
            <div class="hero-slogan mb-4">{{ campaignSlogans.action }}</div>
            <div class="d-flex flex-column flex-sm-row flex-wrap gap-3">
              <RouterLink to="/squad" class="btn btn-primary btn-lg px-4 py-3">
                Build a squad
              </RouterLink>
              <RouterLink to="/predictions" class="btn btn-outline-light btn-lg px-4 py-3">
                Predict match moments
              </RouterLink>
            </div>
          </div>

          <div class="col-12 col-lg-5">
            <div class="match-phone mx-auto" aria-label="Mix by Yas campaign app preview">
              <div class="phone-top d-flex justify-content-between align-items-center">
                <span>Live Match</span>
                <span>84'</span>
              </div>
              <div class="score-card">
                <span>Fan XI</span>
                <strong>2 - 1</strong>
                <span>Kibabe FC</span>
              </div>
              <div class="transaction-card">
                <small>Match moment</small>
                <strong>Lipa Kwa Simu</strong>
                <span>Automatic draw entry</span>
              </div>
              <div class="uniform-card">
                <div class="uniform-mark" aria-hidden="true" />
                <div>
                  <small>Ambassador uniform</small>
                  <strong>Navy blouse. Yellow skirt. White sneakers.</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="container px-4 py-5">
      <section class="row g-4 mb-5" aria-labelledby="mechanics-heading">
        <div class="col-12 col-lg-4">
          <p class="brand-pill mb-3">Campaign mechanic</p>
          <h2 id="mechanics-heading" class="h3 fw-bold text-white mb-3">Every match is a transaction moment.</h2>
          <p class="text-white text-opacity-80 mb-0">
            The fantasy layer keeps fans engaged while Mixx Super App drives Lipa, Tuma, bills, and app use during live football.
          </p>
        </div>
        <div v-for="item in campaignMechanics" :key="item.title" class="col-12 col-sm-6 col-lg-2">
          <div class="card h-100 border border-white border-opacity-10">
            <div class="card-body">
              <h3 class="h6 fw-bold text-white mb-2">{{ item.title }}</h3>
              <p class="small text-white text-opacity-80 mb-0">{{ item.body }}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="card border border-white border-opacity-10 mb-5 overflow-hidden" aria-labelledby="dashboard-heading">
        <div class="card-body p-4 p-md-5">
          <div class="row g-4 align-items-center">
            <div class="col-12 col-lg-5">
              <p class="brand-pill mb-3">Shabikia Kibabe</p>
              <h2 id="dashboard-heading" class="h3 fw-bold text-white mb-3">A second-screen fantasy app for match day.</h2>
              <p class="text-white text-opacity-80 mb-4">
                Fans build teams, make predictions, transact with Mixx, and follow instant winners from bars, vibanda, stores, and roadshows.
              </p>
              <RouterLink to="/rewards" class="btn btn-primary px-4 py-3">View rewards</RouterLink>
            </div>
            <div class="col-12 col-lg-7">
              <div class="row g-3">
                <div class="col-6">
                  <div class="metric-tile">
                    <span>Daily cash</span>
                    <strong>1M TZS</strong>
                  </div>
                </div>
                <div class="col-6">
                  <div class="metric-tile">
                    <span>Grand prize</span>
                    <strong>Mexico trip</strong>
                  </div>
                </div>
                <div class="col-6">
                  <div class="metric-tile">
                    <span>Activation</span>
                    <strong>6+ cities</strong>
                  </div>
                </div>
                <div class="col-6">
                  <div class="metric-tile">
                    <span>Second screen</span>
                    <strong>Predictions</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="row g-4 mb-5" aria-labelledby="activation-heading">
        <div class="col-12 col-lg-7">
          <div class="card h-100 border border-white border-opacity-10">
            <div class="card-body p-4 p-md-5">
              <h2 id="activation-heading" class="h4 fw-bold text-white mb-4">Campaign activations</h2>
              <div class="d-flex flex-wrap gap-2">
                <span v-for="channel in activationChannels" :key="channel" class="activation-chip">
                  {{ channel }}
                </span>
              </div>
              <p class="text-white text-opacity-80 mt-4 mb-0">
                QR codes, live winner announcements, MC hype, and ambassador guidance help fans move from cash habits into Mixx app behavior.
              </p>
            </div>
          </div>
        </div>
        <div class="col-12 col-lg-5">
          <div class="card h-100 border border-white border-opacity-10">
            <div class="card-body p-4 p-md-5">
              <h2 class="h4 fw-bold text-white mb-4">Ambassador uniform</h2>
              <ul class="list-unstyled mb-0 d-grid gap-3">
                <li v-for="item in ambassadorUniform" :key="item" class="uniform-list-item">
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.home-hero {
  min-height: calc(100vh - 7rem);
  width: 100vw;
  max-width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background:
    radial-gradient(circle at 18% 20%, rgba(255, 209, 0, 0.28), transparent 26rem),
    linear-gradient(135deg, #041c42 0%, #083a78 52%, #061f45 100%);
}
.hero-row {
  min-height: calc(100vh - 11rem);
}
.home-hero-pattern {
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: linear-gradient(180deg, rgba(0,0,0,0.95), rgba(0,0,0,0.2));
}
.hero-logo {
  width: min(18rem, 78vw);
  border-radius: 10px;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.26);
}
.hero-title {
  font-size: 3.25rem;
  line-height: 0.9;
}
@media (min-width: 768px) {
  .hero-title {
    font-size: 5rem;
  }
}
@media (min-width: 1200px) {
  .hero-title {
    font-size: 7rem;
  }
}
.brand-pill {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  border: 1px solid rgba(255, 209, 0, 0.38);
  border-radius: 999px;
  color: #ffd100;
  background: rgba(255, 209, 0, 0.1);
  padding: 0.4rem 0.85rem;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
}
.hero-slogan {
  display: inline-flex;
  color: #06285a;
  background: #ffd100;
  border-radius: 10px;
  padding: 0.55rem 0.9rem;
  font-weight: 900;
}
.match-phone {
  width: min(100%, 22rem);
  min-height: 33rem;
  border-radius: 2rem;
  border: 10px solid #031735;
  background:
    linear-gradient(180deg, rgba(255, 209, 0, 0.18), transparent 45%),
    #083a78;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.34);
  padding: 1.25rem;
}
.phone-top,
.score-card,
.transaction-card,
.uniform-card,
.metric-tile {
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.08);
  border-radius: 10px;
}
.phone-top {
  color: rgba(255, 255, 255, 0.82);
  padding: 0.75rem 0.9rem;
  font-size: 0.85rem;
}
.score-card {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1rem;
  padding: 1.2rem 0.9rem;
  color: #fff;
  text-align: center;
}
.score-card strong {
  color: #ffd100;
  font-size: 2.1rem;
}
.transaction-card {
  display: grid;
  gap: 0.35rem;
  margin-top: 1rem;
  padding: 1rem;
  color: #fff;
}
.transaction-card small,
.uniform-card small,
.metric-tile span {
  color: rgba(255, 255, 255, 0.7);
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.7rem;
}
.transaction-card strong {
  color: #ffd100;
  font-size: 1.45rem;
}
.uniform-card {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-top: 1rem;
  padding: 1rem;
  color: #fff;
}
.uniform-mark {
  width: 4rem;
  height: 5rem;
  flex: 0 0 auto;
  border-radius: 1.2rem 1.2rem 0.35rem 0.35rem;
  background:
    linear-gradient(135deg, #083a78 0 48%, #ffd100 48% 62%, #ffffff 62% 66%, #083a78 66%),
    #083a78;
  box-shadow: inset 0 -0.65rem 0 #ffd100;
}
.metric-tile {
  min-height: 8rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.25rem;
}
.metric-tile strong {
  color: #ffd100;
  font-size: 1.3rem;
}
.activation-chip,
.uniform-list-item {
  border-radius: 999px;
  border: 1px solid rgba(255, 209, 0, 0.32);
  background: rgba(255, 209, 0, 0.1);
  color: #fff;
  padding: 0.65rem 0.9rem;
}
.uniform-list-item {
  border-radius: 10px;
}
</style>
