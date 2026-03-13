import { useState, useEffect } from "react";
import { getSchools } from "../api/StudentApi";

function Home(){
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
    return (
        <div>
            <h2>STUDENT LIST</h2>
            <ul>
                {schools.map((school)=>(
                    <li key={school.id}>{school.name}- {school.location}-{school.phone}</li>
                
                ))}
                
            </ul>
        </div>
    )
}
export default Home;