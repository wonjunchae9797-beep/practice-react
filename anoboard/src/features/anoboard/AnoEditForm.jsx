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

  // 1. 기존 파일 URL을 추적하기 위해 상태 객체 확장
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    userName: "",
    fileUrl: null,
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!state?.verified || !state?.userPwd) {
      navigate(`/boards/${boardNo}`, { replace: true });
      return;
    }
    fetchDetail();
  }, [boardNo, state, navigate]);

  const fetchDetail = async () => {
    try {
      const response = await api.get(`/anoboards/${boardNo}`);
      // 2. 백엔드 응답에서 fileUrl(또는 파일명 관련 필드) 추출
      const { title, content, userName, fileUrl } = response.data.data;
      setFormData({ title, content, userName, fileUrl });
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

      await api.patch(`/anoboards/${boardNo}`, payload, config);
      navigate(`/boards/${boardNo}`);
    } catch (err) {
      setError("게시글 수정에 실패했습니다.");
    }
  };

  // URL에서 순수 파일명만 추출하기 위한 유틸리티 함수
  const extractFileName = (url) => {
    if (!url) return "";
    return url.substring(url.lastIndexOf("/") + 1);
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

        {/* 3. 기존 파일이 존재할 경우 조건부 렌더링으로 정보 표시 */}
        {formData.fileUrl && (
          <div
            style={{
              marginBottom: "10px",
              fontSize: "14px",
              color: "#3b82f6",
              fontWeight: "500",
            }}
          >
            현재 등록된 파일:{" "}
            <a
              href={
                formData.fileUrl.startsWith("http")
                  ? formData.fileUrl
                  : `http://localhost${formData.fileUrl.startsWith("/") ? "" : "/"}${formData.fileUrl}`
              }
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "underline", color: "inherit" }}
            >
              {extractFileName(formData.fileUrl) || "첨부파일 확인"}
            </a>
          </div>
        )}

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
