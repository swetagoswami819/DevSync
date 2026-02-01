import api from '../api/axios';

export async function fetchActivities(){
    const res = await api.get("");
    return res.data;

}