import { useState } from "react";
import ReqButton from "./utils/ReqButton";

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  return (
    <header className="container">
      <figure>
        <img src="images/logo.svg" alt="logo" />
      </figure>

      <nav className={toggleMenu ? "mobile-active" : ""}>
        <ul>
          <li>Home</li>
          <li>Features</li>
          <li>Contact</li>
          <li>Blog</li>
          <li>Careers</li>
        </ul>
      </nav>

      <ReqButton />

      {/* Mobile */}
      <figure className="mobile">
        {toggleMenu ? (
          <img
            src="images/icon-close.svg"
            alt="close-icon"
            onClick={() => setToggleMenu(!toggleMenu)}
          />
        ) : (
          <img
            src="images/icon-hamburger.svg"
            alt="hamburger-icon"
            onClick={() => setToggleMenu(!toggleMenu)}
          />
        )}
      </figure>
    </header>
  );
};

export default Navbar;
