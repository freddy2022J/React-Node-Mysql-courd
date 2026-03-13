import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

export const registerSchool = async (school) => api.post('/registerSchool', school);
export const getSchools = () =>api.get('/allSchool');

export const getOneSchool= () =>(id) => api.get(`/oneSchool/${id}`);
export const deleteSchool = async (id) => api.delete(`/deleteSchool/${id}`);
export const updateSchool = async (id, school) => api.put(`/updateSchool/${id}`, school);
