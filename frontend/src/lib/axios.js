import axios from "axios";

export const axiosInstance=axios.create({
    baseURL:"http://localhost:9002/api",
    withCredentials:true
})