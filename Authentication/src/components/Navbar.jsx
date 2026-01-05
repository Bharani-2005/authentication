const Navbar = ({ logout, theme, toggleTheme, user }) => {
  const avatarLetter = user?.email?.charAt(0).toUpperCase();

  return (
    <nav className="navbar">
      <h2>Auth App</h2>

      <div className="nav-actions">
        <div className="avatar">{avatarLetter}</div>

        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
