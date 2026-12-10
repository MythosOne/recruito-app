import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import FormatListBulletedAddIcon from '@mui/icons-material/FormatListBulletedAdd';
import SettingsIcon from '@mui/icons-material/Settings';

export const dataNav = [
  {
    id: 1,
    nameItem: 'Candidates',
    linkItem: '/hr-dashboard/candidates',
    icon: <PeopleIcon />,
  },
  {
    id: 2,
    nameItem: 'Vacancies',
    linkItem: '/hr-dashboard/vacancies',
    icon: <WorkIcon />,
  },
  {
    id: 3,
    nameItem: 'Applications',
    linkItem: '/hr-dashboard/applications',
    icon: <FormatListBulletedAddIcon />,
  },
  {
    id: 4,
    nameItem: 'Settings',
    linkItem: '/hr-dashboard/settings',
    icon: <SettingsIcon />,
  },
];
