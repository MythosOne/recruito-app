import { theme } from '@/theme/theme';

const {
  colors: { lightGray, darkGray },
} = theme;

export const bottomNavigationStyle = {
  position: 'fixed',
  bottom: '20px',
  left: '50%',
  transform: 'translateX(-50%)',
  width: 'max-content',
  borderRadius: '50px',
  border: `1px solid ${lightGray}`,
  backgroundColor: 'rgba(224, 221, 221, 0.5)',
  zIndex: '1',
  backdropFilter: 'blur(10px)',
  '@media screen and (min-width: 768px)': {
    display: 'none',
    margin: '0',
  },
  lineHeight: '1',
};

// export const bottomNavigationActionStyle = {
//   color: 'var(--pr-color)',

//   '&:hover, &:focus-visible': { fontWeight: '500', color: '#2196f3' },
// };

export const bottomNavigationActionStyle = {
  minWidth: 0,
  width: '80px',
  maxWidth: '80px',
  padding: '8px 0',
  // color: 'var(--pr-color-hover)',
  color : `${darkGray}`,
  borderRadius: '50px',
  transition: 'background-color 0.3s, color 0.3s',

  '&:hover, &:active, &:focus, &:visited': {
    color: `${darkGray}`,
  },

  '&.Mui-selected, &.Mui-selected:hover, &.Mui-selected:active, &.Mui-selected:focus':
    {
      // color: '#2196f3',
      color: 'var(--pr-mob-color-hover)',
    },

  '& .MuiBottomNavigationAction-label': {
    transition: 'none',
  },
  '&.Mui-selected .MuiBottomNavigationAction-label': {
    fontSize: '0.75rem',
  },

  '&.Mui-selected': {
    backgroundColor: 'rgba(33, 150, 243, 0.15)',
  },
};
