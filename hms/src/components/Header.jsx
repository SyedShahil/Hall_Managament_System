// import React, { useEffect, useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import axios from "axios";
// import { signInWithGoogle, signOutUser } from "../firebaseConfig";

// function Header() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [user, setUser] = useState(null);

//   // Load user from localStorage when page refreshes
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) setUser(JSON.parse(storedUser));
//   }, []);

//   // 🟢 Google Login
//   const handleLogin = async () => {
//     try {
//       const { user: gUser, error } = await signInWithGoogle();
//       if (error) {
//         alert("Google sign-in failed.");
//         return;
//       }

//       // Send user data to backend
//       const res = await axios.post("http://localhost:5000/api/users/addUser", {
//         name: gUser.displayName,
//         email: gUser.email,
//         photoURL: gUser.photoURL,
//       });

//       const userData = res.data.user;
//       setUser(userData);
//       localStorage.setItem("user", JSON.stringify(userData));

//       // ✅ Redirect based on role
//       if (userData.role === "caretaker") {
//         navigate("/caretaker");
//       } else if (userData.role === "warden") {
//         navigate("/warden");
//       } else {
//         navigate("/student");
//       }
//     } catch (err) {
//       console.error("Error logging in:", err);
//       alert("Login failed. Please try again.");
//     }
//   };

//   // 🔴 Logout
//   const handleLogout = async () => {
//     try {
//       await signOutUser();
//     } catch (err) {
//       console.error("Error during sign out:", err);
//     }

//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/"); // Redirect to home/login page
//   };

//   return (
//     <header
//       style={{
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         background: "#333",
//         color: "white",
//         padding: "10px 20px",
//       }}
//     >
//       <h3>🏫 Hall Management System</h3>

//       {/* If logged in → show user + logout; else show login */}
//       {!user ? (
//         <button
//           onClick={handleLogin}
//           style={{
//             background: "#007bff",
//             border: "none",
//             color: "white",
//             padding: "6px 12px",
//             borderRadius: "5px",
//             cursor: "pointer",
//           }}
//         >
//           Login with Google
//         </button>
//       ) : (
//         <div style={{ display: "flex", alignItems: "center" }}>
//           <span style={{ marginRight: "15px" }}>
//             {user.name} ({user.role})
//           </span>
//           <button
//             onClick={handleLogout}
//             style={{
//               background: "#e63946",
//               border: "none",
//               color: "white",
//               padding: "6px 12px",
//               borderRadius: "5px",
//               cursor: "pointer",
//             }}
//           >
//             Logout
//           </button>
//         </div>
//       )}
//     </header>
//   );
// }

// export default Header;

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { signInWithGoogle, signOutUser } from "../firebaseConfig";
// import MyRoomInfo from "./MyRoomInfo";

// function Header() {
//   const navigate = useNavigate();

//   const [user, setUser] = useState(null);

//   // 🧠 Load user when page refreshes
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) setUser(JSON.parse(storedUser));
//   }, []);

//   // 🟢 Google Login
//   const handleLogin = async () => {
//     try {
//       const { user: gUser, error } = await signInWithGoogle();
//       if (error) {
//         alert("Google sign-in failed.");
//         return;
//       }

//       // Save user in backend
//       const res = await axios.post("http://localhost:5000/api/users/addUser", {
//         name: gUser.displayName,
//         email: gUser.email,
//         photoURL: gUser.photoURL,
//       });

//       const userData = res.data.user;
//       setUser(userData);
//       localStorage.setItem("user", JSON.stringify(userData));

//       // Redirect based on role
//       if (userData.role === "caretaker") navigate("/caretaker");
//       else if (userData.role === "warden") navigate("/warden");
//       else navigate("/student");
//     } catch (err) {
//       console.error("Login failed:", err);
//       alert("Login failed. Please try again.");
//     }
//   };

//   // 🔴 Logout
//   const handleLogout = async () => {
//     try {
//       await signOutUser();
//     } catch (err) {
//       console.error("Error during sign out:", err);
//     }
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/");
//   };

//   // 🧭 Go to Dashboard
//   const handleDashboard = () => {
//     if (!user) return;
//     if (user.role === "caretaker") navigate("/caretaker");
//     else if (user.role === "warden") navigate("/warden");
//     else navigate("/student");
//   };

//   // 🟡 Go to Book Room page (only for students)
//   const handleBookRoom = () => {
//     if (user?.role === "student") {
//       navigate("/book-room");
//     }
//   };

//   return (
//     <header
//       style={{
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         background: "#333",
//         color: "white",
//         padding: "10px 20px",
//       }}
//     >
//       <h3
//         style={{ cursor: "pointer", userSelect: "none" }}
//         onClick={() => navigate("/")}
//       >
//         🏫 Hall Management System
//       </h3>

//       {/* If no user → show Login button */}
//       {!user ? (
//         <button
//           onClick={handleLogin}
//           style={{
//             background: "#007bff",
//             border: "none",
//             color: "white",
//             padding: "6px 12px",
//             borderRadius: "5px",
//             cursor: "pointer",
//           }}
//         >
//           Login with Google
//         </button>
//       ) : (
//         <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//           {/* Logged-in user details */}
//           <span>
//             {user.name} ({user.role})
//           </span>
//           {roomInfo && (
//             <span
//               style={{
//                 background: "#007bff",
//                 color: "white",
//                 padding: "4px 8px",
//                 borderRadius: "5px",
//                 marginLeft: "10px",
//               }}
//             >
//               Room {roomInfo}
//             </span>
//           )}

