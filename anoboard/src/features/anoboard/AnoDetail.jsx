// src/features/anoboard/AnoDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import PwdCheck from "./PwdCheck";
import {
  Container,
  Title,
  DetailContent,
  FileArea,
  ActionGroup,
  PrimaryButton,
  SecondaryButton,
  DangerButton,
  ErrorMsg,
} from "./styles/AnoBoard.styles";

const AnoDetail = () => {
  const { boardNo } = useParams();
  const navigate = useNavigate();
  const [detail, setDetail] = useState(null);
  const [pwdMode, setPwdMode] = useState(null); // 'edit' | 'delete' | null
  const [globalError, setGlobalError] = useState("");

  useEffect(() => {
    fetchDetail();
  }, [boardNo]);

  const fetchDetail = async () => {
    try {
      const response = await api.get(`/anoboards/${boardNo}`);

      // ★ 추가 1: 백엔드 응답 데이터 원본 전체 출력
      console.log("1. 백엔드 상세 응답 데이터:", response.data.data);
      // ★ 추가 2: fileUrl 필드가 존재하는지, 값은 무엇인지 출력
      console.log("2. 파일 URL 값:", response.data.data.fileUrl);

      setDetail(response.data.data);
    } catch (error) {
      setGlobalError("게시글을 불러올 수 없습니다.");
    }
  };

  const isImageFile = (url) => {
    if (!url) return false;
    const ext = url.split(".").pop().toLowerCase();
    return ["png", "jpg", "jpeg", "gif", "webp", "bmp", "svg"].includes(ext);
  };

  const handlePwdSuccess = async (userPwd) => {
    if (pwdMode === "edit") {
      navigate(`/boards/${boardNo}/edit`, {
        state: { verified: true, userPwd },
      });
    } else if (pwdMode === "delete") {
      try {
        await api.delete(`/anoboards/${boardNo}`, { data: { userPwd } });
        navigate("/");
      } catch (error) {
        setGlobalError("게시글 삭제에 실패했습니다.");
        setPwdMode(null);
      }
    }
  };

  if (globalError)
    return (
      <Container>
        <ErrorMsg>{globalError}</ErrorMsg>
      </Container>
    );
  if (!detail)
    return (
      <Container>
        <p>로딩 중...</p>
      </Container>
    );

  return (
    <Container>
      <Title>{detail.title}</Title>
      <div style={{ marginBottom: "16px", color: "#71717A" }}>
        <span>작성자: {detail.userName}</span> |{" "}
        <span>조회수: {detail.viewCount}</span> |{" "}
        <span>작성일: {new Date(detail.createDate).toLocaleString()}</span>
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

      {pwdMode && (
        <PwdCheck
          boardNo={boardNo}
          onSuccess={handlePwdSuccess}
          onFail={() => {}}
          onCancel={() => setPwdMode(null)}
        />
      )}

      <ActionGroup>
        <SecondaryButton onClick={() => navigate("/")}>
          목록으로
        </SecondaryButton>
        <PrimaryButton onClick={() => setPwdMode("edit")}>수정</PrimaryButton>
        <DangerButton onClick={() => setPwdMode("delete")}>삭제</DangerButton>
      </ActionGroup>
    </Container>
  );
};

export default AnoDetail;
