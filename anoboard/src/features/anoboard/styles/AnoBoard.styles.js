// src/features/anoboard/styles/AnoBoard.styles.js
import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const Container = styled.div`
  max-width: 1024px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: ${theme.font};
`;

export const Title = styled.h2`
  color: ${theme.color.text};
  margin-bottom: 24px;
`;

export const TopActionArea = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 16px;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 24px;

  th,
  td {
    padding: 12px;
    border-bottom: 1px solid ${theme.color.border};
    text-align: left;
    color: ${theme.color.text};
  }

  th {
    background-color: ${theme.color.bgSoft};
    font-weight: 600;
  }

  tr:hover {
    background-color: ${theme.color.bgSoft};
    cursor: pointer;
  }
`;

export const PrimaryButton = styled.button`
  padding: 10px 20px;
  background-color: ${theme.color.indigo};
  color: white;
  border: none;
  border-radius: ${theme.radius};
  cursor: pointer;
  font-weight: 600;

  &:hover {
    background-color: ${theme.color.indigoDark};
  }

  &:disabled {
    background-color: ${theme.color.border};
    cursor: not-allowed;
  }
`;

export const SecondaryButton = styled(PrimaryButton)`
  background-color: ${theme.color.sub};
  &:hover {
    background-color: ${theme.color.text};
  }
`;

export const DangerButton = styled(PrimaryButton)`
  background-color: ${theme.color.danger};
  &:hover {
    opacity: 0.8;
  }
`;

export const Pagination = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
`;

// Detail & Form 영역 스타일
export const FormGroup = styled.div`
  margin-bottom: 20px;

  label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    color: ${theme.color.text};
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid ${theme.color.border};
  border-radius: ${theme.radius};
  font-family: ${theme.font};
  box-sizing: border-box;
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 10px;
  height: 200px;
  border: 1px solid ${theme.color.border};
  border-radius: ${theme.radius};
  font-family: ${theme.font};
  resize: vertical;
  box-sizing: border-box;
`;

export const DetailContent = styled.div`
  min-height: 200px;
  padding: 20px;
  border: 1px solid ${theme.color.border};
  border-radius: ${theme.radius};
  margin-bottom: 20px;
  white-space: pre-wrap;
  color: ${theme.color.text};
`;

export const FileArea = styled.div`
  margin-bottom: 20px;

  img {
    max-width: 100%;
    border-radius: ${theme.radius};
  }

  a {
    color: ${theme.color.indigo};
    text-decoration: underline;
  }
`;

export const ActionGroup = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
`;

export const PwdContainer = styled.div`
  background-color: ${theme.color.indigoSoft};
  padding: 20px;
  border-radius: ${theme.radius};
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
  align-items: center;
`;

export const ErrorMsg = styled.p`
  color: ${theme.color.danger};
  font-size: 14px;
  margin: 4px 0 0;
`;
