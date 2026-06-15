// src/features/anoboard/AnoForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import {
  Container,
  Title,
  FormGroup,
  Input,
  TextArea,
  ActionGroup,
  PrimaryButton,
  SecondaryButton,
  ErrorMsg,
} from "./styles/AnoBoard.styles";

const AnoForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: "",
    userPwd: "",
    title: "",
    content: "",
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    // 유효성 검사
    if (formData.userName.length < 2 || formData.userName.length > 20) {
      return setError("작성자는 2~20자로 입력해주세요.");
    }
    if (formData.userPwd.length < 4) {
      return setError("비밀번호는 4자 이상 입력해주세요.");
    }
    if (!formData.title.trim() || !formData.content.trim()) {
      return setError("제목과 내용을 입력해주세요.");
    }

    try {
      // 파일 유무와 관계없이 항상 FormData 객체 사용
      const payload = new FormData();
      payload.append("userName", formData.userName);
      payload.append("userPwd", formData.userPwd);
      payload.append("title", formData.title);
      payload.append("content", formData.content);

      // 파일이 첨부된 경우에만 FormData에 추가
      if (file) {
        payload.append("file", file);
      }

      // FormData 전송을 위한 헤더 설정
      const config = {
        headers: { "Content-Type": "multipart/form-data" },
      };

      await api.post("/anoboards", payload, config);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "게시글 작성에 실패했습니다.");
    }
  };

  return (
    <Container>
      <Title>게시글 작성</Title>
      <FormGroup>
        <label>작성자</label>
        <Input
          name="userName"
          value={formData.userName}
          onChange={handleChange}
          maxLength={20}
        />
      </FormGroup>
      <FormGroup>
        <label>비밀번호</label>
        <Input
          type="password"
          name="userPwd"
          value={formData.userPwd}
          onChange={handleChange}
        />
      </FormGroup>
      <FormGroup>
        <label>제목</label>
        <Input name="title" value={formData.title} onChange={handleChange} />
      </FormGroup>
      <FormGroup>
        <label>내용</label>
        <TextArea
          name="content"
          value={formData.content}
          onChange={handleChange}
        />
      </FormGroup>
      <FormGroup>
        <label>첨부파일</label>
        <Input type="file" onChange={(e) => setFile(e.target.files[0])} />
      </FormGroup>

      {error && <ErrorMsg>{error}</ErrorMsg>}

      <ActionGroup>
        <PrimaryButton onClick={handleSubmit}>작성 완료</PrimaryButton>
        <SecondaryButton onClick={() => navigate("/")}>취소</SecondaryButton>
      </ActionGroup>
    </Container>
  );
};

export default AnoForm;
