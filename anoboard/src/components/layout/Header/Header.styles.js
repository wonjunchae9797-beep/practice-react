// src/components/layout/Header/Header.styles.js
import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  height: 64px;
  background-color: ${theme.color.bg};
  border-bottom: 1px solid ${theme.color.border};
`;

export const Logo = styled.h1`
  font-family: ${theme.font};
  font-size: 24px;
  font-weight: bold;
  color: ${theme.color.indigo};
  cursor: pointer;
  margin: 0;
`;

export const NavArea = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: ${theme.font};
`;

export const Greeting = styled.span`
  color: ${theme.color.text};
  font-size: 14px;
`;

export const Button = styled.button`
  padding: 8px 16px;
  border-radius: ${theme.radius};
  border: 1px solid ${theme.color.border};
  background-color: ${theme.color.bgSoft};
  color: ${theme.color.text};
  cursor: pointer;
  font-family: ${theme.font};

  &:hover {
    background-color: ${theme.color.border};
  }
`;
