const Article = ({ image, articelName, articleWriter, articleText }) => {
  return (
    <div className="article">
      <figure>
        <img src={image} alt={articelName} />
      </figure>

      <div className="article_content">
        <p className="article_writer">By {articleWriter}</p>
        <h3 className="article_name">{articelName}</h3>
        <p className="article_text">{articleText}</p>
      </div>
    </div>
  );
};

export default Article;
