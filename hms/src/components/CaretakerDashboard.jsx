// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function CaretakerDashboard({ user }) {
//   const [block, setBlock] = useState("BH1");
//   const [roomNumber, setRoomNumber] = useState("");
//   const [capacity, setCapacity] = useState("");
//   const [rooms, setRooms] = useState([]);

//   // Fetch existing rooms for caretaker
//   const fetchRooms = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/rooms/list", {
//         params: { email: user.email },
//       });
//       setRooms(res.data);
//     } catch (err) {
//       console.error("Error fetching rooms:", err);
//     }
//   };

//   useEffect(() => {
//     fetchRooms();
//   }, []);

//   // Add or update room
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/rooms/addOrUpdate",
//         {
//           caretakerEmail: user.email,
//           block,
//           roomNumber,
//           capacity: Number(capacity),
//         }
//       );
//       alert(res.data.message);
//       fetchRooms();
//       setRoomNumber("");
//       setCapacity("");
//     } catch (err) {
//       console.error("Error adding/updating room:", err);
//       alert("Failed to add or update room");
//     }
//   };

//   return (
//     <div className="container" style={{ padding: "20px" }}>
//       <h2>🏠 Caretaker Dashboard</h2>
//       <p>
//         Welcome, <strong>{user.name}</strong> ({user.email})
//       </p>

//       <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
//         <div>
//           <label>Block: </label>
//           <select value={block} onChange={(e) => setBlock(e.target.value)}>
//             <option value="BH1">BH1</option>
//             <option value="BH2">BH2</option>
//             <option value="GH1">GH1</option>
//             <option value="GH2">GH2</option>
//           </select>
//         </div>

//         <div style={{ marginTop: "10px" }}>
//           <label>Room Number: </label>
//           <input
//             type="text"
//             value={roomNumber}
//             onChange={(e) => setRoomNumber(e.target.value)}
//             required
//           />
//         </div>

//         <div style={{ marginTop: "10px" }}>
//           <label>Capacity: </label>
//           <input
//             type="number"
//             value={capacity}
//             onChange={(e) => setCapacity(e.target.value)}
//             required
//           />
//         </div>

//         <button type="submit" style={{ marginTop: "15px" }}>
//           Add / Update Room
//         </button>
//       </form>

//       <h3 style={{ marginTop: "30px" }}>Existing Rooms</h3>
//       <table
//         border="1"
//         cellPadding="8"
//         style={{ width: "100%", marginTop: "10px" }}
//       >
//         <thead>
//           <tr>
//             <th>Block</th>
//             <th>Room Number</th>
//             <th>Capacity</th>
//             <th>Occupied</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rooms.length === 0 ? (
//             <tr>
//               <td colSpan="4" style={{ textAlign: "center" }}>
//                 No rooms yet
//               </td>
//             </tr>
//           ) : (
//             rooms.map((room) => (
//               <tr key={room._id}>
//                 <td>{room.block}</td>
//                 <td>{room.roomNumber}</td>
//                 <td>{room.capacity}</td>
//                 <td>{room.occupied}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default CaretakerDashboard;
import React, { useEffect, useState } from "react";
import axios from "axios";
import { signOutUser } from "../firebaseConfig";
import { useNavigate } from "react-router-dom";

function CaretakerDashboard({ user }) {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [block, setBlock] = useState("BH1");
  const [roomNumber, setRoomNumber] = useState("");
  const [capacity, setCapacity] = useState("");

  // ✅ Move useEffect to top, no conditional hooks
  useEffect(() => {
    if (user) {
      fetchRooms();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const fetchRooms = async () => {
    try {
      if (!user) return;
      const res = await axios.get("http://localhost:5000/api/rooms/list", {
        params: { email: user.email },
      });
      setRooms(res.data);
    } catch (err) {
      console.error("Error fetching rooms:", err);
    }
  };

  const handleLogout = async () => {
    await signOutUser();
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/rooms/addOrUpdate",
        {
          caretakerEmail: user.email,
          block,
          roomNumber,
          capacity: Number(capacity),
        }
      );
      alert(res.data.message);
      fetchRooms();
      setRoomNumber("");
      setCapacity("");
    } catch (err) {
      console.error("Error adding/updating room:", err);
      alert("Failed to add or update room");
    }
  };

  // ✅ Return early if user is null (after hooks)
  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>Loading...</h2>
        <p>Please login again if not redirected automatically.</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>🏠 Caretaker Dashboard</h2>
        <button
          onClick={handleLogout}
          style={{
            background: "red",
            color: "white",
            padding: "5px 10px",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Logout
        </button>
      </div>

      <p>
        Welcome, <strong>{user.name}</strong> ({user.email})
      </p>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        <div>
          <label>Block: </label>
          <select value={block} onChange={(e) => setBlock(e.target.value)}>
            <option value="BH1">BH1</option>
            <option value="BH2">BH2</option>
            <option value="GH1">GH1</option>
            <option value="GH2">GH2</option>
          </select>
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Room Number: </label>
          <input
            type="text"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Capacity: </label>
          <input
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: "15px" }}>
          Add / Update Room
        </button>
      </form>

      <h3 style={{ marginTop: "30px" }}>Existing Rooms</h3>
      <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", marginTop: "10px" }}
      >
        <thead>
          <tr>
            <th>Block</th>
            <th>Room Number</th>
            <th>Capacity</th>
            <th>Occupied</th>
          </tr>
        </thead>
        <tbody>
          {rooms.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No rooms yet
              </td>
            </tr>
          ) : (
            rooms.map((room) => (
              <tr key={room._id}>
                <td>{room.block}</td>
                <td>{room.roomNumber}</td>
                <td>{room.capacity}</td>
                <td>{room.occupied}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CaretakerDashboard;
