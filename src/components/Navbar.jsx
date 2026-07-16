import { Link } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-left">
          <Link to="/home" className="nav-link">
            Home
          </Link>
          <Link to="/college" className="nav-link">
            College
          </Link>
          <Link to="/department" className="nav-link">
            Department
          </Link>
        </div>

        <div className="nav-right">
          {user ? (
            <div className="nav-user-zone">
              <span className="user-name">
                👤 {user.firstName} {user.lastName}
              </span>
              <button onClick={logout} className="btn-logout">
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/signin" className="btn-signin">
                Sign in
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
