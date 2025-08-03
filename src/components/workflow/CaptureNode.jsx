import React from 'react';
import { Handle, Position } from '@xyflow/react';
import styled from 'styled-components';
import { FiUserCheck } from 'react-icons/fi'; 

const NodeWrapper = styled.div`
  padding: 12px 18px;
  border-radius: 8px;
  background-color: ${props => props.theme.colors.white};
  border: 1px solid ${props => props.theme.colors.border};
  width: 200px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
`;

const Subtitle = styled.div`
  font-size: 12px;
  color: ${props => props.theme.colors.textSecondary};
  margin-top: 4px;
`;

function CaptureNode({ data }) {
  return (
    <NodeWrapper>
      <Handle type="target" position={Position.Left} />
      {/* 2. Add the Header with the icon */}
      <Header>
        <FiUserCheck color="#7C3AED" />
        Capture
      </Header>
      <Subtitle>{data.label || 'Capture customer details'}</Subtitle>
      <Handle type="source" position={Position.Right} />
    </NodeWrapper>
  );
}

export default CaptureNode;