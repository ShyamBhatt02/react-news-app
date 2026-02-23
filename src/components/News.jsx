import { useEffect, useState } from 'react';
import NewsItem from './NewsItem';

const API_KEY = '6218c4566d044e089cff682241d2b760';
const CATEGORIES = [
  { label: 'All', value: '' },
  { label: 'Business', value: 'business' },
  { label: 'Technology', value: 'technology' },
  { label: 'Sports', value: 'sports' },
  { label: 'Entertainment', value: 'entertainment' },
  { label: 'Health', value: 'health' },
  { label: 'Science', value: 'science' }
];

function News() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError('');

      const categoryQuery = category ? `&category=${encodeURIComponent(category)}` : '';
      const url = `https://newsapi.org/v2/top-headlines?country=us${categoryQuery}&pageSize=20&apiKey=${API_KEY}`;

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();
        if (data.status !== 'ok') {
          throw new Error(data.message || 'Unexpected API response');
        }

        setArticles(data.articles || []);
      } catch (err) {
        setError(err.message || 'Failed to fetch news');
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category]);

  return (
    <section className="news">
      <div className="news__controls">
        <label htmlFor="category">Category</label>
        <div className="select-wrapper">
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((option) => (
              <option key={option.value || 'all'} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && <div className="status">Loading top headlines…</div>}
      {error && <div className="status status--error">Error: {error}</div>}

      {!loading && !error && articles.length === 0 && (
        <div className="status">No news found. Try another category.</div>
      )}

      <div className="news__grid">
        {articles.map((article, index) => (
          <NewsItem key={`${article.url}-${index}`} article={article} />
        ))}
      </div>
    </section>
  );
}

export default News;
