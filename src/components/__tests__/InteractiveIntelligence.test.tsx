import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AITerminalModal from '../AITerminalModal';
import RecruiterSpeedRunModal from '../RecruiterSpeedRunModal';
import GPSRadarMinimap from '../GPSRadarMinimap';
import HeistPlannerModal from '../HeistPlannerModal';
import CodeREPLModal from '../CodeREPLModal';
import { ThemeProvider, useTheme } from '../../context/ThemeContext';

function TestControls() {
  const {
    setAiTerminalOpen,
    setRecruiterOpen,
    setHeistPlannerOpen,
    setCodeReplOpen,
  } = useTheme();
  return (
    <div>
      <button onClick={() => setAiTerminalOpen(true)}>Open AI Terminal</button>
      <button onClick={() => setRecruiterOpen(true)}>Open Recruiter Speed-Run</button>
      <button onClick={() => setHeistPlannerOpen(true)}>Open Heist Planner</button>
      <button onClick={() => setCodeReplOpen(true)}>Open Code REPL</button>
    </div>
  );
}

describe('Interactive Intelligence: Lester/Jarvis HUD & Recruiter Speed-Run', () => {
  beforeEach(() => {
    // Mock navigator.clipboard
    Object.assign(navigator, {
      clipboard: {
        writeText: jest.fn().mockImplementation(() => Promise.resolve()),
      },
    });
    // Mock scrollIntoView
    window.HTMLElement.prototype.scrollIntoView = jest.fn();
  });

  it('renders and operates the Lester/Jarvis AI Terminal HUD', async () => {
    render(
      <ThemeProvider>
        <TestControls />
        <AITerminalModal />
      </ThemeProvider>
    );

    // Terminal initially hidden
    expect(screen.queryByText(/LESTER \/\/ JARVIS ARCHITECT HUD/i)).not.toBeInTheDocument();

    // Open terminal
    fireEvent.click(screen.getByText('Open AI Terminal'));
    expect(screen.getByText(/LESTER \/\/ JARVIS ARCHITECT HUD/i)).toBeInTheDocument();
    expect(screen.getByText(/TACTICAL INTELLIGENCE ONLINE \/\/ JAYDEEP CHAUDHARI/i)).toBeInTheDocument();

    // Query terminal using slash command
    const input = screen.getByPlaceholderText(/Ask Lester anything about Jaydeep/i);
    fireEvent.change(input, { target: { value: '/skills' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    // Response should be displayed
    await waitFor(
      () => {
        expect(screen.getByText(/CORE TECHNICAL COMPETENCY MATRIX/i)).toBeInTheDocument();
      },
      { timeout: 2500 }
    );
    expect(screen.getByText(/Java & Spring Boot/i)).toBeInTheDocument();
  });

  it('renders and operates the 60-Second Recruiter Speed-Run Dashboard', () => {
    render(
      <ThemeProvider>
        <TestControls />
        <RecruiterSpeedRunModal />
      </ThemeProvider>
    );

    // Modal initially hidden
    expect(screen.queryByText(/60-SECOND RECRUITER SPEED-RUN/i)).not.toBeInTheDocument();

    // Open speed-run modal
    fireEvent.click(screen.getByText('Open Recruiter Speed-Run'));
    expect(screen.getByText(/60-SECOND RECRUITER SPEED-RUN/i)).toBeInTheDocument();
    expect(screen.getByText(/IMMEDIATE AVAILABILITY/i)).toBeInTheDocument();

    // Verify key metrics
    expect(screen.getByText('1.5+ Years')).toBeInTheDocument();
    expect(screen.getByText('4 Active')).toBeInTheDocument();
    expect(screen.getByText('M.Sc. CS')).toBeInTheDocument();

    // Verify ATS resume button
    const resumeBtn = screen.getByText(/DOWNLOAD ATS RESUME \(PDF\)/i);
    expect(resumeBtn).toBeInTheDocument();

    // Verify Copy Email & InMail template buttons
    const inMailBtn = screen.getByText(/COPY INMAIL TEMPLATE/i);
    fireEvent.click(inMailBtn);
    expect(navigator.clipboard.writeText).toHaveBeenCalled();

    const emailBtn = screen.getByText(/COPY EMAIL/i);
    fireEvent.click(emailBtn);
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('jaydeepc9881@gmail.com');
  });

  it('renders and operates the Circular GPS Radar Minimap HUD', () => {
    // Mock target element
    const homeEl = document.createElement('div');
    homeEl.id = 'home';
    document.body.appendChild(homeEl);

    const expEl = document.createElement('div');
    expEl.id = 'experience';
    document.body.appendChild(expEl);

    render(
      <ThemeProvider>
        <GPSRadarMinimap />
      </ThemeProvider>
    );

    // Verify radar header
    expect(screen.getByText(/GPS RADAR \/\/ LOS SANTOS/i)).toBeInTheDocument();

    // Verify GTA V Gauges (HP, Armor, Ability)
    expect(screen.getByText('HP')).toBeInTheDocument();
    expect(screen.getByText('ARMOR')).toBeInTheDocument();
    expect(screen.getByText('SPEC')).toBeInTheDocument();

    // Verify cardinal direction
    expect(screen.getByText('N')).toBeInTheDocument();

    // Verify waypoints exist
    const expWaypoint = screen.getByLabelText(/Navigate to Enterprise Production HQ/i);
    expect(expWaypoint).toBeInTheDocument();

    // Click waypoint to navigate
    fireEvent.click(expWaypoint);
    expect(expEl.scrollIntoView).toHaveBeenCalled();

    // Toggle radar expansion
    const expandBtn = screen.getByLabelText(/Toggle radar size/i);
    fireEvent.click(expandBtn);

    // Toggle radar audio
    const audioBtn = screen.getByLabelText(/radar audio/i);
    fireEvent.click(audioBtn);

    // Hide radar
    const hideBtn = screen.getByLabelText(/Hide radar minimap/i);
    fireEvent.click(hideBtn);

    // Radar should be collapsed into the restore button
    expect(screen.getByRole('button', { name: /Restore GPS Radar Minimap/i })).toBeInTheDocument();
  });

  it('renders and operates the Architectural Heist Planner Modal', async () => {
    render(
      <ThemeProvider>
        <TestControls />
        <HeistPlannerModal />
      </ThemeProvider>
    );

    // Modal initially hidden
    expect(screen.queryByText(/INTERACTIVE HEIST PLANNER/i)).not.toBeInTheDocument();

    // Open Heist Planner
    fireEvent.click(screen.getByText('Open Heist Planner'));
    expect(screen.getByText(/INTERACTIVE HEIST PLANNER/i)).toBeInTheDocument();
    expect(screen.getByText(/DYNAMIC ESTIMATOR/i)).toBeInTheDocument();

    // Default tier is Enterprise Full-Stack Portal
    expect(screen.getByText(/Enterprise Full-Stack Portal/i)).toBeInTheDocument();

    // Select Distributed Microservices System
    const microservicesTier = screen.getByText('Distributed Microservices System');
    fireEvent.click(microservicesTier);
    expect(screen.getByText('Tier IV // Mission Critical')).toBeInTheDocument();

    // Toggle security module (OAuth2)
    const oauthModule = screen.getByText(/OAuth2 Social & Single Sign-On/i);
    fireEvent.click(oauthModule);

    // Verify copy specification functionality
    const copyBtn = screen.getByText(/COPY SPECIFICATION/i);
    fireEvent.click(copyBtn);
    expect(navigator.clipboard.writeText).toHaveBeenCalled();
    const copiedText = (navigator.clipboard.writeText as jest.Mock).mock.calls[0][0];
    expect(copiedText).toContain('PROJECT HEIST SCOPE BLUEPRINT');
    expect(copiedText).toContain('Distributed Microservices System');

    // Close modal
    const closeBtn = screen.getByLabelText('Close Heist Planner');
    fireEvent.click(closeBtn);
  });

  it('renders and executes real-time production snippets in the Code REPL Modal', async () => {
    render(
      <ThemeProvider>
        <TestControls />
        <CodeREPLModal />
      </ThemeProvider>
    );

    // Modal initially hidden
    expect(screen.queryByText(/INTERACTIVE CODE REPL/i)).not.toBeInTheDocument();

    // Open Code REPL
    fireEvent.click(screen.getByText('Open Code REPL'));
    expect(screen.getByText(/INTERACTIVE CODE REPL/i)).toBeInTheDocument();
    expect(screen.getByText('EmployeeLeaveService.java')).toBeInTheDocument();

    // Execute Java snippet
    const runBtn = screen.getByText('RUN REPL');
    fireEvent.click(runBtn);

    // Wait for execution completion
    await waitFor(
      () => {
        expect(screen.getByText(/Spring Security evaluated principal/i)).toBeInTheDocument();
      },
      { timeout: 2500 }
    );

    // Switch to Python / Django tab
    const pythonTab = screen.getByText('Python / Django');
    fireEvent.click(pythonTab);
    expect(screen.getByText('diet_macro_optimizer.py')).toBeInTheDocument();

    // Run Python snippet
    fireEvent.click(screen.getByText('RUN REPL'));
    await waitFor(
      () => {
        expect(screen.getByText(/Harris-Benedict calculation matrix/i)).toBeInTheDocument();
      },
      { timeout: 2500 }
    );

    // Copy snippet code
    const copyCodeBtn = screen.getByText('COPY CODE');
    fireEvent.click(copyCodeBtn);
    expect(navigator.clipboard.writeText).toHaveBeenCalled();

    // Close modal
    const closeBtn = screen.getByLabelText('Close Code REPL');
    fireEvent.click(closeBtn);
  });
});

