import React from 'react';
import styled from 'styled-components';
import useWorkflowStore from '../../../store/workflowStore';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

// --- STYLED COMPONENTS (can be shared from a common file later) ---
const PanelWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
const Label = styled.label`
  font-weight: 600;
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
`;
const TextArea = styled.textarea`
  width: 100%;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid ${props => props.theme.colors.border};
  font-family: inherit;
  resize: vertical;
`;
const FieldWrapper = styled.div`
  position: relative;
  padding-right: 30px;
`;
const DeleteButton = styled.button`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: #9ca3af;
  &:hover { color: #ef4444; }
`;
const AddButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 8px;
  border-radius: 6px;
  border: 1px dashed ${props => props.theme.colors.border};
  background-color: #f9fafb;
  cursor: pointer;
  font-weight: 600;
  color: ${props => props.theme.colors.textSecondary};
  &:hover { border-color: ${props => props.theme.colors.primary}; }
`;

// --- REACT COMPONENT ---
function MessageSettings() {
  const selectedNode = useWorkflowStore(state => state.selectedNode);
  const nodes = useWorkflowStore(state => state.present.nodes);
  const { updateNodeData } = useWorkflowStore.getState();

  const currentNode = nodes.find(node => node.id === selectedNode?.id);

  // Initialize fields if they don't exist
  const fields = currentNode?.data?.fields || [{ id: 1, value: currentNode?.data?.label || 'Welcome Message' }];

  const handleFieldChange = (index, event) => {
    const newFields = [...fields];
    newFields[index] = { ...newFields[index], value: event.target.value };
    updateNodeData(currentNode.id, { fields: newFields });
  };

  const addField = () => {
    const newField = { id: Date.now(), value: 'New message' };
    updateNodeData(currentNode.id, { fields: [...fields, newField] });
  };

  const removeField = (index) => {
    const newFields = fields.filter((_, i) => i !== index);
    updateNodeData(currentNode.id, { fields: newFields });
  };

  if (!currentNode) return null;

  return (
    <PanelWrapper>
      {fields.map((field, index) => (
        <FieldWrapper key={field.id}>
          <Label htmlFor={`message-text-${index}`}>{`Welcome Message ${index + 1}`}</Label>
          <TextArea
            id={`message-text-${index}`}
            rows={4}
            value={field.value}
            onChange={(e) => handleFieldChange(index, e)}
          />
          <DeleteButton onClick={() => removeField(index)} title="Remove message">
            <FiTrash2 />
          </DeleteButton>
        </FieldWrapper>
      ))}
      <AddButton onClick={addField}>
        <FiPlus /> New Field
      </AddButton>
    </PanelWrapper>
  );
}

export default MessageSettings;