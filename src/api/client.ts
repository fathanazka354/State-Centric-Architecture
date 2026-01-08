import axios from "axios";

const api = axios.create({
    baseURL: 'https://695f50ed7f037703a8135795.mockapi.io/api/v1',
    timeout: 10000
})

export default api;