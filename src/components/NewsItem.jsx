function NewsItem({ article }) {
  const {
    title,
    description,
    url,
    urlToImage,
    source,
    publishedAt
  } = article;

  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short'
      })
    : 'Unknown date';

  return (
    <article className="card">
      <div className="card__media">
        {urlToImage ? (
          <img src={urlToImage} alt={title || 'News image'} loading="lazy" />
        ) : (
          <div className="card__placeholder">No image</div>
        )}
      </div>
      <div className="card__body">
        <div className="card__meta">
          <span className="card__source">{source?.name || 'Unknown source'}</span>
          <span className="card__date">{formattedDate}</span>
        </div>
        <h3 className="card__title">{title}</h3>
        <p className="card__description">
          {description || 'No description available for this article.'}
        </p>
      </div>
      <div className="card__actions">
        {url && (
          <a className="button" href={url} target="_blank" rel="noreferrer">
            Read full story
          </a>
        )}
      </div>
    </article>
  );
}

export default NewsItem;
