import Article from "./Article";

const articles = [
  {
    image: "images/image-currency.jpg",
    articleName: "Receive money in any currency with no fees",
    articleWriter: "Claire Robinson",
    articleText:
      "The world is getting smaller and we're becoming more mobile. So why should you be forced to only receive money in a single ...",
  },
  {
    image: "images/image-restaurant.jpg",
    articleName: "Treat yourself without worrying about money",
    articleWriter: "Wilson Hutton",
    articleText:
      "Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you ...",
  },
  {
    image: "images/image-plane.jpg",
    articleName: "Take your Easybank card wherever you go",
    articleWriter: "Wilson Hutton",
    articleText:
      "We want you to enjoy your travels. This is why we don't charge any fees on purchases while you're abroad. We'll even show you ...",
  },
  {
    image: "images/image-confetti.jpg",
    articleName: "Our invite-only Beta accounts are now live!",
    articleWriter: "Claire Robinson",
    articleText:
      "After a lot of hard work by the whole team, we're excited to launch our closed beta. It's easy to request an invite through the site ...",
  },
];

const Articles = () => {
  return (
    <section className="articles">
      <section className="container">
        <h2>Latest Articles</h2>

        <div className="articles__grid">
          {articles.map(
            ({ image, articleName, articleWriter, articleText }, index) => (
              <Article
                key={index}
                image={image}
                articelName={articleName}
                articleWriter={articleWriter}
                articleText={articleText}
              />
            )
          )}
        </div>
      </section>
    </section>
  );
};

export default Articles;
