import axios from 'axios';
const PDEInstance = axios.create({
    baseURL: process.env.PDE_BACKEND_URL+"/pdeapi/v1" 
});

export const webLand = axios.create({
    baseURL: `${process.env.WEBLAND_URL}`
});
export default PDEInstance;