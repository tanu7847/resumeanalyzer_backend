
import axios from "axios";

export const http = axios.create({
    baseURL: "https://resumeanalyzerbackend-production-cfd2f037.up.railway.app",
    timeout: 60000
});
