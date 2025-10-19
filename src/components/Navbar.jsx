import { Link } from "react-router-dom";
import { BsPerson, BsCart, BsSearch } from 'react-icons/bs';
import './Navbar.css';

const Navbar = () => {
    return (
        <header>
            <div className="py-2">
                <div className="container">
                    <div className="row align-items-center g-2">
                        <div className="col-6 col-md-3">
                            <Link className="navbar-brand fw-bold fs-1 fst-italic" to="/">Shoesly</Link>
                        </div>

                        <div className="col-6 col-md-3 order-2 order-md-3 d-flex justify-content-end gap-3">
                            <Link to="/account" aria-label="Account"><BsPerson size={22} /></Link>
                            <Link to="/cart" aria-label="Cart"><BsCart size={22} /></Link>
                        </div>

                        <div className="col-12 col-md-6 order-3 order-md-2">
                            <form role="search" className="d-flex">
                                <div className="input-group">
                                    <span className="input-group-text bg-white"><BsSearch /></span>
                                    <input type="search" className="form-control" placeholder="Search" aria-label="Search" autoComplete="off" />
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
                <div className="container">
                    <button className="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse justify-content-center" id="mainNav">
                        <ul className="navbar-nav gap-lg-5 fs-5">
                            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/women">Women</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/men">Men</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/kids">Kids</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/sale">Sale</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/accessories">Accessories</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;