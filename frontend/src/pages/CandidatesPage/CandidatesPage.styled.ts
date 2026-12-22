import styled from '@emotion/styled';
import { theme } from '@/theme/theme';

const {
  colors: { gray },
  breakpoints: { desktop },
} = theme;

export const CandidatesPageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  /* padding: 6px; */
  gap: 10px;
  /* margin: 6px; */
  background-color: var(--bg-color);
  /* border: 1px solid #ccc; */
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */

  /* @media (min-width: ${desktop}) {
    width: 980px;
  } */
`;

export const PageHeader = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const PageTitle = styled.h2``;

export const PageDescription = styled.span`
  font-size: 14px;
  color: ${gray};
`;
