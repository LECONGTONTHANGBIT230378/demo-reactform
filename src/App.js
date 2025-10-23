import React, { useState } from "react";

function App() {
  // useState tạo biến 'name' để lưu giá trị nhập vào
  const [name, setName] = useState("");

  // Hàm xử lý khi form được gửi
  const handleSubmit = (e) => {
    e.preventDefault(); // Ngăn reload trang
    alert("Xin chào, " + name + "!");
  };

  return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>🧩 Form đơn giản trong React</h2>
        <form onSubmit={handleSubmit}>
          <label>Nhập tên của bạn: </label>
          <input
              type="text"
              value={name}                // React quản lý giá trị này
              onChange={(e) => setName(e.target.value)}  // Cập nhật khi gõ
          />
          <button type="submit" style={{ marginLeft: "10px" }}>
            Gửi
          </button>
        </form>
      </div>
  );
}

export default App;
