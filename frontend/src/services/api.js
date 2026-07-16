import axios from "axios";

const getApiBaseUrl = () => {
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  
  // If running on a deployed website, always use the production URL unless a non-localhost custom env URL is explicitly set
  if (
    typeof window !== "undefined" &&
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1"
  ) {
    if (!envUrl || envUrl.includes("localhost") || envUrl.includes("127.0.0.1")) {
      return "https://silent-earth-4.onrender.com/api";
    }
  }
  return envUrl || "http://localhost:5000/api";
};

const API_BASE_URL = getApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

// Extracts a friendly error message from an Axios error.
function extractErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again."
  );
}

export async function createUser({ name, mobileNumber }) {
  try {
    const { data } = await api.post("/users", { name, mobileNumber });
    return data.data;
  } catch (err) {
    throw new Error(extractErrorMessage(err));
  }
}

export async function createReport(formValues) {
  try {
    const formData = new FormData();
    formData.append("name", formValues.name);
    formData.append("category", formValues.category);
    formData.append("location", formValues.location);
    formData.append("description", formValues.description || "");
    if (formValues.image) {
      formData.append("image", formValues.image);
    }

    const { data } = await api.post("/reports", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.data;
  } catch (err) {
    throw new Error(extractErrorMessage(err));
  }
}

export async function getReports({ category, search } = {}) {
  try {
    const { data } = await api.get("/reports", { params: { category, search } });
    return data.data;
  } catch (err) {
    throw new Error(extractErrorMessage(err));
  }
}

export async function getCategoryCounts() {
  try {
    const { data } = await api.get("/reports/category-counts");
    return data.data;
  } catch (err) {
    throw new Error(extractErrorMessage(err));
  }
}

export async function generateSummary(reportId) {
  try {
    const { data } = await api.post(`/reports/${reportId}/summary`);
    return data.data;
  } catch (err) {
    throw new Error(extractErrorMessage(err));
  }
}
