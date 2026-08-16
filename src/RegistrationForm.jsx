import { useState } from "react";

function RegistrationForm() {
    const [student, setStudent] = useState({
        rollno: "",
        name: "",
        mobile: "",
        email: "",
        branch: "",
    });

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch("https://stud-crud-backend.onrender.com/students", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(student),
            });

            if (response.ok) {
                alert("Student Registered!");
                setStudent({ rollno: "", name: "", mobile: "", email: "", branch: "" });
            } else {
                alert("Error registering student");
            }
        } catch (err) {
            alert("Network error: " + err.message);
        }
    };

    return (
        <div>
            <h2>Student Registration</h2>
            <form onSubmit={handleSubmit}>
                <label>Roll No:</label>
                <input name="rollno" value={student.rollno} onChange={handleChange} required />

                <label>Name:</label>
                <input name="name" value={student.name} onChange={handleChange} required />

                <label>Mobile:</label>
                <input name="mobile" value={student.mobile} onChange={handleChange} required />

                <label>Email:</label>
                <input name="email" value={student.email} onChange={handleChange} required />

                <label>Branch:</label>
                <input name="branch" value={student.branch} onChange={handleChange} required />

                <button type="submit">Register</button>
            </form>
        </div>
    );
}

export default RegistrationForm;
