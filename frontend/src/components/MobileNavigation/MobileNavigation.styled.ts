import styled from '@emotion/styled';
import { NavLink } from 'react-router-dom';
import { theme } from '@/theme/theme';

const {
  colors: { secondary },
} = theme;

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