import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

// Use styled(Link) to apply styles to the Link component
const CardLink = styled(Link)`
  display: block;
  background-color: ${props => props.theme.colors.white};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  padding: 16px;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

const CardTitle = styled.h3`
  font-weight: 700;
  margin-bottom: 4px;
`;

const CardDescription = styled.p`
  font-size: 14px;
  color: ${props => props.theme.colors.textSecondary};
`;

function AgentCard({ agent }) {
  return (
    <CardLink to={`/workflow/${agent.id}`}>
      <CardTitle>{agent.name}</CardTitle>
      <CardDescription>{agent.description}</CardDescription>
    </CardLink>
  );
}

export default AgentCard;