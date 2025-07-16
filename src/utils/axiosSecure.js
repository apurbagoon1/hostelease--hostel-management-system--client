import axios from "axios";

const axiosSecure = axios.create({
  baseURL: 'https://hostelease-server.vercel.app',
  withCredentials: true
});

export default axiosSecure;
