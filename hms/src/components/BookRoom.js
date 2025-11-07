import React, { useEffect, useState } from "react";
import axios from "axios";

function BookRoom({ user }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  // fetch vacant rooms
  const fetchVacantRooms = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/student-book/vacant"
      );
      setRooms(res.data);
    } catch (error) {
      console.error("Error fetching vacant rooms:", error);
    }
  };

  useEffect(() => {
    fetchVacantRooms();
  }, []);

  const handleBook = async (room) => {
    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/student-book/book",
        {
          email: user.email,
          block: room.block,
          roomNumber: room.roomNumber,
        }
      );
      alert(res.data.message);
      fetchVacantRooms(); // refresh list
    } catch (error) {
      console.error("Booking error:", error);
      alert(error.response?.data?.message || "Room booking failed");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Please log in to book a room.</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>🏠 Available Rooms</h2>
      <p>
        Logged in as: <strong>{user.name}</strong> ({user.email})
      </p>

      <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", marginTop: "20px", textAlign: "center" }}
      >
        <thead>
          <tr>
            <th>Block</th>
            <th>Room Number</th>
            <th>Capacity</th>
            <th>Occupied</th>
            <th>Vacancies</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rooms.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No vacant rooms available
              </td>
            </tr>
          ) : (
            rooms.map((room) => (
              <tr key={room._id}>
                <td>{room.block}</td>
                <td>{room.roomNumber}</td>
                <td>{room.capacity}</td>
                <td>{room.occupied}</td>
                <td>{room.capacity - room.occupied}</td>
                <td>
                  <button
                    disabled={loading}
                    onClick={() => handleBook(room)}
                    style={{
                      background: "#28a745",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    {loading ? "Booking..." : "Book"}
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BookRoom;
