// import React, { useState } from "react";
// import { signInWithGoogle, signOutUser } from "../firebaseConfig";

// function GoogleLogin() {
//   const [message, setMessage] = useState("");
//   const [user, setUser] = useState(null);

//   const handleGoogleLogin = async () => {
//     const { user, error } = await signInWithGoogle();
//     if (error) {
//       setMessage(error);
//       setUser(null);
//     } else {
//       setUser(user);
//       setMessage(`Welcome, ${user.displayName}!`);
//     }
//   };

//   const handleLogout = async () => {
//     await signOutUser();
//     setUser(null);
//     setMessage("You have been logged out.");
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>Hall Management System</h2>
//       {!user ? (
//         <>
//           <button onClick={handleGoogleLogin}>Sign in with Google</button>
//           {message && <p style={{ color: "red" }}>{message}</p>}
//         </>
//       ) : (
//         <>
//           <p>Welcome, {user.email}</p>
//           <button onClick={handleLogout}>Logout</button>
//           {message && <p>{message}</p>}
//         </>
//       )}
//     </div>
//   );
// }

// export default GoogleLogin;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { signInWithGoogle, signOutUser } from "../firebaseConfig";

function GoogleLogin() {
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Google Login Handler
  const handleGoogleLogin = async () => {
    const { user, error } = await signInWithGoogle();

    if (error) {
      setMessage(error);
      setUser(null);
      return;
    }

    try {
      // Call backend to register/login user
      const res = await axios.post("http://localhost:5000/api/users/addUser", {
        name: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
      });

      const userData = res.data.user;

      // Save to localStorage (optional)
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      setMessage(`Welcome, ${userData.name}!`);

      // 🔁 Redirect based on role
      if (userData.role === "caretaker") {
        navigate("/caretaker");
      } else if (userData.role === "warden") {
        navigate("/warden");
      } else {
        navigate("/student");
      }
    } catch (err) {
      console.error("Error saving user:", err);
      setMessage("Server error while saving user.");
    }
  };

  // Logout
  const handleLogout = async () => {
    await signOutUser();
    setUser(null);
    localStorage.removeItem("user");
    setMessage("You have been logged out.");
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Hall Management System</h2>

      {!user ? (
        <>
          <button onClick={handleGoogleLogin}>Sign in with Google</button>
          {message && <p style={{ color: "red" }}>{message}</p>}
        </>
      ) : (
        <>
          <p>Welcome, {user.email}</p>
          <button onClick={handleLogout}>Logout</button>
          {message && <p>{message}</p>}
        </>
      )}
    </div>
  );
}

export default GoogleLogin;
