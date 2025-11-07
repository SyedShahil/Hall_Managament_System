import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentComplaints({ user }) {
  const [complaints, setComplaints] = useState([]);
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/complaints/myComplaints/${user.email}`
      );
      setComplaints(res.data);
    } catch (err) {
      console.error("Error fetching complaints:", err);
    }
  };

  useEffect(() => {
    if (user) fetchComplaints();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/complaints/create", {
        studentEmail: user.email,
        type,
        description,
      });
      alert("Complaint submitted successfully!");
      setType("");
      setDescription("");
      fetchComplaints();
    } catch (err) {
      alert("Failed to submit complaint");
    }
  };

  const markComplete = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/complaints/complete/${id}`);
      fetchComplaints();
    } catch (err) {
      alert("Error marking complete");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📝 Raise a Complaint</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          style={{ padding: "6px", marginRight: "10px" }}
        >
          <option value="">-- Select Issue Type --</option>
          <option value="Water Problem">Water Problem</option>
          <option value="Electricity Problem">Electricity Problem</option>
          <option value="Light Issue">Light Issue</option>
          <option value="Switch Issue">Switch Issue</option>
          <option value="Fan Issue">Fan Issue</option>
          <option value="Room Disturbance">Room Disturbance</option>
          <option value="Cleanliness">Cleanliness</option>
          <option value="Outpass Issue">Outpass Issue</option>
        </select>

        <input
          type="text"
          placeholder="Describe the issue..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: "6px", width: "300px", marginRight: "10px" }}
          required
        />

        <button
          type="submit"
          style={{
            background: "#007bff",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "5px",
          }}
        >
          Submit
        </button>
      </form>

      <h3>📋 My Complaints</h3>
      <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", marginTop: "10px" }}
      >
        <thead>
          <tr>
            <th>Type</th>
            <th>Description</th>
            <th>Status</th>
            <th>Reply</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {complaints.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No complaints yet.
              </td>
            </tr>
          ) : (
            complaints.map((c) => (
              <tr key={c._id}>
                <td>{c.type}</td>
                <td>{c.description}</td>
                <td>{c.status}</td>
                <td>{c.reply || "No reply yet"}</td>
                <td>
                  {c.status !== "Completed" && (
                    <button
                      onClick={() => markComplete(c._id)}
                      style={{
                        background: "#28a745",
                        color: "white",
                        border: "none",
                        padding: "4px 10px",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Mark as Completed
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentComplaints;
