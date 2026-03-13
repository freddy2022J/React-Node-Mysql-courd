import { useState,useEffect } from "react";
import { getSchools,deleteSchool } from "../api/StudentApi";
import { Link } from "react-router-dom";

function Dashboard(){
    const [schools, setSchools] = useState([]);

    useEffect(()=>{
        loadSchools();

    },[]);
    const loadSchools = async()=>{
        try {
            const res = await getSchools();
            setSchools(Array.isArray(res.data) ? res.data : []);
        } catch (error) {
            console.error("Error loading schools:", error);
            setSchools([]);
        }
    }
    const handleDelete = async(id)=>{
        if(window.confirm("Are you sure you want to delete this school?")){
            await deleteSchool(id);
            loadSchools();
        }
    }
    return(
        <div>
            <h1>Dashboard</h1>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Location</th>
                        <th>Phone</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {schools.map((School)=>(
                        <tr key={School.id}>
                        <td>{School.name}</td>
                        <td>{School.location}</td>
                        <td>{School.phone}</td>
                        <td>
                            <Link to={`/edit/${School.id}`}><button>Edit</button></Link>
                            <button onClick={() => handleDelete(School.id)}>Delete</button>
                        </td>
                    </tr>
                    ))}
                    
                </tbody>
            </table>
        </div>
    )
}
export default Dashboard;