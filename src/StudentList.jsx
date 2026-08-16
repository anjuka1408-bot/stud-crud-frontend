import { useEffect, useState } from "react";

function StudentList() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://stud-crud-backend.onrender.com/students")
            .then((res) => res.json())
            .then((data) => {
                setStudents(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <p className="status-text">Loading students...</p>;
    if (error) return <p className="status-text">Error fetching students: {error}</p>;

    return (
        <div>
            <h2>All Students</h2>
            {students.length === 0 ? (
                <p className="status-text">No students found.</p>
            ) : (
                <table>
                    <thead>
                    <tr>
                        <th>Roll No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Branch</th>
                    </tr>
                    </thead>
                    <tbody>
                    {students.map((s) => (
                        <tr key={s.rollno}>
                            <td><span className="roll-badge">{s.rollno}</span></td>
                            <td>{s.name}</td>
                            <td>{s.email}</td>
                            <td>{s.mobile}</td>
                            <td>{s.branch}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default StudentList;
