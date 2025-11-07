import React, { useEffect, useState } from "react";
import axios from "axios";

function MyRoomInfo({ user }) {
  const [roomInfo, setRoomInfo] = useState(null);

  useEffect(() => {
    const fetchMyRoom = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/student-book/myroom/${user.email}`
        );
        if (res.data.booked) {
          setRoomInfo(`${res.data.roomNumber} — ${res.data.block}`);
        }
      } catch (err) {
        console.error("Error fetching booked room:", err);
      }
    };

    if (user?.role === "student") fetchMyRoom();
  }, [user]);

  if (!roomInfo) return null;

  return (
    <span
      style={{
        marginLeft: "15px",
        padding: "4px 8px",
        background: "#007bff",
        color: "white",
        borderRadius: "5px",
        fontSize: "0.9rem",
      }}
    >
      Room {roomInfo.room} — {roomInfo.block}
    </span>
  );
}

export default MyRoomInfo;
