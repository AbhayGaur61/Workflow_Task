import { create } from 'zustand';
import { applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';

const defaultState = {
  nodes: [{ id: '1', type: 'messageNode', data: { label: 'Start Workflow' }, position: { x: 250, y: 100 } }],
  edges: [],
};

const useWorkflowStore = create((set, get) => ({
  // --- HISTORY STATE ---
  past: [],
  present: defaultState,
  future: [],

  // --- NON-HISTORY STATE ---
  selectedNode: null,
  setSelectedNode: (node) => set({ selectedNode: node }),

  // --- ACTIONS THAT MODIFY HISTORY ---
  _saveStateToHistory: () => {
    const { past, present } = get();
    set({
      past: [...past, present],
      future: [],
    });
  },

  onNodesChange: (changes) => {
    get()._saveStateToHistory();
    set(state => ({
      present: {
        ...state.present,
        nodes: applyNodeChanges(changes, state.present.nodes),
      }
    }));
  },

  onEdgesChange: (changes) => {
    get()._saveStateToHistory();
    set(state => ({
      present: {
        ...state.present,
        edges: applyEdgeChanges(changes, state.present.edges),
      }
    }));
  },

  onConnect: (connection) => {
    get()._saveStateToHistory();
    const newConnection = { ...connection, type: 'customEdge' };
    set(state => ({
      present: {
        ...state.present,
        edges: addEdge(newConnection, state.present.edges),
      }
    }));
  },

  addNode: (node) => {
    get()._saveStateToHistory();
    set(state => ({
      present: {
        ...state.present,
        nodes: [...state.present.nodes, node],
      }
    }));
  },

  deleteNode: (nodeId) => {
    get()._saveStateToHistory();
    set(state => ({
      present: {
        nodes: state.present.nodes.filter(n => n.id !== nodeId),
        edges: state.present.edges.filter(e => e.source !== nodeId && e.target !== nodeId),
      },
      selectedNode: null,
    }));
  },

  updateNodeData: (nodeId, data) => {
    get()._saveStateToHistory();
    set(state => ({
      present: {
        ...state.present,
        nodes: state.present.nodes.map(node =>
          node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
        ),
      }
    }));
  },

  // --- UNDO/REDO ACTIONS ---
  undo: () => {
    const { past, present, future } = get();
    if (past.length === 0) return;

    const newPresent = past[past.length - 1];
    set({
      past: past.slice(0, past.length - 1),
      present: newPresent,
      future: [present, ...future],
    });
  },

  redo: () => {
    const { present, future } = get();
    if (future.length === 0) return;

    const newPresent = future[0];
    set({
      past: [...get().past, present],
      present: newPresent,
      future: future.slice(1),
    });
  },

  // --- SAVE/LOAD ACTIONS ---
  saveState: (agentId) => {
    if (!agentId) return;
    const { past, present, future } = get();
    const stateToSave = { past, present, future };
    localStorage.setItem(`workflow-${agentId}`, JSON.stringify(stateToSave));
    console.log(`Workflow for ${agentId} saved!`);
  },

  loadState: (agentId) => {
    if (!agentId) return;
    const savedState = localStorage.getItem(`workflow-${agentId}`);
    if (savedState) {
      const { past, present, future } = JSON.parse(savedState);
      set({ past, present, future, selectedNode: null });
      console.log(`Workflow for ${agentId} restored!`);
    } else {
      set({ past: [], present: defaultState, future: [], selectedNode: null });
    }
  },
}));

export default useWorkflowStore;