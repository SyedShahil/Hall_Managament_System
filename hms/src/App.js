// import React from "react";
// import SignupForm from "./Authentication/SignupForm";
// import Display from "./components/Display";
// import Login from "./components/Login";

// function App() {
//   return (
//     <div className="App">
//       <Display />
//       <Login />
//     </div>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Display from "./components/Display";
import CaretakerDashboard from "./components/CaretakerDashboard";
import Header from "./components/Header";
import BookRoom from "./components/BookRoom";
import WardenDashboard from "./components/WardenDashboard";
import StudentComplaints from "./components/StudentComplaints";
import ComplaintDashboard from "./components/ComplaintDashboard";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Router>
      <div className="App">
        <Header />

        <Routes>
          <Route
            path="/caretaker"
            element={<CaretakerDashboard user={user} />}
          />
          <Route path="/book-room" element={<BookRoom user={user} />} />
          <Route path="/warden" element={<WardenDashboard user={user} />} />
          <Route
            path="/complaints"
            element={<StudentComplaints user={user} />}
          />
          <Route
            path="/complaints-dashboard"
            element={<ComplaintDashboard user={user} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
