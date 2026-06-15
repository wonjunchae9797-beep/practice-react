// src/components/layout/Footer/Footer.styles.js
import styled from "styled-components";
import { theme } from "../../../styles/theme";

export const FooterContainer = styled.footer`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  background-color: ${theme.color.bgSoft};
  border-top: 1px solid ${theme.color.border};
  color: ${theme.color.sub};
  font-family: ${theme.font};
  font-size: 14px;
  margin-top: auto;
`;
