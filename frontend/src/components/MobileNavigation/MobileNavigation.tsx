import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { dataNav } from '@/data/dataNav';
import { Link, useLocation } from 'react-router-dom';

import {
  bottomNavigationStyle,
  bottomNavigationActionStyle,
} from './MobileNavigation.styled';

export const MobileNavigation = () => {
  const { pathname } = useLocation();

  const navItems = dataNav;

  return (
    <>
      <BottomNavigation
        sx={bottomNavigationStyle}
        value={pathname}
        showLabels
      >
        {navItems.map(({ id, nameItem, linkItem, icon }) => {
          return (
            <BottomNavigationAction
              sx={bottomNavigationActionStyle}
              key={id}
              label={nameItem}
              value={linkItem}
              icon={icon}
              component={Link}
              to={linkItem}
            />
          );
        })}
      </BottomNavigation>
    </>
  );
};
