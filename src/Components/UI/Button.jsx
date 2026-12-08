import { Link } from "react-router-dom";
import "./Button.css";

function Button({
    text,
    children,
    variant = "primary",
    onClick,
    href,
    type = "button",
    className = "",
    ...props
}) {
    if (href) {
        return (
            <Link
                to={href}
                className={`btn btn-${variant} ${className}`.trim()}
                onClick={onClick}
                {...props}
            >
                {children ?? text}
            </Link>
        );
    }

    return (
        <button
            className={`btn btn-${variant} ${className}`.trim()}
            type={type}
            onClick={onClick}
            {...props}
        >
            {children ?? text}
        </button>
    );
}

export default Button;