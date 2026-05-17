import axios from "axios";

const api = axios.create({
  baseURL: "https://peblo-ai-notes-fuig.onrender.com",
});

export default api;