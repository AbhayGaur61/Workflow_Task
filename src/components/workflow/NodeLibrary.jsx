import React from 'react';
import styled from 'styled-components';
import { FiMessageSquare, FiList, FiGitPullRequest, FiPaperclip, FiPlayCircle } from 'react-icons/fi';

const LibraryWrapper = styled.div``;

const LibraryItem = styled.div`
  padding: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  cursor: grab;

  &:hover {
    background-color: #f3f4f6;
  }
`;

function NodeLibrary() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <LibraryWrapper>
      <h3 style={{ marginBottom: '16px' }}>Talk</h3>
      <LibraryItem onDragStart={(event) => onDragStart(event, 'messageNode')} draggable>
        <FiMessageSquare /> Message
      </LibraryItem>
      <LibraryItem onDragStart={(event) => onDragStart(event, 'listNode')} draggable>
        <FiList /> List
      </LibraryItem>
      {/* Add more Talk nodes here */}

      <h3 style={{ marginTop: '24px', marginBottom: '16px' }}>Listen</h3>
      <LibraryItem onDragStart={(event) => onDragStart(event, 'captureNode')} draggable>
        <FiGitPullRequest /> Capture
      </LibraryItem>
      <LibraryItem onDragStart={(event) => onDragStart(event, 'choiceNode')} draggable>
        <FiPaperclip /> Choice
      </LibraryItem>

      <h3 style={{ marginTop: '24px', marginBottom: '16px' }}>Action</h3>
      <LibraryItem onDragStart={(event) => onDragStart(event, 'actionNode')} draggable>
        <FiPlayCircle /> Action
      </LibraryItem>
       {/* Add more Listen nodes here */}
    </LibraryWrapper>
  );
}

export default NodeLibrary;