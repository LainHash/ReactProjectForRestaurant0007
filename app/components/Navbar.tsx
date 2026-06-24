import { NavLink, Link } from "react-router";

export function Navbar() {
    return (
        <div className="navbar navbar-expand-lg bg-light navbar-light">
            <div className="container-fluid">
                <Link to="/" className="navbar-brand">Burger <span>King</span></Link>
                <button type="button" className="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse justify-content-between" id="navbarCollapse">
                    <div className="navbar-nav ml-auto">
                        <NavLink to="/" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
                        <NavLink to="/about" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}>About</NavLink>
                        <NavLink to="/feature" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}>Feature</NavLink>
                        <NavLink to="/team" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}>Chef</NavLink>
                        <NavLink to="/menu" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}>Menu</NavLink>
                        <NavLink to="/booking" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}>Booking</NavLink>
                        <div className="nav-item dropdown">
                            <a href="#" className="nav-link dropdown-toggle" data-toggle="dropdown">Pages</a>
                            <div className="dropdown-menu">
                                <Link to="/blog" className="dropdown-item">Blog Grid</Link>
                                <Link to="/single" className="dropdown-item">Blog Detail</Link>
                            </div>
                        </div>
                        <NavLink to="/contact" className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}>Contact</NavLink>
                    </div>
                </div>
            </div>
        </div>
    );
}
