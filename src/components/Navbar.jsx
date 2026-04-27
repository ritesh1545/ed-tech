import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={nav}>
      <div style={logo}>Sky Tech Education</div>

      <div style={links}>
        <Link to="/" style={{color:"black"}}>Home</Link>
        <Link to="/courses"style={{color:"black"}}>Education</Link>

        {user && (user.role === "teacher" || user.role === "admin") && (
          <Link to="/dashboard">Teacher Panel</Link>
        )}

        {!user && <Link to="/login"style={{color:"black"}}>Login</Link>}

        {user && (
          <>
            <span style={userText}>🙏 {user.role}</span>
            <button onClick={handleLogout} style={btn}>
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 30px",
  background: "#71a2ec",
  color: "#234d74",
};

const logo = {
  fontSize: "22px",
  fontWeight: "bold",
};

const links = {
  display: "flex",
  gap: "15px",
  alignItems: "center",
};

const userText = {
  color: "#facc15",
};

const btn = {
  background: "#facc15",
  border: "none",
  padding: "6px 10px",
  borderRadius: "5px",
};