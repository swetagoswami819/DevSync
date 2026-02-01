import './ActivityLog.css'
import ActivityCard from '../components/ActivityCard'
import { hasRoles } from '../utils/permissions';

function ActivityLog(){
    <div className = "activityLogDisplay">
        {hasRoles("ROLE_ADMIN") && (<ActivityCard title="Search Activity Logs By UserName" desc={"This Link will follow to the activity logs of the user whose name you put in the search Bar"}/>)
        {hasRoles("ROLE_ADMIN"  || "ROLE_PROJECT_MANAGER") && (<ActivityCard title = "Search ")}

    </div>+

}
export default ActivityLog;