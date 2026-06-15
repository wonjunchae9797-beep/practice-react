// src/features/admin/AdminList.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import {
  AdminContainer,
  Title,
  StatusBadge,
  DeletedText,
} from "./styles/Admin.styles";
import {
  Table,
  Pagination,
  SecondaryButton,
} from "../anoboard/styles/AnoBoard.styles";

const AdminList = () => {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const LIMIT = 3;

  useEffect(() => {
    if (!isAdmin) {
      navigate("/login");
      return;
    }
    fetchAdminList(page);
  }, [page, isAdmin, navigate]);

  const fetchAdminList = async (pageNo) => {
    setIsLoading(true);
    try {
      const response = await api.get(`/admin?page=${pageNo}`);
      setList(response.data.data || []);
    } catch (error) {
      console.error("관리자 목록 조회 실패", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (list.length === LIMIT) setPage(page + 1);
  };

  return (
    <AdminContainer>
      <Title>관리자 전용 게시판 관리</Title>
      {isLoading ? (
        <p>로딩 중...</p>
      ) : (
        <>
          <Table>
            <thead>
              <tr>
                <th>번호</th>
                <th>상태</th>
                <th>제목</th>
                <th>작성자</th>
                <th>조회수</th>
                <th>작성일</th>
              </tr>
            </thead>
            <tbody>
              {list.map((item) => {
                const isDeleted = item.status === "N";
                return (
                  <tr
                    key={item.boardNo}
                    onClick={() => navigate(`/admin/${item.boardNo}`)}
                  >
                    <td>{item.boardNo}</td>
                    <td>
                      <StatusBadge $isDeleted={isDeleted}>
                        {isDeleted ? "삭제됨" : "정상"}
                      </StatusBadge>
                    </td>
                    <td>
                      {isDeleted ? (
                        <DeletedText>{item.title}</DeletedText>
                      ) : (
                        item.title
                      )}
                    </td>
                    <td>{item.userName}</td>
                    <td>{item.viewCount}</td>
                    <td>{new Date(item.createDate).toLocaleDateString()}</td>
                  </tr>
                );
              })}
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
    </AdminContainer>
  );
};

export default AdminList;
