// src/features/anoboard/AnoEditForm.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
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

const AnoEditForm = () => {
  const { boardNo } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    userName: "",
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  // 권한 확인 및 데이터 로딩
  useEffect(() => {
    if (!state?.verified || !state?.userPwd) {
      navigate(`/boards/${boardNo}`, { replace: true });
      return;
    }
    fetchDetail();
  }, [boardNo, state, navigate]);

  const fetchDetail = async () => {
    try {
      // 수정: 데이터를 불러올 때는 GET 메서드 사용
      const response = await api.get(`/anoboards/${boardNo}`);
      const { title, content, userName } = response.data.data;
      setFormData({ title, content, userName });
    } catch (err) {
      setError("데이터를 불러오는 데 실패했습니다.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      return setError("제목과 내용을 입력해주세요.");
    }

    try {
      // 수정: 파일 유무와 관계없이 항상 FormData 객체 사용
      const payload = new FormData();
      payload.append("userName", formData.userName);
      payload.append("userPwd", state.userPwd);
      payload.append("title", formData.title);
      payload.append("content", formData.content);

      if (file) {
        payload.append("file", file);
      }

      const config = {
        headers: { "Content-Type": "multipart/form-data" },
      };

      // 수정: 데이터를 전송하여 수정할 때는 PATCH 메서드 사용
      await api.patch(`/anoboards/${boardNo}`, payload, config);
      navigate(`/boards/${boardNo}`);
    } catch (err) {
      setError("게시글 수정에 실패했습니다.");
    }
  };

  return (
    <Container>
      <Title>게시글 수정</Title>
      <FormGroup>
        <label>작성자</label>
        <Input name="userName" value={formData.userName} readOnly />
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
        <label>첨부파일 (새로 등록시 기존 파일 덮어쓰기)</label>
        <Input type="file" onChange={(e) => setFile(e.target.files[0])} />
      </FormGroup>

      {error && <ErrorMsg>{error}</ErrorMsg>}

      <ActionGroup>
        <PrimaryButton onClick={handleSubmit}>수정 완료</PrimaryButton>
        <SecondaryButton onClick={() => navigate(`/boards/${boardNo}`)}>
          취소
        </SecondaryButton>
      </ActionGroup>
    </Container>
  );
};

export default AnoEditForm;