//           {/* 🟢 Book Room button — only for students */}
//           {user.role === "student" && (
//             <button
//               onClick={handleBookRoom}
//               style={{
//                 background: "#ffb703",
//                 border: "none",
//                 color: "#000",
//                 padding: "6px 12px",
//                 borderRadius: "5px",
//                 cursor: "pointer",
//                 fontWeight: "bold",
//               }}
//             >
//               Book Room
//             </button>
//           )}

//           {/* 🧭 Dashboard button */}
//           <button
//             onClick={handleDashboard}
//             style={{
//               background: "#28a745",
//               border: "none",
//               color: "white",
//               padding: "6px 12px",
//               borderRadius: "5px",
//               cursor: "pointer",
//             }}
//           >
//             Dashboard
//           </button>

//           {/* 🔴 Logout button */}
//           <button
//             onClick={handleLogout}
//             style={{
//               background: "#e63946",
//               border: "none",
//               color: "white",
//               padding: "6px 12px",
//               borderRadius: "5px",
//               cursor: "pointer",
//             }}
//           >
//             Logout
//           </button>
//         </div>
//       )}
//     </header>
//   );
// }

// export default Header;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { signInWithGoogle, signOutUser } from "../firebaseConfig";

function Header() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [roomInfo, setRoomInfo] = useState(null); // 🧠 student's booked room info

  /** 🧠 Load user from localStorage on refresh */
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  /** 🟢 Fetch student's booked room info (only for students) */
  useEffect(() => {
    const fetchRoomInfo = async () => {
      if (!user?.email || user?.role !== "student") return;

      try {
        const res = await axios.get(
          `http://localhost:5000/api/student-book/myroom/${user.email}`
        );

        if (res.data.booked) {
          setRoomInfo(`${res.data.roomNumber} - ${res.data.block}`);
        } else {
          setRoomInfo(null);
        }
      } catch (err) {
        console.error("Error fetching room info:", err.message);
      }
    };

    fetchRoomInfo();
  }, [user]);

  /** 🟢 Google Login */
  const handleLogin = async () => {
    try {
      const { user: gUser, error } = await signInWithGoogle();
      if (error) {
        alert("Google sign-in failed.");
        return;
      }

      // Save user in backend
      const res = await axios.post("http://localhost:5000/api/users/addUser", {
        name: gUser.displayName,
        email: gUser.email,
        photoURL: gUser.photoURL,
      });

      const userData = res.data.user;
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));

      // Redirect based on role
      if (userData.role === "caretaker") navigate("/caretaker");
      else if (userData.role === "warden") navigate("/warden");
      else navigate("/student");
    } catch (err) {
      console.error("Login failed:", err);
      alert("Login failed. Please try again.");
    }
  };

  /** 🔴 Logout */
  const handleLogout = async () => {
    try {
      await signOutUser();
    } catch (err) {
      console.error("Error during sign out:", err);
    }

    localStorage.removeItem("user");
    setUser(null);
    setRoomInfo(null);
    navigate("/");
  };

  /** 🧭 Navigate to correct dashboard */
  const handleDashboard = () => {
    if (!user) return;
    if (user.role === "caretaker") navigate("/caretaker");
    else if (user.role === "warden") navigate("/warden");
    else navigate("/student");
  };

  /** 🟡 Go to Book Room page (students only) */
  const handleBookRoom = () => {
    if (user?.role === "student") {
      navigate("/book-room");
    }
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#333",
        color: "white",
        padding: "10px 20px",
      }}
    >
      <h3
        style={{ cursor: "pointer", userSelect: "none" }}
        onClick={() => navigate("/")}
      >
        🏫 Hall Management System
      </h3>

      {/* 🔹 If not logged in → show login */}
      {!user ? (
        <button
          onClick={handleLogin}
          style={{
            background: "#007bff",
            border: "none",
            color: "white",
            padding: "6px 12px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Login with Google
        </button>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* 🧍 Logged-in user */}
          <span>
            {user.name} ({user.role})
          </span>

          {/* 🏠 Show student's room info */}
          {user.role === "student" && roomInfo && (
            <span
              style={{
                background: "#007bff",
                color: "white",
                padding: "4px 8px",
                borderRadius: "5px",
                marginLeft: "5px",
                fontSize: "0.9rem",
              }}
            >
              Room {roomInfo}
            </span>
          )}

          {/* 🟡 Book Room (students only) */}
          {user.role === "student" && (
            <button
              onClick={handleBookRoom}
              style={{
                background: "#ffb703",
                border: "none",
                color: "#000",
                padding: "6px 12px",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Book Room
            </button>
          )}

          {/* 🧭 Dashboard */}
          <button
            onClick={handleDashboard}
            style={{
              background: "#28a745",
              border: "none",
              color: "white",
              padding: "6px 12px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Dashboard
          </button>
          {(user.role === "caretaker" || user.role === "warden") && (
            <button
              onClick={() => navigate("/complaints-dashboard")}
              style={{
                background: "#ff8800",
                border: "none",
                color: "white",
                padding: "6px 12px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              View Complaints
            </button>
          )}

          {/* 🔴 Logout */}
          <button
            onClick={handleLogout}
            style={{
              background: "#e63946",
              border: "none",
              color: "white",
              padding: "6px 12px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
