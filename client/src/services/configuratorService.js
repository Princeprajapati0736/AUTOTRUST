import api from './api';

const configuratorService = {
  saveConfiguration: async (name, config) => {
    const response = await api.post('/vehicles/save-config', { name, config });
    return response.data;
  },
  
  getSavedConfigurations: async () => {
    // We would implement this later if needed
    const response = await api.get('/vehicles/saved-configs');
    return response.data;
  }
};

export default configuratorService;
