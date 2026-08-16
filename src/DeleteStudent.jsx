import { useState } from "react";

function DeleteStudent() {
    const [rollno, setRollno] = useState("");

    const handleDelete = async () => {
        try {
            const response = await fetch(`https://stud-crud-backend.onrender.com/students/${rollno}`, {
                method: "DELETE",
            });

            if (response.ok) {
                alert("Student Deleted!");
            } else {
                alert("Error deleting student");
            }
        } catch (err) {
            alert("Network error: " + err.message);
        }
    };

    return (
        <div>
            <h2>Delete Student</h2>
            <input
                placeholder="Enter Roll No"
                value={rollno}
                onChange={(e) => setRollno(e.target.value)}
            />
            <button onClick={handleDelete}>Delete</button>
        </div>
    );
}

export default DeleteStudent;
