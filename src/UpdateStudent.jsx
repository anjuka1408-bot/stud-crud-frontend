import { useState } from "react";

function UpdateStudent() {
    const [rollno, setRollno] = useState("");
    const [student, setStudent] = useState({
        name: "",
        email: "",
        mobile: "",
        branch: "",
    });
    const [loaded, setLoaded] = useState(false);

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleLoad = async () => {
        if (!rollno) return;
        try {
            const response = await fetch(`https://stud-crud-backend.onrender.com/students/${rollno}`);
            if (response.ok) {
                const data = await response.json();
                setStudent({
                    name: data.name || "",
                    email: data.email || "",
                    mobile: data.mobile || "",
                    branch: data.branch || "",
                });
                setLoaded(true);
            } else {
                alert("Student not found");
                setLoaded(false);
            }
        } catch (err) {
            alert("Network error: " + err.message);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`https://stud-crud-backend.onrender.com/students/${rollno}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...student, rollno }),
            });

            if (response.ok) {
                alert("Student Updated!");
            } else {
                alert("Error updating student");
            }
        } catch (err) {
            alert("Network error: " + err.message);
        }
    };

    return (
        <div>
            <h2>Update Student</h2>
            <div>
                <label>Roll No:</label>
                <input
                    value={rollno}
                    onChange={(e) => {
                        setRollno(e.target.value);
                        setLoaded(false);
                    }}
                    required
                />
                <button type="button" onClick={handleLoad}>Load Student</button>
            </div>

            {loaded && (
                <form onSubmit={handleSubmit}>
                    <label>Name:</label>
                    <input name="name" value={student.name} onChange={handleChange} required />

                    <label>Email:</label>
                    <input name="email" value={student.email} onChange={handleChange} required />

                    <label>Mobile:</label>
                    <input name="mobile" value={student.mobile} onChange={handleChange} required />

                    <label>Branch:</label>
                    <input name="branch" value={student.branch} onChange={handleChange} required />

                    <button type="submit">Update</button>
                </form>
            )}
        </div>
    );
}

export default UpdateStudent;
