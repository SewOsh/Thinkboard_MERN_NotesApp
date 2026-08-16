import axios from "axios";

//in production we don't have localhost, so we need to make it dynamic
const BASE_URL  = import.meta.env.MODE === "development" ? "http://localhost:3001/api/" : "http://localhost:3001/api";
const api = axios.create({
    baseURL: BASE_URL,
});


export default api;