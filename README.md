# My Workflow App

A visual workflow builder for creating intelligent conversational agents with drag-and-drop interface.

## Features

- **Visual Workflow Builder**: Drag-and-drop interface for creating workflows
- **Agent Management**: Create and manage multiple AI agents
- **Node Types**: Message, Capture, and Action nodes
- **Real-time Preview**: See workflows in action as you build
- **Undo/Redo**: Full history management for complex workflows

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Tech Stack

- React 19.1.0
- TypeScript
- Vite
- React Flow (@xyflow/react)
- Zustand (State Management)
- Styled Components

## Usage

1. **Create an Agent**: Go to "My Agents" page and click "Create New Agent"
2. **Build Workflow**: Click on your agent to open the workflow builder
3. **Add Nodes**: Drag nodes from the left panel onto the canvas
4. **Connect Nodes**: Click and drag from node handles to create connections
5. **Configure**: Use the right panel to customize node properties

## Project Structure

```
my-workflow-app/
├── public/                     # Static assets
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── common/            # Reusable UI components
│   │   │   ├── AgentCard.jsx
│   │   │   ├── Button.jsx
│   │   │   └── Input.jsx
│   │   ├── layout/            # Layout components
│   │   │   ├── MainLayout.jsx
│   │   │   └── Sidebar.jsx
│   │   └── workflow/          # Workflow-specific components
│   │       ├── panels/        # Settings panels
│   │       │   ├── ActionSettings.jsx
│   │       │   ├── CaptureSettings.jsx
│   │       │   └── MessageSettings.jsx
│   │       ├── ActionNode.jsx
│   │       ├── CaptureNode.jsx
│   │       ├── CustomEdge.jsx
│   │       ├── MessageNode.jsx
│   │       └── NodeLibrary.jsx
│   ├── pages/                 # Main application pages
│   │   ├── MyAgents.jsx
│   │   └── WorkflowBuilder.jsx
│   ├── store/                 # State management
│   │   ├── agentStore.js
│   │   └── workflowStore.js
│   ├── styles/                # Global styles and themes
│   │   ├── GlobalStyle.js
│   │   └── theme.js
│   ├── assets/                # Static assets
│   │   └── react.svg
│   ├── App.jsx                # Main application component
│   ├── main.jsx               # Application entry point
│   ├── index.css              # Global styles
│   └── vite-env.d.ts          # Vite environment types
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript configuration
├── eslint.config.js           # ESLint configuration
└── README.md                  # Project documentation
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.
