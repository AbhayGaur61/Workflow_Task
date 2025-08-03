// --- Core React and Styling Imports ---
import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import { GlobalStyle } from './styles/GlobalStyle';

// --- Routing Imports ---
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

// --- Your Component Imports ---
import MainLayout from './components/layout/MainLayout';
import MyAgents from './pages/MyAgents';
import WorkflowBuilder from './pages/WorkflowBuilder';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Router>
        <Routes>
          {/* workflow builder= full-screen page */}
          <Route path="/workflow/:agentId" element={<WorkflowBuilder />} />

          {/* These routes will have the main sidebar */}
          <Route 
            path="/*" 
            element={
              <MainLayout>
                <Routes>
                  <Route path="/" element={<MyAgents />} />
                  <Route path="/dashboard" element={<div>Dashboard Page</div>} />
                  {/* Add other main pages here */}
                </Routes>
              </MainLayout>
            } 
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;