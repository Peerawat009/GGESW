import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import College from "./pages/College";
import Department from "./pages/Department";
import Login from "./pages/Login";
import Signin from "./pages/Signin";

if (!localStorage.getItem("users")) {
  localStorage.setItem(
    "users",
    JSON.stringify([
      {
        firstName: "Suphansa",
        lastName: "Rohitopakarn",
        email: "Suphansa@gmail.com",
        phone: "0123456789",
        password: "1234",
      },
      {
        firstName: "Thidarat",
        lastName: "Dumban",
        email: "Thidarat@gmail.com",
        phone: "0987654321",
        password: "4231",
      },
      {
        firstName: "Tullaya",
        lastName: "Tipprasert",
        email: "Tullaya@gmail.com",
        phone: "0112233445",
        password: "5544",
      },
      {
        firstName: "Nuntiporn",
        lastName: "Thaisang",
        email: "Nuntiporn@gmail.com",
        phone: "0867543210",
        password: "8822",
      },
      {
        firstName: "Aunchitta",
        lastName: "Angkanawin",
        email: "Aunchitta@gmail.com",
        phone: "0969993367",
        password: "1199",
      },
    ])
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/college" element={<College />} />
        <Route path="/department" element={<Department />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signin" element={<Signin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
