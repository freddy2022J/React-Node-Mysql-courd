import { useState, useEffect } from "react";
import { getOneSchool,updateSchool } from "../api/StudentApi";
import { useParams, useNavigate } from "react-router-dom";



function Edit(){
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    location: "",
    phone: "",
  });
  useEffect(()=>{
    loadSchool();
  },[]);
  const loadSchool = async()=>{
    const res = await getOneSchool(id);
    setForm(res.data);
  };
  const handleChange = (e)=> setForm({...form,[e.target.name]: e.target.value});
  const handleSubmit = async(e)=>{
    e.preventDefault();
    await updateSchool(id,form);
    navigate("/dashboard");
  };
  return(
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" name="name" value={form.name}  onChange={handleChange}/>
            <input type="text" name="location" value={form.location}  onChange={handleChange}/>
            <input type="number" name="phone" value={form.phone} onChange={handleChange}/>
            <button type="submit">Update</button>
        </form>
    </div>
  )
}
export default Edit;