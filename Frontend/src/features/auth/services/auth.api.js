import axios from "axios";

// Clean the environment variable in case extra spaces or markdown formatting slip in
const rawBaseURL = import.meta.env.VITE_API_URL || "https://aiinterviewprep-production-c5dd.up.railway.app";
const cleanBaseURL = rawBaseURL.replace(/[\[\]\(\)\s]/g, "").replace(/\/$/, "");

const api = axios.create({
  baseURL: cleanBaseURL,
  withCredentials: true,
});

export async function register({ username, email, password }) {
  try {
    const response = await api.post("/api/auth/register", {
      username,
      email,
      password,
    });
    return response.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

export async function login({ email, password }) {
  try {
    const response = await api.post("/api/auth/login", {
      email,
      password,
    });
    return response.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

export async function logout() {
  try {
    const response = await api.get("/api/auth/logout");
    return response.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

export async function getMe() {
  try {
    const response = await api.get("/api/auth/get-me");
    return response.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
}