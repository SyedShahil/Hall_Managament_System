import React, { useEffect, useState } from "react";
import axios from "axios";

function WardenDashboard({ user }) {
  const [summary, setSummary] = useState(null);
  const [roomData, setRoomData] = useState([]);

  const fetchDashboard = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/warden/dashboard");
      setSummary(res.data.summary);
      setRoomData(res.data.roomData);
    } catch (error) {
      console.error("Error fetching warden dashboard:", error);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (!user || user.role !== "warden") {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Access Denied ❌</h2>
        <p>Only the warden can access this page.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>🏫 Warden Dashboard</h2>

      {summary && (
        <div
          style={{
            display: "flex",
            gap: "20px",
            margin: "20px 0",
            justifyContent: "space-around",
          }}
        >
          <div
            style={{
              background: "#007bff",
              color: "white",
              padding: "10px 20px",
              borderRadius: "10px",
            }}
          >
            <h3>Total Rooms</h3>
            <p>{summary.totalRooms}</p>
          </div>
          <div
            style={{
              background: "#28a745",
              color: "white",
              padding: "10px 20px",
              borderRadius: "10px",
            }}
          >
            <h3>Total Capacity</h3>
            <p>{summary.totalCapacity}</p>
          </div>
          <div
            style={{
              background: "#ffc107",
              color: "black",
              padding: "10px 20px",
              borderRadius: "10px",
            }}
          >
            <h3>Occupied</h3>
            <p>{summary.totalOccupied}</p>
          </div>
          <div
            style={{
              background: "#e63946",
              color: "white",
              padding: "10px 20px",
              borderRadius: "10px",
            }}
          >
            <h3>Vacant</h3>
            <p>{summary.totalVacant}</p>
          </div>
        </div>
      )}

      <h3>📋 Room-wise Details</h3>
      <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", marginTop: "15px", borderCollapse: "collapse" }}
      >
        <thead style={{ background: "#ddd" }}>
          <tr>
            <th>Block</th>
            <th>Room Number</th>
            <th>Capacity</th>
            <th>Occupied</th>
            <th>Vacancies</th>
            <th>Students</th>
          </tr>
        </thead>
        <tbody>
          {roomData.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No room data found.
              </td>
            </tr>
          ) : (
            roomData.map((room) => (
              <tr key={room._id}>
                <td>{room.block}</td>
                <td>{room.roomNumber}</td>
                <td>{room.capacity}</td>
                <td>{room.occupied}</td>
                <td>{room.vacancies}</td>
                <td>
                  {room.students.length > 0 ? (
                    room.students.map((s) => (
                      <div key={s.email}>
                        {s.name} ({s.email})
                      </div>
                    ))
                  ) : (
                    <span>—</span>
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

export default WardenDashboard;
