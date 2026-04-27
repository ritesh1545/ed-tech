import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Explore</h1>

      <Link to="/courses" style={styles.btn}>Browse Courses</Link>

      <br />

      <Link to="/login" style={styles.btn}>Login</Link>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    backgroundImage: "url('https://studytechnext.com/wp-content/uploads/2024/11/Apple-Intelligence-How-AI-Will-Become-as-Essential-as-Word-Processing-in-Everyday-Tech.webp')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
  },

  title: {
    fontSize: "80px",
    fontWeight: "bold",
    marginBottom: "30px",
    textShadow: "2px 2px 10px rgba(0,0,0,0.7)",
   
  },

  btn: {
    background: "blue",
    color: "black",
    padding: "10px 20px",
    margin: "10px",
    textDecoration: "none",
    borderRadius: "5px",
    fontWeight: "bold",
  },
};