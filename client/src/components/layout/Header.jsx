const Header = ({ title, showProfile }) => {
  return (
    <header className="header">
      <h2>{title}</h2>
      {showProfile && (
        <div className="profile-circle">
          <span>U</span>
        </div>
      )}
    </header>
  );
};

export default Header;
