import api from '../api/axios';

export async function fetchProjects(){
    const res = await api.get("projects/user");
    return res.data;

}