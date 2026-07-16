import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Signin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { firstName, lastName, phone, email, password, confirmPassword } =
      form;

    if (!firstName || !lastName || !phone || !email || !password) {
      setError("กรอกข้อมูลให้ครบ");
      return;
    }

    if (password !== confirmPassword) {
      setError("รหัสผ่านไม่ตรงกัน");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exist = users.find((u) => u.email === email);

    if (exist) {
      setError("อีเมลนี้มีอยู่แล้ว");
      return;
    }

    const newUser = {
      firstName,
      lastName,
      phone,
      email,
      password,
    };

    localStorage.setItem("users", JSON.stringify([...users, newUser]));

    localStorage.setItem("user", JSON.stringify(newUser));

    navigate("/home");
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2>สมัครสมาชิก</h2>

          <form onSubmit={handleSubmit}>
            <input
              name="firstName"
              placeholder="ชื่อ"
              onChange={handleChange}
            />
            <input
              name="lastName"
              placeholder="นามสกุล"
              onChange={handleChange}
            />
            <input
              name="phone"
              placeholder="เบอร์โทร"
              onChange={handleChange}
            />
            <input name="email" placeholder="อีเมล" onChange={handleChange} />

            <input
              type="password"
              name="password"
              placeholder="รหัสผ่าน"
              onChange={handleChange}
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="ยืนยันรหัสผ่าน"
              onChange={handleChange}
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">สมัครสมาชิก</button>
          </form>

          <p className="have-account" onClick={() => navigate("/login")}>
            มีบัญชีอยู่แล้ว?
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signin;
