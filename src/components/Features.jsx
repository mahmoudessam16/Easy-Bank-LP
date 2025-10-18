import Feature from "./Feature";

const features = [
  {
    image: "images/icon-online.svg",
    featureName: "Online Banking",
    featureDesc:
      "Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.",
  },
  {
    image: "images/icon-budgeting.svg",
    featureName: "Simple Budgeting",
    featureDesc:
      "See exactly where your money goes each month. Receive notifications when you're close to hitting your limits.",
  },
  {
    image: "images/icon-onboarding.svg",
    featureName: "Fast Onboarding",
    featureDesc:
      "We don't do branches. Open your account in minutes online and start taking control of your finances right away.",
  },
  {
    image: "images/icon-api.svg",
    featureName: "Open API",
    featureDesc:
      "Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.",
  },
];

const Features = () => {
  return (
    <section className="features">
      <section className="container">
        <h2>Why choose Easybank?</h2>
        <p>
          We leverage Open Banking to turn your bank account into your financial
          hub. Control your finances like never before.
        </p>

        <div className="features-list">
          {features.map(({ image, featureName, featureDesc }, index) => {
            return (
              <Feature
                key={index}
                image={image}
                featureName={featureName}
                featureDesc={featureDesc}
              />
            );
          })}
        </div>
      </section>
    </section>
  );
};

export default Features;
