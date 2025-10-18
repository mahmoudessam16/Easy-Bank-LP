import ReqButton from "./utils/ReqButton";
const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="left">
          <img src="images/logo.svg" alt="logo" />
          <div className="icons">
            <img src="images/icon-facebook.svg" alt="facebook" />
            <img src="images/icon-youtube.svg" alt="youtube" />
            <img src="images/icon-twitter.svg" alt="twitter" />
            <img src="images/icon-pinterest.svg" alt="pinterest" />
            <img src="images/icon-instagram.svg" alt="instagram" />
          </div>
        </div>

        <div className="links-1">
          <a href="#">About Us</a>
          <a href="#">Contact</a>
          <a href="#">Blog</a>
        </div>

        <div className="links-2">
          <a href="#">Careers</a>
          <a href="#">Support</a>
          <a href="#">Privacy Policy</a>
        </div>

        <div className="right">
          <ReqButton />
          <p>& Easybank. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
