// src/components/layout/Header/Header.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import {
  HeaderContainer,
  Logo,
  NavArea,
  Greeting,
  Button,
} from "./Header.styles";

const Header = () => {
  const navigate = useNavigate();
  const { user, isLogin, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <HeaderContainer>
      <Logo onClick={() => navigate("/")}>AnoBoard</Logo>
      <NavArea>
        {isLogin ? (
          <>
            <Greeting>{user.userName}님 환영합니다</Greeting>
            <Button onClick={handleLogout}>로그아웃</Button>
          </>
        ) : (
          <Button onClick={() => navigate("/login")}>관리자 로그인</Button>
        )}
      </NavArea>
    </HeaderContainer>
  );
};

export default Header;
