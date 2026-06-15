// src/features/admin/styles/Admin.styles.js
import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const AdminContainer = styled.div`
  max-width: 1024px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: ${theme.font};
`;

export const LoginBox = styled.div`
  max-width: 400px;
  margin: 100px auto;
  padding: 40px;
  border: 1px solid ${theme.color.border};
  border-radius: ${theme.radius};
  background-color: ${theme.color.bgSoft};
`;

export const Title = styled.h2`
  text-align: center;
  color: ${theme.color.text};
  margin-bottom: 24px;
`;

export const StatusBadge = styled.span`
  padding: 4px 8px;
  font-size: 12px;
  border-radius: 4px;
  background-color: ${(props) =>
    props.$isDeleted ? theme.color.danger : theme.color.success};
  color: white;
`;

export const DeletedBanner = styled.div`
  background-color: ${theme.color.danger};
  color: white;
  padding: 12px;
  border-radius: ${theme.radius};
  margin-bottom: 20px;
  text-align: center;
  font-weight: bold;
`;

export const DeletedText = styled.span`
  text-decoration: line-through;
  color: ${theme.color.sub};
`;
