import axios from "axios";

// It Create reusable axios instance
const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

export default API;
