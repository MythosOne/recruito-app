import { theme } from '@/theme/theme';
import styled from '@emotion/styled';
const { breakpoints } = theme;

export const HRDashboardContainer = styled.main`
  display: grid;
  justify-content: center;
  /* gap: 1rem; */
  /* padding: 1rem; */
  /* margin-bottom: 30px; */
  box-sizing: border-box;

  grid-template-areas:
    'title'
    'hr-filters'
    'candidates-list'
    'pagination';

  @media (min-width: ${breakpoints.tablet}) {
    grid-template-areas:
      /* 'title title' */
      'sidebar hr-filters'
      'sidebar candidates-list'
      'sidebar pagination';
  }
`;

// export const Title = styled.h1`
//   grid-area: title;
//   font-size: 1.5rem;
//   font-weight: bold;
//   /* margin-bottom: 1rem; */
// `;

export const DashboardContent = styled.section`
  /* margin: 0 40px 0 300px; */
  /* padding: 10px; */
`;

export const Loader = styled.div``;
