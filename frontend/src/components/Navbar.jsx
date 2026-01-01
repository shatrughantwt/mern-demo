import { NavLink } from "react-router-dom"

export default function Navbar() {
  return (
    <header>
        <div className="flex justify-around">
            <div>Boruto</div>
            <nav>
                <ul className="flex gap-6">
                    <li><NavLink to="/">Home</NavLink></li>
                    <li><NavLink to="/about">About</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>
                    <li><NavLink to="/service">Service</NavLink></li>
                    
                </ul>
            </nav>
            <div>
                <ul className="flex gap-6">
                    <li><NavLink to="/register">Register</NavLink></li>
                    <li><NavLink to="/login">Login</NavLink></li>
                </ul>
            </div>
        </div>
    </header>
  )
}
