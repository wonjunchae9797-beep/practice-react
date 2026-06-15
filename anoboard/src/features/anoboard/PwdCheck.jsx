// src/features/anoboard/PwdCheck.jsx
import React, { useState } from "react";
import api from "../../api/axios";
import {
  PwdContainer,
  Input,
  PrimaryButton,
  SecondaryButton,
  ErrorMsg,
} from "./styles/AnoBoard.styles";

const PwdCheck = ({ boardNo, onSuccess, onFail, onCancel }) => {
  const [userPwd, setUserPwd] = useState("");
  const [error, setError] = useState("");

  const handleCheck = async () => {
    if (!userPwd) {
      setError("비밀번호를 입력하세요.");
      return;
    }

    try {
      const response = await api.post(`/anoboards/${boardNo}`, { userPwd });
      if (response.data.code === 200) {
        onSuccess(userPwd, response.data.data);
      } else {
        throw new Error();
      }
    } catch (err) {
      setError("비밀번호가 일치하지 않습니다.");
      if (onFail) onFail();
    }
  };

  return (
    <PwdContainer>
      <Input
        type="password"
        placeholder="비밀번호 입력"
        value={userPwd}
        onChange={(e) => setUserPwd(e.target.value)}
        style={{ width: "200px" }}
      />
      <PrimaryButton onClick={handleCheck}>확인</PrimaryButton>
      <SecondaryButton onClick={onCancel}>취소</SecondaryButton>
      {error && <ErrorMsg>{error}</ErrorMsg>}
    </PwdContainer>
  );
};

export default PwdCheck;
