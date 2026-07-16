import React from "react";
import profile from "../assets/S__19030027.jpg";

function Home() {
  return (
    <div className="container">
      <h1 className="title">แนะนำตัว</h1>

      <div className="paper grid">
        <div>
          <h2>ชื่อ: อัญชิษฐา อังคนาวิน</h2>

          <div className="tag">ชื่อเล่น: เฟรน</div>
          <div className="tag">อายุ: 17 ปี</div>
          <div className="tag">เบอร์: 082-491-xxx</div>
          <div className="tag">อีเมล: anchittakub@gmail.com</div>
        </div>

        <div className="photo-wrap">
          <div className="tape"></div>
          <div className="bow">🎀</div>

          {/* รูปหลัก */}
          <img src={profile} alt="profile" className="photo-main" />

          {/* รูปซ้อน */}
          <img src={profile} alt="profile2" className="photo-sub" />
        </div>
      </div>

      <div className="paper">
        <h2> สถานที่ฝึกงาน</h2>

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d899.7254693726495!2d101.15384161231991!3d13.352665396930336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d327a426ee0a1%3A0x4da15b6c31cb234e!2z4LmA4Lin4Lit4Lij4LmM4LiX4Li04LinICjguYTguJfguKLguYHguKXguJnguJTguYwp!5e1!3m2!1sth!2sth!4v1784204460620!5m2!1sth!2sth"
          width="100%"
          height="300"
          style={{ border: 0, borderRadius: "10px" }}
        ></iframe>
      </div>
    </div>
  );
}
export default Home;
