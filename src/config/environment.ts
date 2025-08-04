
const isDevelopment = __DEV__;

export const API_CONFIG = {

  BASE_URL: isDevelopment 
    ? 'http://localhost:3000/api' 
    : 'https://tu-api-produccion.com/api',
  
  ASSETS_URL: isDevelopment 
    ? 'http://localhost:3845/assets' 
    : 'https://tu-cdn.com/assets',
};


export const getAssetUrl = (path: string) => `${API_CONFIG.ASSETS_URL}/${path}`;


export const getApiUrl = (endpoint: string) => `${API_CONFIG.BASE_URL}${endpoint}`;
