import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../../../public/Logo/Logo_White.png";
import useScroll from "../../Hook/UseScroll";
import Button from "../UI/Button";
import SearchBar from "../UI/Searchbar";
import CartWidget from "../CartWidget/CartWidget";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
    const isScrolled = useScroll();
    const navigate = useNavigate();

    const { user, loading, logout } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);

    const handleSearch = (query) => {
        console.log("Searching:", query);
    };

    const handleLogout = async () => {
        try {
            await logout();
            setMenuOpen(false);
            navigate("/");
        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    return (
        <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>

            {/* Navbar Logo */}
            <div className="navbar-left">
                <Button variant="logo" href="/">
                    <img src={logo} alt="RePlay Logo" className="navbar-logo" />
                </Button>
            </div>

            {/* Navbar Links */}
            <nav className="navbar-center">
                <Button text="GAMES" variant="nav" href="/category/games" />
                <Button text="CONSOLES" variant="nav" href="/category/consoles" />
                <Button text="ACCESSORIES" variant="nav" href="/category/accessories" />
                <Button text="PERIPHERALS" variant="nav" href="/category/peripherals" />
            </nav>

            {/* Navbar Search, User and Cart */}
            <div className="navbar-right">

                <SearchBar onSearch={handleSearch} />

                {/* User Menu */}
                {!loading && (
                    <div className="navbar-user-menu">


                        <Button
                            variant="nav"
                            className={`navbar-user-icon ${menuOpen ? "active" : ""}`}
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="User menu"
                            aria-expanded={menuOpen}
                            aria-haspopup="true"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="8" r="4" />
                                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                            </svg>
                        </Button>



                        {menuOpen && (
                            <div className="navbar-dropdown">

                                {user ? (
                                    <>
                                        <span className="navbar-dropdown-email">
                                            {user.email}
                                        </span>

                                        <Button
                                            variant="dropdown"
                                            text="Logout"
                                            onClick={handleLogout}
                                        />
                                    </>
                                ) : (
                                    <>
                                        <Button
                                            variant="dropdown"
                                            text="Sign In"
                                            href="/login"
                                            onClick={() => setMenuOpen(false)}
                                        />

                                        <Button
                                            variant="dropdown"
                                            text="Sign Up"
                                            href="/register"
                                            onClick={() => setMenuOpen(false)}
                                        />
                                    </>
                                )}

                            </div>
                        )}


                    </div>
                )}

                <CartWidget />

            </div>

        </header>
    );
}

export default Navbar;