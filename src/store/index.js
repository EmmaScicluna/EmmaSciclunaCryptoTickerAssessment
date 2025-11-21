import { createStore } from "vuex";

export default createStore({
  state: {
    orders: [], 
  },

  mutations: {
    ADD_ORDER(state, order) {
      state.orders.push(order);
    },
    CLEAR_ORDERS(state) {
      state.orders = [];
    },
  },

  actions: {
    addOrder({ commit }, order) {
      commit("ADD_ORDER", order);
    },
  },

  getters: {
    allOrders: (state) => state.orders,
  },
});
