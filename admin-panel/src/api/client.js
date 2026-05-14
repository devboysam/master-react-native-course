import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://api.masterreactnative.dev';

const API_TIMEOUT_MS = Number(import.meta.env.VITE_API_TIMEOUT_MS || 20000);
const API_RETRIES = Number(import.meta.env.VITE_API_RETRIES || 2);

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS
});

async function requestWithRetry(config) {
  let attempt = 0;
  let lastError;

  while (attempt <= API_RETRIES) {
    try {
      return await client.request(config);
    } catch (err) {
      lastError = err;
      attempt += 1;
    }
  }

  throw lastError;
}

export async function apiGet(path, config = {}) {
  const response = await requestWithRetry({ url: path, method: 'get', ...config });
  return response.data;
}

export async function apiPost(path, data, config = {}) {
  const response = await requestWithRetry({ url: path, method: 'post', data, ...config });
  return response.data;
}

export async function apiPut(path, data, config = {}) {
  const response = await requestWithRetry({ url: path, method: 'put', data, ...config });
  return response.data;
}

export async function apiDelete(path, config = {}) {
  const response = await requestWithRetry({ url: path, method: 'delete', ...config });
  return response.data;
}
