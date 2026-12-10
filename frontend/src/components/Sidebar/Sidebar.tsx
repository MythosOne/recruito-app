import { dataRecruiter } from '@/data/dataRecruiter';
import {dataNav} from '@/data/dataNav';
import {
  SidebarContainer,
  SidebarUserInfo,
  UserAvatar,
  AvatarImg,
  UserName,
  SidebarNav,
  SidebarList,
  SidebarListItem,
  SidebarLink,
  ButtonLogout,
} from './Sidebar.styled';

export const Sidebar = () => {
  const navItems = dataNav;

  return (
    <SidebarContainer>
      <SidebarUserInfo>
        <UserAvatar>
          <AvatarImg src={dataRecruiter[0].avatarUrl} alt="user avatar" />
        </UserAvatar>
        <UserName>{dataRecruiter[0].name}</UserName>
      </SidebarUserInfo>
      <SidebarNav aria-label="HR sections">
        <SidebarList>
          {navItems.map(({ nameItem, linkItem }) => (
            <SidebarListItem key={linkItem}>
              <SidebarLink to={linkItem}>{nameItem}</SidebarLink>
            </SidebarListItem>
          ))}
        </SidebarList>
      </SidebarNav>
      <ButtonLogout
        type="button"
        onClick={() => {
          console.log('Logout button clicked');
        }}
      >
        Logout
      </ButtonLogout>
    </SidebarContainer>
  );
};
