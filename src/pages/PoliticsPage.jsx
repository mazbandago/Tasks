import React, { useEffect, useState } from 'react'
import DashboardNav from '../components/DashboardNav';

function PoliticsPage() {
  const [ghNews, setGhNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const gtvNews = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://newsdata.io/api/1/latest?apikey=pub_7f5ac2b2fff4443a8ffbc7cee4a196bf&q=election&country=gh&language=en&category=politics"
        );
        if (!response.ok) {
          throw new Error("Network issues, please try again later.");
        }
        const data = await response.json();
        setGhNews(Array.isArray(data.results) ? data.results : []);
      } catch (err) {
        setError("Cannot fetch news right now. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    gtvNews();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 overflow-x-hidden">

      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
        <h1 className="mb-6 text-center text-2xl font-bold tracking-tight text-slate-900 sm:mb-8 sm:text-3xl md:text-4xl">
          Politics in Ghana
        </h1>

        {loading && (
          <p className="py-10 text-center text-sm font-medium text-slate-600 sm:text-base">
            Loading latest political news...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-700 sm:text-base">
            {error}
          </div>
        )}

        {!loading && !error && ghNews.length === 0 && (
          <p className="py-10 text-center text-sm text-slate-600 sm:text-base">
            No political news articles found right now.
          </p>
        )}

        <div className="space-y-6 sm:space-y-8">
          {!loading && !error && ghNews.map((news) => (
            <article
              key={news.article_id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-6"
            >
              {news.image_url && (
                <div className="mb-4 overflow-hidden rounded-xl bg-slate-200 sm:mb-6">
                  <img
                    src={news.image_url}
                    alt={news.title || news.source_name || "Ghana politics news"}
                    loading="lazy"
                    className="h-48 w-full object-cover transition-transform duration-300 sm:h-64 sm:hover:scale-[1.02] md:h-72"
                  />
                </div>
              )}

              <div className="mb-3 flex flex-col gap-2 sm:mb-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="inline-flex w-fit items-center rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">
                  Source: {news.source_name || "Unknown"}
                </span>
                <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200">
                  Published: {news.pubDate || "N/A"}
                </span>
              </div>

              <h2 className="mb-2.5 text-lg leading-snug font-bold text-slate-950 sm:mb-3 sm:text-2xl">
                {news.title}
              </h2>

              {news.description && (
                <p className="mb-5 border-l-4 border-indigo-500 pl-3.5 text-sm leading-relaxed text-slate-700 italic sm:mb-6 sm:pl-4 sm:text-base">
                  {news.description}
                </p>
              )}

              {news.source_url && (
                <a
                  href={news.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:outline-none sm:w-auto"
                >
                  Read Full Story
                </a>
              )}
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

export default PoliticsPage;

