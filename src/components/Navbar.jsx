import {useState} from "react";

function Navbar(){
    const [menuOpen,setMenuOpen]=useState(false);

    return(
        <nav className="navbar">
            <div className="logo">SWYNEX</div>

            <ul className={menuOpen ? "nav-links active":"nav-links"}>
                <li><a href="#home">Home</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
            
            <div className="menu-icon" onClick={()=>setMenuOpen(!menuOpen)}>
            </div>
        </nav>
    )
}

export default Navbar;