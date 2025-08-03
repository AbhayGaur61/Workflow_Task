import React, { useState } from 'react';
import styled from 'styled-components';
import AgentCard from '../components/common/AgentCard';
import Button from '../components/common/Button';
import useAgentStore from '../store/agentStore';

// --- STYLED COMPONENTS ---

const PageWrapper = styled.div`
  padding: 32px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
`;

// This container now correctly groups the controls on the left
const ControlsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 24px; /* Creates space between the dropdown and the tabs */
  margin-bottom: 24px;
`;

const FilterTabs = styled.div`
  display: flex;
  gap: 16px;
`;

const CategoryDropdown = styled.select`
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid ${props => props.theme.colors.border};
  background-color: white;
  font-weight: 500;
`;

const FilterButton = styled.button`
  background: none;
  border: none;
  padding: 4px 8px;
  font-size: 14px;
  font-weight: 600;
  color: ${props => props.$isActive ? props.theme.colors.primary : props.theme.colors.textSecondary};
  border-bottom: 2px solid ${props => props.$isActive ? props.theme.colors.primary : 'transparent'};
  cursor: pointer;
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 24px;
`;


// --- REACT COMPONENT ---

function MyAgents() {
  const { agents, addAgent } = useAgentStore();
  const [activeFilter, setActiveFilter] = useState('Active');

  const handleCreateAgent = () => {
    const agentName = prompt("Enter the new agent's name:");
    if (agentName) {
      const newAgent = {
        id: agentName.toLowerCase().replace(/\s+/g, '-'),
        name: agentName,
        description: 'A newly created agent.',
        status: 'Active',
      };
      addAgent(newAgent);
    }
  };

  const filteredAgents = agents.filter(agent => agent.status === activeFilter);

  return (
    <PageWrapper>
      <Header>
        <Title>My Agents</Title>
        <Button onClick={handleCreateAgent}>+ Create New Agent</Button>
      </Header>
      
      <ControlsContainer>
        <CategoryDropdown>
          <option>Finance</option>
          <option>Support</option>
          <option>Sales</option>
        </CategoryDropdown>

        <FilterTabs>
          <FilterButton $isActive={activeFilter === 'Active'} onClick={() => setActiveFilter('Active')}>Active</FilterButton>
          <FilterButton $isActive={activeFilter === 'Inactive'} onClick={() => setActiveFilter('Inactive')}>Inactive</FilterButton>
          <FilterButton $isActive={activeFilter === 'Frozen'} onClick={() => setActiveFilter('Frozen')}>Frozen</FilterButton>
        </FilterTabs>
      </ControlsContainer>

      <CardGrid>
        {filteredAgents.map(agent => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </CardGrid>
    </PageWrapper>
  );
}

export default MyAgents;