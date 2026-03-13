import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import AddSchool from './pages/AddSchool'
import Home from './pages/Home'
import Edit from './pages/Edit'



function App() {

  return(
    <BrowserRouter>
    <Navbar/>
    <div>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/add-school" element={<AddSchool/>}/>
        <Route path="/edit/:id" element={<Edit/>}/>
       </Routes>
       </div>
    </BrowserRouter>
  )
}


export default App
