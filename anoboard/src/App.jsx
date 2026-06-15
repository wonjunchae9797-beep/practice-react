// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer/Footer";

// AnoBoard (User)
import AnoList from "./features/anoboard/AnoList";
import AnoDetail from "./features/anoboard/AnoDetail";
import AnoForm from "./features/anoboard/AnoForm";
import AnoEditForm from "./features/anoboard/AnoEditForm";

// Admin
import AdminLogin from "./features/admin/AdminLogin";
import AdminList from "./features/admin/AdminList";
import AdminDetail from "./features/admin/AdminDetail";
import AdminEditForm from "./features/admin/AdminEditForm";

const App = () => {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <Header />
      <main style={{ flex: 1 }}>
        <Routes>
          {/* 익명 게시판 라우트 */}
          <Route path="/" element={<AnoList />} />
          <Route path="/write" element={<AnoForm />} />
          <Route path="/boards/:boardNo" element={<AnoDetail />} />
          <Route path="/boards/:boardNo/edit" element={<AnoEditForm />} />

          {/* 관리자 라우트 */}
          <Route path="/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminList />} />
          <Route path="/admin/:boardNo" element={<AdminDetail />} />
          <Route path="/admin/:boardNo/edit" element={<AdminEditForm />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
