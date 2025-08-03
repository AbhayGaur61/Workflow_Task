import React from 'react';
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import {
  FiHome, FiGrid, FiBarChart2, FiLayers, FiBook, FiHelpCircle
} from 'react-icons/fi';
import { FaGem } from 'react-icons/fa';

// --- STYLED COMPONENTS ---

const SidebarWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 250px;
  height: 100vh;
  background-color: ${props => props.theme.colors.white};
  border-right: 1px solid ${props => props.theme.colors.border};
  padding: 24px;
  position: sticky;
  top: 0;
`;

const NavSection = styled.div``;

const Logo = styled.div`
  height: 40px;
  margin-bottom: 32px;
  font-size: 24px;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
`;

const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 6px;
  font-weight: 600;
  color: #6B7280;
  transition: all 0.2s;

  svg {
    color: #6B7280;
    transition: all 0.2s;
  }

  &:hover:not(.active) {
    background-color: #F3F4F6;
  }

  /* --- CORRECTED ACTIVE STYLES --- */
  &.active {
    background-color: ${props => props.theme.colors.primaryLight}; /* Light purple background */
    color: ${props => props.theme.colors.primary}; /* Main purple text */

    svg {
      color: ${props => props.theme.colors.primary}; /* Main purple icon */
    }
  }
`;

const ActionButton = styled.button`
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid ${props => props.$primary ? 'transparent' : props.theme.colors.border};
  background-color: ${props => props.$primary ? props.theme.colors.primary : props.theme.colors.white};
  color: ${props => props.$primary ? props.theme.colors.white : props.theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;

  &:hover {
    filter: brightness(0.95);
  }
`;

const ActionSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const navItems = [
  { path: '/dashboard', icon: <FiHome size={20} />, label: 'Dashboard' },
  { path: '/', icon: <FiGrid size={20} />, label: 'My Agents' },
  { path: '/marketplace', icon: <FiBarChart2 size={20} />, label: 'AI Agent Marketplace' },
  { path: '/analytics', icon: <FiLayers size={20} />, label: 'Analytics & Insights' },
  { path: '/integrations', icon: <FiLayers size={20} />, label: 'Integrations' },
  { path: '/knowledge', icon: <FiBook size={20} />, label: 'Knowledge Base' },
  { path: '/help', icon: <FiHelpCircle size={20} />, label: 'Need Help?' },
];


function Sidebar() {
  return (
    <SidebarWrapper>
      <NavSection>
        <Logo>Nyukt.AI</Logo>
        <NavList>
          {navItems.map((item) => (
            <StyledNavLink to={item.path} key={item.label} end={item.path === '/'}>
              {item.icon}
              {item.label}
            </StyledNavLink>
          ))}
        </NavList>
      </NavSection>

      <ActionSection>
        <ActionButton>Contact Sales</ActionButton>
        <ActionButton $primary>
          <FaGem />
          Upgrade Now
        </ActionButton>
      </ActionSection>
    </SidebarWrapper>
  );
}

export default Sidebar;