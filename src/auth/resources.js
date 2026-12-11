import api from "./Axios.jsx";

const body = (res) => res.data;  
const one = (res) => res.data.data;    

// api not tested only written 

export const walletsApi = {
  list: () => api.get("/wallets").then(body),                       
  create: (payload) => api.post("/wallets", payload).then(one),
  update: (id, payload) => api.put(`/wallets/${id}`, payload).then(one),
  remove: (id) => api.delete(`/wallets/${id}`),
};

export const categoriesApi = {
  list: (type) => api.get("/categories", { params: type ? { type } : {} }).then((res) => res.data.data),
  create: (payload) => api.post("/categories", payload).then(one),
  update: (id, payload) => api.put(`/categories/${id}`, payload).then(one),
  remove: (id) => api.delete(`/categories/${id}`),
};

export const transactionsApi = {
  list: (params) => api.get("/transactions", { params }).then(body),
  create: (payload) => api.post("/transactions", payload).then(one),
  update: (id, payload) => api.put(`/transactions/${id}`, payload).then(one),
  remove: (id) => api.delete(`/transactions/${id}`),
};

// api's not yet declared in the backend side but somwhat this will be used and will be reference
// in creating api from the backend
export const budgetsApi = {
  list: (month) => api.get("/budgets", { params: { month } }).then(body), 
  create: (payload) => api.post("/budgets", payload).then(one),
  update: (id, amount) => api.put(`/budgets/${id}`, { amount }).then(one),
  remove: (id) => api.delete(`/budgets/${id}`),
  copy: (from, to) => api.post("/budgets/copy", { from, to }).then(body),
};
