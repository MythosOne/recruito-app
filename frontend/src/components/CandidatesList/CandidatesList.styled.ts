import styled from '@emotion/styled';
import { keyframes } from '@mui/system';
import { theme } from '@/theme/theme';

const {
  colors: { gray },
  // breakpoints: { desktop },
} = theme;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const CandidatesListContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  /* height: 68vh; */
  /* padding: 20px; */
  background-color: #f5f5f5;
  /* border: 1px solid #ccc; */
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
`;

export const CandidatesListCard = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  list-style: none;
  padding: 0;
  margin: 0;

  animation: ${fadeIn} 500ms ease forwards;
`;

export const CandidatesListTitle = styled.span`
  font-size: 14px;
  color: ${gray};
`;
