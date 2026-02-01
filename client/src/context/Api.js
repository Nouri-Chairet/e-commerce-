import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
  timeout: 10000, // 10 secondes de timeout
});

// Intercepteur pour gérer les erreurs réseau
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === "ECONNREFUSED" || error.message === "Network Error" || error.message?.includes("Failed to fetch")) {
      error.message = "Impossible de se connecter au serveur. Vérifiez que le serveur est en cours d'exécution sur http://localhost:5000";
    }
    return Promise.reject(error);
  }
);
