import logoImage from '../assets/SkillBridge logo with skill icons.png';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="nav-logo-wrapper">
          <img src={logoImage} alt="SkillBridge" className="nav-logo" />
        </div>
        {/* You can add more nav links here in the future */}
      </div>
    </nav>
  );
}
