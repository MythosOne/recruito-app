import styled from '@emotion/styled';
import { keyframes } from '@mui/system';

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
  align-items: center;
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
  list-style: none;
  padding: 0;
  margin: 0;

  animation: ${fadeIn} 500ms ease forwards;
`;

export const CandidatesListTitle = styled.h2`
  font-size: 24px;
  margin-bottom: 20px;
`;
