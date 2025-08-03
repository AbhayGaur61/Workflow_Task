import React from 'react';
import styled from 'styled-components';
import Sidebar from './Sidebar';

const LayoutWrapper = styled.div`
  display: flex;
`;

const ContentWrapper = styled.main`
  flex-grow: 1;
  height: 100vh;
  overflow-y: auto;
`;

function MainLayout({ children }) {
  return (
    <LayoutWrapper>
      <Sidebar />
      <ContentWrapper>{children}</ContentWrapper>
    </LayoutWrapper>
  );
}

export default MainLayout;