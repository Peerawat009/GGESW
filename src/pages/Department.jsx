import React from "react";

function Department() {
  return (
    <div className="container">
      <h1 className="title">แผนกที่เรียน</h1>

      <div className="paper grid">
        <div>
          <h2>สาขา</h2>
          <p>เทคโนโลยีสารสนเทศ (IT)</p>
        </div>

        <div>
          <h2>วิชาที่เรียน</h2>
          <ul>
            <li>HTML / CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>Database</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Department;