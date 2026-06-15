// src/features/admin/AdminDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { AdminContainer, Title, DeletedBanner } from "./styles/Admin.styles";
import {
  DetailContent,
  FileArea,
  ActionGroup,
  PrimaryButton,
  SecondaryButton,
  DangerButton,
  ErrorMsg,
} from "../anoboard/styles/AnoBoard.styles";

const AdminDetail = () => {
  const { boardNo } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [detail, setDetail] = useState(null);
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
      setDetail(response.data.data);
    } catch (err) {
      setError("게시글을 불러올 수 없습니다.");
    }
  };

  const isImageFile = (url) => {
    if (!url) return false;
    const ext = url.split(".").pop().toLowerCase();
    return ["png", "jpg", "jpeg", "gif", "webp", "bmp", "svg"].includes(ext);
  };

  const handleDelete = async () => {
    if (window.confirm("정말 삭제하시겠습니까?")) {
      try {
        await api.delete(`/admin/${boardNo}`);
        navigate("/admin");
      } catch (err) {
        setError("삭제 처리에 실패했습니다.");
      }
    }
  };

  if (error)
    return (
      <AdminContainer>
        <ErrorMsg>{error}</ErrorMsg>
      </AdminContainer>
    );
  if (!detail)
    return (
      <AdminContainer>
        <p>로딩 중...</p>
      </AdminContainer>
    );

  return (
    <AdminContainer>
      {detail.status === "N" && (
        <DeletedBanner>삭제된 게시글입니다.</DeletedBanner>
      )}
      <Title>[관리자] {detail.title}</Title>
      <div style={{ marginBottom: "16px", color: "#71717A" }}>
        <span>작성자: {detail.userName}</span> |{" "}
        <span>조회수: {detail.viewCount}</span> |{" "}
        <span>상태: {detail.status}</span>
      </div>

      <DetailContent>{detail.content}</DetailContent>

      {detail.fileUrl && (
        <FileArea>
          {isImageFile(detail.fileUrl) ? (
            <img src={detail.fileUrl} alt="첨부파일" />
          ) : (
            <a href={detail.fileUrl} target="_blank" rel="noreferrer">
              첨부파일 다운로드
            </a>
          )}
        </FileArea>
      )}

      <ActionGroup>
        <SecondaryButton onClick={() => navigate("/admin")}>
          목록으로
        </SecondaryButton>
        <PrimaryButton onClick={() => navigate(`/admin/${boardNo}/edit`)}>
          수정
        </PrimaryButton>
        {detail.status !== "N" && (
          <DangerButton onClick={handleDelete}>삭제</DangerButton>
        )}
      </ActionGroup>
    </AdminContainer>
  );
};

export default AdminDetail;
