import ReqButton from "./utils/ReqButton";

const Hero = () => {
  return (
    <section className="hero">
      <img
        src="images/image-mockups.png"
        alt="mockups"
        className="hero-mockups"
      />
      <section className="hero-content">
        <h1>Next generation digital banking</h1>
        <p>
          Take your financial life online. Your Easybank account will be a
          one-stop-shop for spending, saving, budgeting, and more.
        </p>
        <ReqButton />
      </section>
    </section>
  );
};

export default Hero;
