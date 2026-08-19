import logo from "../assets/carewise-navbar-logo.png";

function Logo({ className = "" }) {
    return (
        <img
            src={logo}
            alt="CareWise"
            className={`carewise-navbar-logo ${className}`}
        />
    );
}

export default Logo;
