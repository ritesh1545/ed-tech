import { useEffect, useState } from "react";
import { useCourses } from "../hooks/useCourses";
import { Link } from "react-router-dom";

export default function Courses() {
  const { courses, fetchCourses } = useCourses();

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  let filtered = (courses || []).filter((c) =>
    (c.title || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={page}>
      <h1 style={title}>Sky Tech Courses</h1>

      <input
        style={input}
        placeholder="Search knowledge..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={list}>
        {filtered.map((c) => (
          <div key={c.id} style={card}>
            <div>
              <h3>{c.title}</h3>
              <p style={meta}>{c.level}</p>
            </div>

            <div>
              <p style={price}>₹{c.price}</p>
              <Link to={`/courses/${c.id}`}>
                <button style={btn}>study</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const page = {
  maxWidth: "900px",
  margin: "40px auto",
  padding: "20px",
  background: "#b4cdf2",
  borderRadius: "10px",
};

const title = {
  textAlign: "center",
  color: "#205ab1",
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "20px",
  borderRadius: "6px",
  border: "1px solid #ddd",
};

const list = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const card = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px",
  background: "#534be7",
  borderRadius: "8px",
};

const meta = {
  color: "#191c21",
};

const price = {
  fontWeight: "bold",
};

const btn = {
  background: "#0e37a0",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: "5px",
};