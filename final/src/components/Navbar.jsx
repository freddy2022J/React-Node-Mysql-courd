import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar(){
    return(
        <nav>
            <Link to ="/">Home</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/add-school">Add School</Link>
                    
        </nav>
    )
}
export default Navbar;