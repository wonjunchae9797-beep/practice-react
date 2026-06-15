// src/context/AuthContext.jsx
import React, { createContext, useContext, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // 로컬 스토리지에서 토큰 확인하여 초기 상태 설정
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    if (token) {
      return {
        memberId: localStorage.getItem("memberId"),
        userName: localStorage.getItem("userName"),
        role: localStorage.getItem("role"),
      };
    }
    return null;
  });

  const login = (data) => {
    localStorage.setItem("token", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);
    localStorage.setItem("memberId", data.memberId);
    localStorage.setItem("userName", data.userName);
    localStorage.setItem("role", data.role);

    setUser({
      memberId: data.memberId,
      userName: data.userName,
      role: data.role,
    });
  };

  const logout = async () => {
    try {
      if (user?.memberId) {
        await api.get(`/auth/logout?id=${user.memberId}`);
      }
    } catch (error) {
      console.error("로그아웃 요청 실패:", error);
    } finally {
      // API 실패 여부와 무관하게 클라이언트 정보 삭제
      localStorage.clear();
      setUser(null);
    }
  };

  const isLogin = !!user;
  const isAdmin = user?.role === "[ROLE_ADMIN]";

  return (
    <AuthContext.Provider value={{ user, login, logout, isLogin, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
