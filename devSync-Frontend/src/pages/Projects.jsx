import './projects.css'
function Projects({projects}){
    return(
        <>
        <div className = "table-dashboard">
            <h2>Your Projects Will appear Here</h2>
                <table className ="bordered-table">
                    <thead>
                    <tr>
                        <th>Project-Id</th>
                        <th>Project-Title</th>
                        <th>Project-Description</th>
                        <th>Created-At</th>
                        <th>View Projects</th>
                    </tr>
                    </thead>

                    <tbody>
                        {projects.map(p =>(
                            <tr key = {p.id}>
                                <td>{p.id}</td>
                                <td>{p.title}</td>
                                <td>{p.description}</td>
                                <td>{p.createdAt}</td>
                                <td>
                                <button id='project-btn'>More Details</button>
                                </td>
                            </tr>

                        ))}
                        
                    </tbody>
                    
                </table>
            </div>
    
        </>
    )


}
export default Projects;