<template>
  <div>
    <h2 class="section-title">Buy Order Form</h2>

    <form class="buy-form" @submit.prevent="placeOrder">
      
      <label>Symbol:</label>
      <select v-model="symbol" required>
        <option value="">Select Symbol</option>
        <option v-for="t in tickers" :key="t.symbol" :value="t.symbol">
          {{ t.symbol }}
        </option>
      </select>

      <label>Amount:</label>
      <input type="number" v-model.number="amount" min="0.0001" required />

      <div class="form-group">
        <label>Notes:</label>
        <textarea v-model="notes" class="notes-input"></textarea>
      </div>

      <button type="submit">Place Order</button>

    </form>

    <p v-if="successMessage" class="success">{{ successMessage }}</p>

   
    <h2 class="section-title">My Orders</h2>

    <table class="orders-table">
      <thead>
        <tr>
          <th>Symbol</th>
          <th>Amount</th>
          <th>Price (Last)</th>
          <th>Total</th>
          <th>Notes</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="order in allOrders" :key="order.id">
          <td>{{ order.symbol }}</td>
          <td>{{ order.amount }}</td>
          <td>{{ order.price }}</td>
          <td>{{ (order.amount * order.price).toFixed(2) }}</td>
          <td>{{ order.notes }}</td>
        </tr>
      </tbody>
    </table>

  </div>
</template>

<script>
import { getTickers } from "../services/cryptoService";
import { mapActions, mapGetters } from "vuex";

export default {
  name: "BuyForm",

  data() {
    return {
      tickers: [],
      symbol: "",
      amount: null,
      notes: "",
      orders: [],
      successMessage: "",
    };
  },

  computed: {
    ...mapGetters(["allOrders"]), 
  },

  async mounted() {
    this.tickers = await getTickers();
  },

  methods: {
    ...mapActions(["addOrder"]),

    placeOrder() {
      if (!this.symbol || !this.amount || this.amount <= 0) { // validating the inputs
        alert("Please enter a valid symbol and amount > 0");
        return;
      }

      const ticker = this.tickers.find(t => t.symbol === this.symbol);

      if (!ticker) {
        alert("Selected symbol not found");
        return;
      }

      const order = {
        id: Date.now(),
        symbol: ticker.symbol,
        amount: this.amount,
        price: Number(ticker.lastPrice),
        notes: this.notes,
      };

      this.addOrder(order);

      this.successMessage = `Buy order placed for ${order.amount} ${order.symbol.toUpperCase()} at ${order.price} ${ticker.quoteAsset.toUpperCase()}`;

      this.symbol = "";
      this.amount = null;
      this.notes = "";
    },
  },
};
</script>

<style>
.section-title {
  text-align: center;
  margin: 20px 0;
  font-size: 20px;
  font-weight: 600;
}

.buy-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.buy-form label {
  font-weight: 500;
}

.buy-form input,
.buy-form select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
  box-sizing: border-box;
}

.notes-input {
  padding: 8px;
  width: 100%;
  min-height: 80px;
  resize: vertical;
  border: 1px solid #ccc;
  box-sizing: border-box;
  border-radius: 6px;
}

.buy-form button {
  width: 100%;
  padding: 10px;
  background: white;
  border: 1px solid black;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.buy-form button:hover {
  background: #f2f2f2;
}

.orders-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

.orders-table th,
.orders-table td {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}

.orders-table th {
  text-align: left;
  font-weight: 600;
}
</style>



