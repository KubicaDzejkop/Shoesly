import { Link } from "react-router-dom";


const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">Shoesly</Link>

                <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/products">Women</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/cart">Men</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/contact">Kids</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/contact">Sale</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/contact">Accessories</Link></li>
                        <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <form class="form-inline">
                    <input class="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search"></input>
                </form>
            </div>
        </nav>
    )
}

export default Navbar