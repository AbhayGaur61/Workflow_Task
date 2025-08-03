import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAgentStore = create(
  // The persist middleware automatically saves the store's state to local storage
  persist(
    (set) => ({
      // Initial state with your first agent
      agents: [
        { 
          id: 'invoicely-ai', 
          name: 'Invoicely AI', 
          description: 'Invoicely AI is a smart invoice management assistant.',
          status: 'Active' 
        },
      ],

      // Action to add a new agent
      addAgent: (newAgent) => {
        set((state) => ({
          agents: [...state.agents, newAgent],
        }));
      },
    }),
    {
      name: 'agents-storage', // The key used in local storage
    }
  )
);

export default useAgentStore;