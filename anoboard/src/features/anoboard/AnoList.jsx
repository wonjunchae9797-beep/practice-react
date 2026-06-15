// src/features/anoboard/AnoList.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import {
  Container,
  Title,
  TopActionArea,
  Table,
  PrimaryButton,
  Pagination,
  SecondaryButton,
} from "./styles/AnoBoard.styles";

const AnoList = () => {
  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const LIMIT = 3; // 페이지당 출력 건수 가정

  useEffect(() => {
    fetchList(page);
  }, [page]);

  const fetchList = async (pageNo) => {
    setIsLoading(true);
    try {
      const response = await api.get(`/anoboards?page=${pageNo}`);
      // DELETED 상태 필터링 (서버에서 처리하지 않을 경우 대비 클라이언트 방어 코드)
      const filteredList = (response.data.data || []).filter(
        (item) => item.status !== "DELETED",
      );
      setList(filteredList);
    } catch (error) {
      console.error("목록 조회 실패", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    // 응답 배열 길이가 LIMIT과 같다면 다음 페이지 존재 가능성 있음
    if (list.length === LIMIT) setPage(page + 1);
  };

  return (
    <Container>
      <Title>익명 게시판</Title>
      <TopActionArea>
        <PrimaryButton onClick={() => navigate("/write")}>글쓰기</PrimaryButton>
      </TopActionArea>

      {isLoading ? (
        <p>로딩 중...</p>
      ) : list.length === 0 ? (
        <p>등록된 게시글이 없습니다.</p>
      ) : (
        <>
          <Table>
            <thead>
              <tr>
                <th>번호</th>
                <th>제목</th>
                <th>작성자</th>
                <th>조회수</th>
                <th>작성일</th>
              </tr>
            </thead>
            <tbody>
              {list.map((item) => (
                <tr
                  key={item.boardNo}
                  onClick={() => navigate(`/boards/${item.boardNo}`)}
                >
                  <td>{item.boardNo}</td>
                  <td>{item.title}</td>
                  <td>{item.userName}</td>
                  <td>{item.viewCount}</td>
                  <td>{new Date(item.createDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </Table>

          <Pagination>
            <SecondaryButton onClick={handlePrev} disabled={page === 1}>
              이전
            </SecondaryButton>
            <span>{page}</span>
            <SecondaryButton
              onClick={handleNext}
              disabled={list.length < LIMIT}
            >
              다음
            </SecondaryButton>
          </Pagination>
        </>
      )}
    </Container>
  );
};

export default AnoList;
