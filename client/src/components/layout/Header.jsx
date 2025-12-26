import { Link } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import { useState } from "react";

const Header = ({ showProfile}) => {
  const { user } = useUser();
  const isLoggedIn = !!user;
  const [open, setOpen] = useState(false);

  const destination = isLoggedIn ? "/dashboard" : "/";

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link to={destination} className="navbar-brand d-flex align-items-center">
        <img src="/logo.png" height="36" className="me-2" alt="" />
        <span>Human Object Detection</span>
      </Link>

      {showProfile && isLoggedIn && (
        <div className="dropdown">
          <button
            className="btn btn-dark rounded-circle avatar-btn"
            onClick={() => setOpen(!open)}
          >
            <img className="" src={user?.profile?.avatarUrl} alt="" />
          </button>

          {open && (
            <div className="dropdown-menu dropdown-menu-end show profile-menu">
              <div className="px-3 py-2">
                <strong>{user.profile?.displayName}</strong>
                <div className="text-muted small">{user.email}</div>
              </div>

              <div className="dropdown-divider" />

              <Link className="dropdown-item" to="/profile">
                Edit Profile
              </Link>

              <Link className="dropdown-item text-danger" to="/logout">
                Logout
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Header;
