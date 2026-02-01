import { useEffect, useState } from 'react';
import './dashboard.css'
import DropDown from '../components/DropDown';
import api from '../api/axios';
import SearchBar from '../components/SearchBar';
import arrowImg from '../assets/arrow.jpg';
import BellImg from '../assets/bell.jpg'
import ProfileImg from '../assets/profile.jpg'
import { useNavigate } from 'react-router-dom';
import Projects from './Projects'
import { fetchProjects } from '../utils/fetchProjects';
import Tasks from './Tasks';
import { fetchTasks } from '../utils/fetchTasks';
import { hasRoles } from '../utils/permissions';


function Dashboard() {

    const [projects, setProjects] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [tasks   ,setTasks] = useState([]);
    const [activities , setActivities] = useState([]);
    const [activeView, setActiveView] = useState("dashboard");
    // const projects = [
    //     {id : 1 , title  : "DevSYnc"  , desc  : "hello this is the description of devsync" , createdAt : "12-03-2932"},
    //     {id : 1 , title  : "DevSYnc"  , desc  : "hello this is the description of devsync" , createdAt : "12-03-2932"},
    //     {id : 1 , title  : "DevSYnc"  , desc  : "hello this is the description of devsync" , createdAt : "12-03-2932"},
    //     {id : 1 , title  : "DevSYnc"  , desc  : "hello this is the description of devsync" , createdAt : "12-03-2932"},
    //     {id : 1 , title  : "DevSYnc"  , desc  : "hello this is the description of devsync" , createdAt : "12-03-2932"}
    // ]


    useEffect(()=>{
        const loadProjects = async ()=>{
            
        try{
            console.log(localStorage.getItem("token"));

            const data = await fetchProjects();
            setProjects(data);
        }
        catch(err){
            console.log(err);
        }
    };
    loadProjects();
    },[])

    useEffect(()=>{
        const loadTasks = async ()=>{
            
        try{
            console.log(localStorage.getItem("token"));

            const data = await fetchTasks();
            setTasks(data);
        }
        catch(err){
            console.log(err);
        }
    };
    loadTasks();
    },[])

    // useEffect(()=>{
    //     const loadactivities = async ()=>{
            
    //     try{
    //         console.log(localStorage.getItem("token"));

    //         const data = await fetchActivities();
    //         setActivities(data);
    //     }
    //     catch(err){
    //         console.log(err);
    //     }
    // };
    // loadactivities();
    // },[])

    return (
        <>
            <div className="dashboard">
                <div className="sidebar">
                    <h2 id='app-name'>DevSync</h2>
                    <ul>
                        <li>
                            <button onClick={() => setActiveView("dashboard")}>
                                Dashboard
                            </button>
                        </li>
                        {hasRoles("ROLE_ADMIN") && (<li><button onClick={() => setActiveView("projects")}>Projects</button></li>)}
                        <li><button onClick={() => setActiveView("tasks")}>Tasks</button></li>
                        <li><button onClick={() => setActiveView("activitylog")}>Activity Log</button></li>
                        <li><button onClick={() => setActiveView("notifications")}>Notifications</button></li>
                        <li><button onClick={() => setActiveView("files")}>Files</button></li>
                        <li><button onClick={() => setActiveView("logout")}>LogOut</button></li>
                    </ul>

                </div>

                <div className="main-dashboard">

                    {/* navbar  */}
                    <div className="navbar">
                        <DropDown list={projects} IconImg={arrowImg} dropdownTitle="Projects" />
                        <DropDown list={notifications} IconImg={BellImg} dropdownTitle="Notifications" />
                        <button id="profile-btn" >Profile
                            <img src={ProfileImg} alt="ProfileImage" />

                        </button>
                        <SearchBar />

                    </div>


                    {/* main-content area */}
                    <div className="main-content">
                        {/* {activeView==="dashboard" && <Dashboard/>} */}
                        {activeView==="projects" && <Projects projects = {projects}/>}
                        {activeView==="tasks" && <Tasks tasks = {tasks}/>}
                        {activeView === "activityLog" && <ActivityLog activities = {activities} />}
                        
                    </div>

                </div>
            </div>
        </>
    )

}

export default Dashboard;








