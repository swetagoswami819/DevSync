import './projects.css'
function Tasks({tasks}){
    return(
        <>
         <div className = "table-dashboard">
            <h2>Your Tasks Will appear Here</h2>
                <table className ="bordered-table">
                    <thead>
                    <tr>
                        <th>Task-Id</th>
                        <th>Task-Title</th>
                        <th>Task-Status</th>
                        <th>Task-Description</th>
                        <th>Project-Id</th>
                        <th>CreatedAt</th>
                        <th>UpdatedAt</th>
                    </tr>
                    </thead>

                    <tbody>
                        {tasks.map(t =>(
                            <tr key = {t.id}>
                                <td>{t.id}</td>
                                <td>{t.title}</td>
                                <td>{t.status}</td>
                                <td>{t.description}</td>
                                <td>{t.projectId}</td>
                                <td>{t.createdAt}</td>
                                <td>{t.updatedAt}</td>
                            </tr>

                        ))}
                        
                    </tbody>
                    
                </table>
            </div>
    
        </>
    )

}

export default Tasks;