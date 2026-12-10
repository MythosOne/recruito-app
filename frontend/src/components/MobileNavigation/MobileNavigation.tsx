import { useState,  type SyntheticEvent } from 'react';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { dataNav } from '@/data/dataNav';
import { Link } from 'react-router-dom';

import {
  bottomNavigationStyle,
  bottomNavigationActionStyle,
} from './MobileNavigation.styled';

export const MobileNavigation = () => {
  const [value, setValue] = useState(0);

  const navItems = dataNav;

  const handleChange = (_event: SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <>
      <BottomNavigation
        sx={bottomNavigationStyle}
        value={value}
        onChange={handleChange}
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
