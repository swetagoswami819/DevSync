import api from '../api/axios';

export async function fetchTasks(){
    const res = await api.get("tasks/taskByUserId");
    return res.data;
}