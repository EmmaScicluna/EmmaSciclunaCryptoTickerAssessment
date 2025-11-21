<template>
  <div>
    <h2 class="section-title">Market Tickers</h2>

    <label>Filter by Quote Asset:</label>
    <select v-model="selectedQuoteAsset">
      <option value="">All</option>
      <option v-for="asset in quoteAssets" :key="asset">{{ asset }}</option>
    </select>

    <label>Filter by Base Asset:</label>
    <select v-model="selectedBaseAsset">
      <option value="">All</option>
      <option v-for="asset in baseAssets" :key="asset">{{ asset }}</option>
    </select>
    
    <button @click="toggleSort">
      Sort by Last Price ({{ sortOrder }})
    </button>

    <table class="ticker-table">
      <thead>
        <tr>
          <th>Symbol</th>
          <th>Base Asset</th>
          <th>Quote Asset</th>
          <th>Last Price</th>
          <th>High</th>
          <th>Low</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="ticker in filteredAndSortedTickers" :key="ticker.symbol">
          <td>{{ ticker.symbol }}</td>
          <td>{{ ticker.baseAsset }}</td>
          <td>{{ ticker.quoteAsset }}</td>
          <td>{{ ticker.lastPrice }}</td>
          <td>{{ ticker.highPrice }}</td>
          <td>{{ ticker.lowPrice }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { getTickers } from "../services/cryptoService";

export default {
  name: "TickerTable",

  data() {
    return {
      tickers: [],
      selectedQuoteAsset: "",
      selectedBaseAsset: "",
      sortOrder: "asc",
    };
  },

  computed: {
    quoteAssets() {
      const assets = this.tickers.map(t => t.quoteAsset);
      return [...new Set(assets)];
    },

    baseAssets() {
      const assets = this.tickers.map(t => t.baseAsset);
      return [...new Set(assets)];
    },

    filteredAndSortedTickers() {
      let list = [...this.tickers];

      if (this.selectedQuoteAsset) {
        list = list.filter(t => t.quoteAsset === this.selectedQuoteAsset);
      } 

      if (this.selectedBaseAsset) {
        list = list.filter(t => t.baseAsset === this.selectedBaseAsset);
      } 

      list.sort((a, b) => {
        const priceA = Number(a.lastPrice);
        const priceB = Number(b.lastPrice);

        return this.sortOrder === "asc" ? priceA - priceB : priceB - priceA;
      });

      return list;
    },
  },

  async mounted() {
    this.tickers = await getTickers();
    console.log("TickerTable tickers:", this.tickers);
  },

  methods: {
    toggleSort() {
      this.sortOrder = this.sortOrder === "asc" ? "desc" : "asc";
    },
  },
};
</script>
<style>
.ticker-table {
    width: 100%;
    max-width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    border: 1px solid #ddd;
    border-radius: 8px;
    table-layout: fixed; 
    display: block;     
    overflow-x: auto;  
}

.ticker-table th,
.ticker-table td {
    padding: 10px;
    border-bottom: 1px solid #ddd;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
}

.ticker-table th {
  text-align: left;
  font-weight: 600;
}

.table-title {
  text-align: center;
  font-size: 20px;
  margin-bottom: 15px;
  font-weight: 600;
}
</style>
