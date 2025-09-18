// backend/server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Sample news data
const news = [
  {
    id: '1',
    title: 'AI Breakthrough in 2025',
    source: 'TechCrunch',
    publishedAt: '2025-09-18T10:00:00Z',
    summary: 'New AI model beats human benchmarks...',
    url: 'https://techcrunch.com/article/ai-breakthrough',
  },
  {
    id: '2',
    title: 'Climate Change Updates',
    source: 'BBC News',
    publishedAt: '2025-09-17T08:30:00Z',
    summary: 'New agreements signed at the UN summit...',
    url: 'https://bbc.com/news/climate-policy',
  },
];
// API to get all news
app.get('/api/news', (req, res) => {
  res.json({ articles: news });
});

// API to get one article by id
app.get('/api/news/:id', (req, res) => {
  const article = news.find((a) => a.id === req.params.id);
  if (article) res.json(article);
  else res.status(404).json({ error: 'Article not found' });
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
// frontend/src/App.js
import React, { useEffect, useState } from 'react';

function App() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/news')
      .then((res) => res.json())
      .then((data) => setArticles(data.articles))
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Insight Stream - Latest News</h1>
      {articles.map((article) => (
        <div
          key={article.id}
          style={{
            border: '1px solid #ddd',
            marginBottom: '15px',
            padding: '10px',
            borderRadius: '6px',
          }}
        >
          <h3>{article.title}</h3>
          <p>
            <em>
              {article.source} - {new Date(article.publishedAt).toLocaleDateString()}
            </em>
          </p>
          <p>{article.summary}</p>
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            Read more
          </a>
        </div>
      ))}
    </div>
  );
}
npx create-react-app frontend
cd frontend
# Replace src/App.js with the code above
npm start
export default App;
cd backend
npm init -y
npm install express cors
node server.js

