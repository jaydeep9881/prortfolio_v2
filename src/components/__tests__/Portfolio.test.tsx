import { render, screen, fireEvent } from '@testing-library/react';
import GTABackground from '../GTABackground';
import Experience from '../../sections/Experience';
import ProfileModal from '../ProfileModal';
import { ThemeProvider, useTheme } from '../../context/ThemeContext';

function TestHUDTrigger() {
  const { setProfileOpen } = useTheme();
  return <button onClick={() => setProfileOpen(true)}>Open Profile</button>;
}

describe('GTA V Los Santos Portfolio', () => {
  it('renders GTABackground with default GTA V wallpaper', () => {
    render(
      <ThemeProvider>
        <GTABackground />
      </ThemeProvider>
    );
    const bgImage = screen.getByAltText(/GTA V Los Santos Background/i);
    expect(bgImage).toBeInTheDocument();
    expect(bgImage).toHaveAttribute('src', '/gta_v_los_santos.jpg');
  });

  it('renders Experience section with correct spelling', () => {
    render(<Experience />);
    expect(screen.getByText(/Professional/i)).toBeInTheDocument();
    expect(screen.getByText(/Bizmo Technologies/i)).toBeInTheDocument();
    expect(screen.getByText(/Assisted in the architectural development/i)).toBeInTheDocument();
  });

  it('renders ProfileModal with GTA V wallpapers, card design selector, and show/hide options', () => {
    render(
      <ThemeProvider>
        <TestHUDTrigger />
        <ProfileModal />
      </ThemeProvider>
    );

    // Open modal
    fireEvent.click(screen.getByText('Open Profile'));

    // Check for Blue Overlay Layer Removal controls
    expect(screen.getByText(/BACKGROUND BLUE OVERLAY LAYER/i)).toBeInTheDocument();
    expect(screen.getByText(/OFF \(Clear Image\)/i)).toBeInTheDocument();

    // Check for GTA V Wallpaper gallery
    expect(screen.getByText(/BACKGROUND WALLPAPER \(INTERNET & LOCAL\)/i)).toBeInTheDocument();
    expect(screen.getByText(/ENTER CUSTOM IMAGE URL FROM THE INTERNET/i)).toBeInTheDocument();

    // Check for Card Design Selector
    expect(screen.getByText(/HERO PROFILE CARD DESIGN \(HUD STYLE\)/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Classified Heist Dossier/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/GTA V Character Wheel/i)).toBeInTheDocument();
    expect(screen.getByText(/San Andreas Driver License/i)).toBeInTheDocument();
    expect(screen.getByText(/Minimalist Radar HUD/i)).toBeInTheDocument();

    // Check for Page Show/Hide Options
    expect(screen.getByText(/PAGE DISPLAY & SHOW \/ HIDE OPTIONS/i)).toBeInTheDocument();
    expect(screen.getByText(/HERO PROFILE CARD \(DOSSIER \/ HUD\)/i)).toBeInTheDocument();
  });
});
