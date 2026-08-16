import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./Home";
import RegistrationForm from "./RegistrationForm";
import StudentList from "./StudentList";
import UpdateStudent from "./UpdateStudent";
import DeleteStudent from "./DeleteStudent";
import "./App.css";

function App() {
  return (
    <Router>
      <div>
        <p className="site-eyebrow">SS IT Solutions — Student Register</p>
        <nav>
          <ul>
            <li><NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink></li>
            <li><NavLink to="/register" className={({ isActive }) => (isActive ? "active" : "")}>Register</NavLink></li>
            <li><NavLink to="/students" className={({ isActive }) => (isActive ? "active" : "")}>All Students</NavLink></li>
            <li><NavLink to="/update" className={({ isActive }) => (isActive ? "active" : "")}>Update</NavLink></li>
            <li><NavLink to="/delete" className={({ isActive }) => (isActive ? "active" : "")}>Delete</NavLink></li>
          </ul>
        </nav>

        <main className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<RegistrationForm />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/update" element={<UpdateStudent />} />
            <Route path="/delete" element={<DeleteStudent />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
