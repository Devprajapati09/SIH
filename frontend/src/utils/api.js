import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "" // set REACT_APP_API_URL for backend, else uses relative paths
});

export default api;
