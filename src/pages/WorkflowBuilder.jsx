import React, { useRef, useEffect } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { ReactFlow, Background, Controls, ReactFlowProvider } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { FiRotateCcw, FiRotateCw } from 'react-icons/fi';

// Import all necessary components and the stores
import useWorkflowStore from '../store/workflowStore';
import useAgentStore from '../store/agentStore'; 
import MessageNode from '../components/workflow/MessageNode';
import CaptureNode from '../components/workflow/CaptureNode';
import ActionNode from '../components/workflow/ActionNode';
import CustomEdge from '../components/workflow/CustomEdge';
import NodeLibrary from '../components/workflow/NodeLibrary';
import MessageSettings from '../components/workflow/panels/MessageSettings';
import CaptureSettings from '../components/workflow/panels/CaptureSettings';
import ActionSettings from '../components/workflow/panels/ActionSettings';

// --- NODE & EDGE TYPES ---
const nodeTypes = {
  messageNode: MessageNode,
  captureNode: CaptureNode,
  actionNode: ActionNode,
};
const edgeTypes = {
  customEdge: CustomEdge,
};


// --- STYLED COMPONENTS ---
const BuilderWrapper = styled.div`
  display: grid;
  grid-template-columns: 250px 1fr 350px;
  height: 100vh;
  width: 100%;
  background-color: #f3f4f6;
  outline: none;
`;
const NodeLibraryPanel = styled.div`
  background-color: ${props => props.theme.colors.white};
  border-right: 1px solid ${props => props.theme.colors.border};
  padding: 16px;
`;
const SettingsPanel = styled.div`
  background-color: ${props => props.theme.colors.white};
  border-left: 1px solid ${props => props.theme.colors.border};
  padding: 16px;
`;
const CanvasPanel = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
`;
const BuilderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: ${props => props.theme.colors.white};
  border-bottom: 1px solid ${props => props.theme.colors.border};
  flex-shrink: 0;
`;
const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  &:hover { background-color: #f3f4f6; border-radius: 4px; }
`;
const ActionButton = styled.button`
    padding: 8px 16px;
    border-radius: 6px;
    background-color: ${props => props.theme.colors.primary};
    color: white;
    border: none;
    cursor: pointer;
`;


// --- REACT COMPONENT ---
function WorkflowBuilder() {
  const { agentId } = useParams();
  
  // 2. Get the list of all agents
  const { agents } = useAgentStore();
  // Find the specific agent we are currently editing
  const currentAgent = agents.find(agent => agent.id === agentId);

  const nodes = useWorkflowStore(state => state.present.nodes);
  const edges = useWorkflowStore(state => state.present.edges);
  const selectedNode = useWorkflowStore(state => state.selectedNode);

  const { 
    undo, redo, onNodesChange, onEdgesChange, onConnect, 
    addNode, setSelectedNode, deleteNode, saveState, loadState 
  } = useWorkflowStore.getState();

  const reactFlowWrapper = useRef(null);

  useEffect(() => {
    loadState(agentId);
  }, [agentId, loadState]);

  const onDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  };
  const onKeyDown = (event) => {
    if ((event.key === 'Backspace' || event.key === 'Delete') && selectedNode) {
      event.preventDefault();
      deleteNode(selectedNode.id);
    }
  };
  const onDrop = (event) => {
    event.preventDefault();
    const type = event.dataTransfer.getData('application/reactflow');
    if (!type) return;

    const position = { x: event.clientX - 250, y: event.clientY - 40 };
    const newNode = {
      id: `node_${Date.now()}`,
      type,
      position,
      data: { label: `${type.replace('Node', '')}` },
    };
    addNode(newNode);
  };
  const onNodeClick = (event, node) => {
    setSelectedNode(node);
  };
  
  return (
    <ReactFlowProvider>
      <BuilderWrapper 
        ref={reactFlowWrapper} 
        onDragOver={onDragOver} 
        onDrop={onDrop}
        onKeyDown={onKeyDown}
        tabIndex={0}>
        <NodeLibraryPanel>
          <NodeLibrary />
        </NodeLibraryPanel>

        <CanvasPanel>
          <BuilderHeader>
            <div>
              {/* 3. Use the dynamic agent name in the breadcrumb */}
              <span style={{color: '#6B7280'}}>{currentAgent ? currentAgent.name : 'Agent'} / </span>
              <strong>Create Invoice Workflow</strong>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <IconButton onClick={undo} title="Undo"><FiRotateCcw size={18} /></IconButton>
                <IconButton onClick={redo} title="Redo"><FiRotateCw size={18} /></IconButton>
                <ActionButton onClick={() => saveState(agentId)}>Save</ActionButton>
            </div>
          </BuilderHeader>

          <div style={{ flexGrow: 1 }}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              edgeTypes={edgeTypes}
              onNodeClick={onNodeClick}
              fitView
            >
              <Background />
              <Controls />
            </ReactFlow>
          </div>
        </CanvasPanel>

        <SettingsPanel>
          {!selectedNode ? (
            <h2>Settings</h2>
          ) : (
            <>
              {selectedNode.type === 'messageNode' && <MessageSettings />}
              {selectedNode.type === 'captureNode' && <CaptureSettings />}
              {selectedNode.type === 'actionNode' && <ActionSettings />}
            </>
          )}
        </SettingsPanel>
      </BuilderWrapper>
    </ReactFlowProvider>
  );
}

export default WorkflowBuilder;