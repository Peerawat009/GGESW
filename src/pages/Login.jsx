import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));

    // แก้ไขตรงนี้: เปลี่ยนเส้นทาง และ สั่งโหลดหน้าเว็บใหม่เพื่อให้ Navbar อัปเดตสถานะทันที
    navigate("/home");
    window.location.reload();
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2>Login</h2>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="อีเมล"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="รหัสผ่าน"
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">เข้าสู่ระบบ</button>
          </form>

          <p className="have-account" onClick={() => navigate("/signin")}>
            สมัครสมาชิก
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
