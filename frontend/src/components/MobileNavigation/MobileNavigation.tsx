import {
  SidebarList,
  SidebarListItem,
  SidebarLink,
  SidebarNav,
} from './MobileNavigation.styled';

export const MobileNavigation = () => {
  const navItems = [
    { label: 'Candidates', to: '/hr-dashboard/candidates' },
    { label: 'Vacancies', to: '/hr-dashboard/vacancies' },
    { label: 'Applications', to: '/hr-dashboard/applications' },
    { label: 'Settings', to: '/hr-dashboard/settings' },
  ];

  return (
    <SidebarNav aria-label="HR sections">
      <SidebarList>
        {navItems.map(({ label, to }) => (
          <SidebarListItem key={to}>
            <SidebarLink to={to}>{label}</SidebarLink>
          </SidebarListItem>
        ))}
      </SidebarList>
    </SidebarNav>
  );
};
