import "./Header.scss";
import "../../Components/Breadcrumb/Breadcrumb.jsx"
import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb.jsx";

const Header = () => {
  return (
    <header className="header">
      <Breadcrumb/>
      

      <div className="profile">
        <img src="https://i.pravatar.cc/40" alt="avatar" />
        <div>
          <p className="name">Dr. Liam Michael</p>
          <span className="role">Doctor</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
