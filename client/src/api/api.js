import axios from 'axios';const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'',timeout:15000});export const submitEnquiry=(data)=>api.post('/api/enquiries',data);export default api;
