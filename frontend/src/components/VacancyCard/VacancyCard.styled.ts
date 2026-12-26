import styled from '@emotion/styled';
import { theme } from '@/theme/theme';

const {
  breakpoints,
  shadows: { hoverShadow },
} = theme;

// export const VacancyCardListItem = styled.li``;

export const VacancyCardItem = styled.article<{
  variant?: 'home' | 'candidate' | 'dashboard';
}>`
  display: flex;
  flex-direction: ${({ variant }) => (variant === 'home' ? 'column' : 'row')};
  justify-content: center;
  align-items: center;
  gap: 6px;
  padding: 5px;

  width: ${({ variant }) =>
    variant === 'home'
      ? 'clamp(320px, 90vw, 880px)'
      : 'clamp(320px, 60vw, 680px)'};
  height: 150px;

  border: 1px solid #a2a2a2;
  border-radius: 16px;

  /* transition:
    transform 250ms,
    border 250ms,
    box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1); */

  transition: box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1);

  /* &:hover,
  &:focus-visible {
    ${({ variant }) => variant === 'home' && 'transform: scale(1.02);'}
    border: 2px solid #f5cc66;
    box-shadow: ${hoverShadow};
  } */

  &:hover,
  &:focus-visible {
    border: 1px solid #f5cc66;
    box-shadow: ${hoverShadow};
  }

  /* @media screen and (${breakpoints.tablet}) {
    width: 680px;
    height: 150px;
  }

  @media screen and (${breakpoints.desktop}) {
    width: 880px;
    height: 150px;
  }  */
`;

export const JobInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 4px;
`;

// export const Logo = styled.img`
//   grid-area: logo;
//   width: clamp(80px, 15vw, 120px);
//   height: clamp(80px, 15vh, 120px);
//   border-radius: 6px;
//   border: 2px solid #a2a2a2;
// `;

export const Position = styled.h3`
  font-size: 24px;
  margin: 0;
`;

export const Company = styled.p`
  font-size: 18px;
  margin: 0;
`;

export const Location = styled.p``;

export const Description = styled.p`
  width: 100%;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Tags = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
`;

export const Tag = styled.span``;

export const RespondedButton = styled.button`
  padding: 6px 12px;
  background-color: #f5cc66;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #fff;

  &:hover {
    background-color: #e0b35c;
  }
`;

export const ClearVacancyButton = styled.button`
  padding: 6px 12px;
  background-color: #f5cc66;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #fff;

  &:hover {
    background-color: #e0b35c;
  }
`;

export const PublishVacancyButton = styled.button`
  padding: 6px 12px;
  background-color: #4caf50;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #fff;

  &:hover {
    background-color: #45a049;
  }

  &:disabled {
    background-color: #d3d3d3;
    cursor: not-allowed;
    box-shadow: none;
  }
`;
