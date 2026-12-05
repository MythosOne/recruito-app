import styled from '@emotion/styled';
import { NavLink } from 'react-router-dom';
import { theme } from '@/theme/theme';

const {
  breakpoints: { tablet, desktop },
  colors: { primary, secondary,lightGray },
  shadows: { hoverShadow },
} = theme;

export const SidebarContainer = styled.section`
  grid-area: sidebar;
  display: none;
  box-sizing: border-box;
  /* width: 160px; */
  height: 100%;
  background-color: var(--bg-color);
  padding: 10px;
  /* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
  border-right: 1px solid ${lightGray};

  @media (min-width: ${tablet}) {
    display: block;
    width: 180px;
  }

  @media (min-width: ${desktop}) {
    width: 240px;
  }
`;

export const SidebarUserInfo = styled.div`
display: flex;
`;

export const UserAvatar = styled.div``;
export const AvatarImg = styled.img``;
export const UserName = styled.span``;

export const SidebarNav = styled.nav``;
export const SidebarList = styled.ul``;
export const SidebarListItem = styled.li``;
export const SidebarLink = styled(NavLink)`
  display: inline-block;
  text-decoration: none;
  color: inherit;
  transition:
    font-weight 0.25s,
    color 0.25s,
    text-shadow 0.25s ease-in-out;

  &:hover {
    color: ${secondary};
  }
`;

export const ButtonLogout = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 34px;
  border-radius: 80px;
  border: none;
  background-color: ${primary};

  transition:
    var(--animation-button);

  &:hover,
  &:focus-visible {
    transform: scale(1.05);
    background-color: ${secondary};
    box-shadow: ${hoverShadow};
  }

  &:active {
    transform: scale(0.95);
  }
`;
