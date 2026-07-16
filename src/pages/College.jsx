import React from "react";
import collegeLogo from "../assets/college-logo.jpg";

function College() {
  return (
    <div className="container">
      <h1 className="title">My College</h1>

      <div className="paper college-card">
        {/* กล่องใส่โลโก้พร้อมโบว์ตกแต่ง */}
        <div className="college-logo-wrap">
          <img
            src={collegeLogo}
            alt="Chonburi Technical College"
            className="college-logo"
          />
          <span className="bow">🎀</span>
        </div>

        {/* ชื่อวิทยาลัยจัดกึ่งกลาง */}
        <h2 className="college-title">วิทยาลัยเทคนิคชลบุรี</h2>

        {/* ข้อมูลเป็นกล่องๆ */}
        <div className="college-tags">
          <div className="tag">📍 ที่ตั้ง: อำเภอบ้านบึง จังหวัดชลบุรี</div>
          <div className="tag">🏛️ สังกัด: สำนักงานคณะกรรมการการอาชีวศึกษา</div>
          <div className="tag">🎓 ประเภท: วิทยาลัยสายอาชีพ (อาชีวศึกษา)</div>
          <div className="tag">
            📚 สาขาที่เปิดสอน: IT, ช่างยนต์, ไฟฟ้า, อิเล็กทรอนิกส์, ช่างกลโรงงาน
            ฯลฯ
          </div>
        </div>

        {/* คำอธิบาย */}
        <p className="college-desc">
          วิทยาลัยเทคนิคชลบุรี เป็นสถานศึกษาที่มุ่งเน้นการเรียนรู้ด้านวิชาชีพ
          และทักษะด้านเทคโนโลยี
          เพื่อเตรียมความพร้อมให้นักศึกษาเข้าสู่ตลาดแรงงานจริง
          โดยเน้นทั้งภาคทฤษฎีและภาคปฏิบัติ
          ทำให้นักศึกษามีความสามารถตรงกับความต้องการของอุตสาหกรรม
        </p>
      </div>
    </div>
  );
}

export default College;
