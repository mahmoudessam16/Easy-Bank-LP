const Feature = ({ image, featureName, featureDesc }) => {
  return (
    <div className="feature">
      <img src={image} alt={featureName} />
      <h3>{featureName}</h3>
      <p>{featureDesc}</p>
    </div>
  );
};

export default Feature;
