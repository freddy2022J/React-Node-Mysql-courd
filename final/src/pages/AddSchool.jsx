import { useState } from "react";
import { registerSchool } from "../api/StudentApi";
import { useNavigate } from "react-router-dom";

function AddSchool(){
    const [form, setForm] = useState ({
        name : "",
        location: "",
        phone: ""
    });

    const navigate = useNavigate();
    const handleChange = (e)=> setForm({...form,[e.target.name]: e.target.value});

    const handleSubmit = async(e)=>{
        e.preventDefault();
        await registerSchool(form);
        navigate("/dashboard");
    };

    return(
        <div>
            <form onSubmit={handleSubmit}> 
                <input type="text" name="name" placeholder="name" onChange={handleChange}/> 
                <input type="text" name="location" placeholder="location" onChange={handleChange}/> 
                <input type="number" name="phone" placeholder="phone" onChange={handleChange}/> 
                <button type="submit">Submit</button> 
            </form>
        </div>
    );

}
export default AddSchool;