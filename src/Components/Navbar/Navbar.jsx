import "./Navbar.css";
import logo from "../../../public/Logo/Logo_White.png";
import useScroll from "../../Hook/UseScroll";
import Button from "../UI/Button";
import SearchBar from "../UI/Searchbar";
import CartWidget from "../CartWidget/CartWidget";

function Navbar() {
    const isScrolled = useScroll();

    const handleSearch = (query) => {
        console.log("Searching:", query);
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

            {/* Navbar Search and Cart */}
            <div className="navbar-right">
                <SearchBar onSearch={handleSearch} />
                <CartWidget />
            </div>

        </header>
    );
}

export default Navbar;