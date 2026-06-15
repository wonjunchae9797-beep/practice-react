// src/features/admin/AdminLogin.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { LoginBox, Title } from "./styles/Admin.styles";
import {
  FormGroup,
  Input,
  PrimaryButton,
  ErrorMsg,
} from "../anoboard/styles/AnoBoard.styles";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { isLogin, login } = useAuth();
  const [credentials, setCredentials] = useState({ userId: "", userPwd: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLogin) {
      navigate("/admin");
    }
  }, [isLogin, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async () => {
    if (!credentials.userId || !credentials.userPwd) {
      return setError("아이디와 비밀번호를 모두 입력해주세요.");
    }

    try {
      // 1. 요청 전송 직전 확인
      console.log("1. 서버로 로그인 요청 전송 시도...", credentials);

      const response = await api.post("/auth/login", credentials, {
        headers: { "Content-Type": "application/json" },
      });

      // 2. 응답 성공 시 확인 (이곳에 도달하지 못한다면 통신/네트워크 문제임)
      console.log("2. 서버 응답 성공:", response);

      const responseData = response.data.data || response.data;
      console.log("3. 파싱된 DTO 데이터:", responseData);

      const currentRole = responseData.role;
      if (
        !currentRole ||
        (currentRole !== "[ROLE_ADMIN]" && currentRole !== "[ADMIN]")
      ) {
        throw new Error("관리자 계정이 아닙니다.");
      }

      login(responseData);
      navigate("/admin");
    } catch (err) {
      // 4. 에러 발생 시 에러 객체 전체 출력 (가장 중요)
      console.error("4. 통신 또는 로직 에러 발생!!!", err);

      // 구체적인 에러 메시지를 화면에 표시
      setError(
        err.message || err.response?.data?.message || "로그인에 실패했습니다.",
      );
    }
  };

  return (
    <LoginBox>
      <Title>관리자 로그인</Title>
      <FormGroup>
        <label>아이디</label>
        <Input
          name="userId"
          value={credentials.userId}
          onChange={handleChange}
        />
      </FormGroup>
      <FormGroup>
        <label>비밀번호</label>
        <Input
          type="password"
          name="userPwd"
          value={credentials.userPwd}
          onChange={handleChange}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />
      </FormGroup>
      {error && <ErrorMsg>{error}</ErrorMsg>}
      <PrimaryButton
        style={{ width: "100%", marginTop: "20px" }}
        onClick={handleLogin}
      >
        로그인
      </PrimaryButton>
    </LoginBox>
  );
};

export default AdminLogin;
