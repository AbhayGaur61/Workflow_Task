import React from 'react';
import styled from 'styled-components';
import useWorkflowStore from '../../../store/workflowStore';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

// --- STYLED COMPONENTS ---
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
const Input = styled.input`
  width: 100%;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid ${props => props.theme.colors.border};
  font-family: inherit;
`;
const FieldWrapper = styled.div`
  position: relative;
  padding-right: 30px; /* Space for the delete button */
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
function CaptureSettings() {
  const selectedNode = useWorkflowStore(state => state.selectedNode);
  const nodes = useWorkflowStore(state => state.present.nodes);
  const { updateNodeData } = useWorkflowStore.getState();

  const currentNode = nodes.find(node => node.id === selectedNode?.id);

  // Initialize fields if they don't exist
  const fields = currentNode?.data?.fields || [
    { id: 1, name: 'customerName', placeholder: "Please enter the customer's full name." },
    { id: 2, name: 'customerEmail', placeholder: "Please enter the customer's email address." },
    { id: 3, name: 'customerNumber', placeholder: "Please enter the customer's phone number." },
  ];

  const handleFieldChange = (index, event) => {
    const { name, value } = event.target;
    const newFields = [...fields];
    newFields[index] = { ...newFields[index], [name]: value };
    updateNodeData(currentNode.id, { fields: newFields });
  };

  const addField = () => {
    const newField = { id: Date.now(), name: `newField${fields.length + 1}`, placeholder: 'New field placeholder' };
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
          <Label htmlFor={field.name}>{`Field ${index + 1}`}</Label>
          <Input
            type="text"
            id={field.name}
            name="placeholder" // We are editing the placeholder text
            value={field.placeholder}
            onChange={(e) => handleFieldChange(index, e)}
            placeholder="Enter placeholder text"
          />
          <DeleteButton onClick={() => removeField(index)} title="Remove field">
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

export default CaptureSettings;