<template>
  <div class="dashboard">
    <h1 class="title">Crypto Trading Dashboard</h1>

    <div class="top-section">
      <div class="card left-card">
        <BuyForm />
      </div>

      <div class="card right-card">
        <TickerTable />
      </div>
    </div>

  </div>
</template>

<script>
import BuyForm from "./components/BuyForm.vue";
import TickerTable from "./components/TickerTable.vue";

export default {
  components: { BuyForm, TickerTable }
};
</script>

<style>
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  color: #222;
  background: #fafafa;
}

.title {
  text-align: center;
  margin-bottom: 28px;
  font-size: 30px;
  font-weight: 700;
}

.top-section {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.card {
  background: #fff;
  border-radius: 10px;
  border: 1px solid #e3e3e3;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  padding: 20px;
}

.left-card {
  flex: 0 0 38%;
  min-width: 300px;
}

.right-card {
  flex: 1;
  min-width: 320px;
}

@media (max-width: 900px) {
  .top-section {
    flex-direction: column;
  }

  .left-card, .right-card {
    flex: 1 1 auto;
    min-width: 0;
  }
}
</style>
