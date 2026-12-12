
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";
import Button from "../UI/Button";

function Login() {
    const { login } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");

        try {
            setLoading(true);

            await login(email, password);

            navigate(location.state?.from || "/");
        } catch (error) {
            console.error("Login error:", error);

            if (
                error.code === "auth/invalid-credential" ||
                error.code === "auth/user-not-found" ||
                error.code === "auth/wrong-password"
            ) {
                setError("Invalid email or password.");
            } else if (error.code === "auth/invalid-email") {
                setError("Please enter a valid email address.");
            } else {
                setError("Unable to log in. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="Login">
            <div className="Login-Container">

                <h1 className="Login-Title">Welcome Back</h1>

                <form className="Login-Form" onSubmit={handleSubmit}>

                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />

                    {error && (
                        <p className="Login-Error">{error}</p>
                    )}


                    <Button
                        variant="login"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </Button>

                </form>

                <p className="Login-Register">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

            </div>
        </section>
    );
}

export default Login;