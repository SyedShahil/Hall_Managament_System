// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function ComplaintDashboard({ user }) {
//   const [complaints, setComplaints] = useState([]);

//   // Fetch all complaints for caretaker/warden
//   const fetchComplaints = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/complaints/all");
//       setComplaints(res.data);
//     } catch (error) {
//       console.error("Error fetching complaints:", error);
//     }
//   };

//   useEffect(() => {
//     if (user?.role === "caretaker" || user?.role === "warden") {
//       fetchComplaints();
//     }
//   }, [user]);

//   // Handle reply / status update
//   const handleUpdate = async (id) => {
//     const reply = prompt("Enter your reply or update note:");
//     if (!reply) return;

//     try {
//       await axios.put(`http://localhost:5000/api/complaints/reply/${id}`, {
//         reply,
//         status: "In Progress",
//       });
//       alert("Reply added successfully!");
//       fetchComplaints();
//     } catch (err) {
//       alert("Error updating complaint");
//     }
//   };

//   if (!user || (user.role !== "caretaker" && user.role !== "warden")) {
//     return (
//       <div style={{ textAlign: "center", marginTop: "50px" }}>
//         <h2>Access Denied ❌</h2>
//         <p>Only caretaker or warden can access this page.</p>
//       </div>
//     );
//   }

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>
//         🧾 {user.role === "warden" ? "Warden" : "Caretaker"} Complaint Dashboard
//       </h2>

//       <table
//         border="1"
//         cellPadding="8"
//         style={{ width: "100%", marginTop: "20px" }}
//       >
//         <thead style={{ background: "#ddd" }}>
//           <tr>
//             <th>Student</th>
//             <th>Block</th>
//             <th>Room</th>
//             <th>Type</th>
//             <th>Description</th>
//             <th>Status</th>
//             <th>Reply</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {complaints.length === 0 ? (
//             <tr>
//               <td colSpan="8" style={{ textAlign: "center" }}>
//                 No complaints found.
//               </td>
//             </tr>
//           ) : (
//             complaints.map((c) => (
//               <tr key={c._id}>
//                 <td>{c.studentName || "N/A"}</td>
//                 <td>{c.block}</td>
//                 <td>{c.roomNumber}</td>
//                 <td>{c.type}</td>
//                 <td>{c.description}</td>
//                 <td>{c.status}</td>
//                 <td>{c.reply || "No reply yet"}</td>
//                 <td>
//                   {c.status !== "Completed" && (
//                     <button
//                       onClick={() => handleUpdate(c._id)}
//                       style={{
//                         background: "#007bff",
//                         color: "white",
//                         border: "none",
//                         padding: "5px 10px",
//                         borderRadius: "5px",
//                         cursor: "pointer",
//                       }}
//                     >
//                       Reply / Update
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default ComplaintDashboard;
import React, { useEffect, useState } from "react";
import axios from "axios";

function ComplaintDashboard({ user }) {
  const [complaints, setComplaints] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState("All"); // 🧩 Filter state

  // 🧠 Fetch all complaints for caretaker/warden
  const fetchComplaints = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/complaints/all");
      setComplaints(res.data);
    } catch (error) {
      console.error("Error fetching complaints:", error);
    }
  };

  useEffect(() => {
    if (user?.role === "caretaker" || user?.role === "warden") {
      fetchComplaints();
    }
  }, [user]);

  // ✏️ Handle reply / status update
  const handleUpdate = async (id) => {
    const reply = prompt("Enter your reply or update note:");
    if (!reply) return;

    try {
      await axios.put(`http://localhost:5000/api/complaints/reply/${id}`, {
        reply,
        status: "In Progress",
      });
      alert("Reply added successfully!");
      fetchComplaints();
    } catch (err) {
      alert("Error updating complaint");
    }
  };

  if (!user || (user.role !== "caretaker" && user.role !== "warden")) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Access Denied ❌</h2>
        <p>Only caretaker or warden can access this page.</p>
      </div>
    );
  }

  // 🧩 Filter complaints by selected block
  const filteredComplaints =
    selectedBlock === "All"
      ? complaints
      : complaints.filter((c) => c.block === selectedBlock);

  return (
    <div style={{ padding: "20px" }}>
      <h2>
        🧾 {user.role === "warden" ? "Warden" : "Caretaker"} Complaint Dashboard
      </h2>

      {/* 🧭 Block Filter Dropdown */}
      <div style={{ margin: "15px 0" }}>
        <label style={{ marginRight: "10px", fontWeight: "bold" }}>
          Filter by Block:
        </label>
        <select
          value={selectedBlock}
          onChange={(e) => setSelectedBlock(e.target.value)}
          style={{
            padding: "6px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        >
          <option value="All">All</option>
          <option value="BH1">BH1</option>
          <option value="BH2">BH2</option>
          <option value="GH1">GH1</option>
          <option value="GH2">GH2</option>
        </select>
      </div>

      {/* 🧾 Complaints Table */}
      <table
        border="1"
        cellPadding="8"
        style={{
          width: "100%",
          marginTop: "10px",
          borderCollapse: "collapse",
          border: "1px solid #ccc",
        }}
      >
        <thead style={{ background: "#ddd" }}>
          <tr>
            <th>Student</th>
            <th>Block</th>
            <th>Room</th>
            <th>Type</th>
            <th>Description</th>
            <th>Status</th>
            <th>Reply</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredComplaints.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No complaints found.
              </td>
            </tr>
          ) : (
            filteredComplaints.map((c) => (
              <tr key={c._id}>
                <td>{c.studentName || "N/A"}</td>
                <td>{c.block}</td>
                <td>{c.roomNumber}</td>
                <td>{c.type}</td>
                <td>{c.description}</td>
                <td>{c.status}</td>
                <td>{c.reply || "No reply yet"}</td>
                <td>
                  {c.status !== "Completed" && (
                    <button
                      onClick={() => handleUpdate(c._id)}
                      style={{
                        background: "#007bff",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Reply / Update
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

export default ComplaintDashboard;
