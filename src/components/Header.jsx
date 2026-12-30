import logo from "../assets/ls-logo.png";
function Header({ showSidebar, onToggleSidebar }) {
  return (
    <header className="app-header">
      <div className="header-brand">
      <span className="header-logo">
          <img src={logo} alt="Letters Social Mini Logo" />
      </span>
        <div>
          <h1>Letters Social Mini</h1>
          <p>Your learning community</p>
        </div>
      </div>

      <button
        type="button"
        className="sidebar-toggle"
        onClick={onToggleSidebar}
        aria-label={showSidebar ? "Hide sidebar" : "Show sidebar"}
        aria-expanded={showSidebar}
      >
        {showSidebar ? "☰ Ẩn bảng điều khiển" : "☰ Hiện bảng điều khiển"}
      </button>
    </header>
  );
}

export default Header;
