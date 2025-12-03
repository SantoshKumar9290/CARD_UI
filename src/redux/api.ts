import axios from 'axios';
const instance = axios.create({
    baseURL: process.env.BACKEND_URL+"/card2/v1" 
});

export const webLand = axios.create({
    baseURL: `${process.env.WEBLAND_URL}`
});
export default instance;