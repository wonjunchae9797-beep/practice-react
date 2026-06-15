// src/features/admin/AdminEditForm.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { AdminContainer, Title } from "./styles/Admin.styles";
import {
  FormGroup,
  Input,
  TextArea,
  ActionGroup,
  PrimaryButton,
  SecondaryButton,
  ErrorMsg,
} from "../anoboard/styles/AnoBoard.styles";

const AdminEditForm = () => {
  const { boardNo } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [formData, setFormData] = useState({ title: "", content: "" });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAdmin) {
      navigate("/login");
      return;
    }
    fetchDetail();
  }, [boardNo, isAdmin, navigate]);

  const fetchDetail = async () => {
    try {
      const response = await api.get(`/admin/${boardNo}`);
      const { title, content } = response.data.data;
      setFormData({ title, content });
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
      payload.append("title", formData.title);
      payload.append("content", formData.content);

      if (file) {
        payload.append("file", file);
      }

      const config = {
        headers: { "Content-Type": "multipart/form-data" },
      };

      await api.patch(`/admin/${boardNo}`, payload, config);
      navigate(`/admin/${boardNo}`);
    } catch (err) {
      setError("게시글 수정에 실패했습니다.");
    }
  };

  return (
    <AdminContainer>
      <Title>관리자 게시글 수정</Title>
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
        <label>첨부파일 변경</label>
        <Input type="file" onChange={(e) => setFile(e.target.files[0])} />
      </FormGroup>

      {error && <ErrorMsg>{error}</ErrorMsg>}

      <ActionGroup>
        <PrimaryButton onClick={handleSubmit}>수정 완료</PrimaryButton>
        <SecondaryButton onClick={() => navigate(`/admin/${boardNo}`)}>
          취소
        </SecondaryButton>
      </ActionGroup>
    </AdminContainer>
  );
};

export default AdminEditForm;
