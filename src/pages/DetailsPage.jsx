import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import fetchTasks from '../Api';

function DetailsPage() {
  const { id } = useParams();
  const articleId = id || null;

  const {
    data: results,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ['results'],
    queryFn: fetchTasks,
    staleTime: 60 * 1000 * 4,
    gcTime: 60 * 1000 * 5,
  });

  const result = results && results.find((r) => r.article_id === articleId);

  const formattedDate = result?.pubDate
    ? new Date(result.pubDate).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  const authorName = Array.isArray(result?.creator)
    ? result.creator.join(', ')
    : result?.creator;

  if (isPending) {
    return (
      <main className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="h-5 w-32 rounded bg-slate-200 animate-pulse mb-6" />
          <article
            aria-busy="true"
            aria-label="Loading article details"
            className="animate-pulse rounded-2xl bg-white p-6 sm:p-8 shadow-sm ring-1 ring-slate-200/80"
          >
            <div className="aspect-[16/9] w-full rounded-xl bg-slate-200 mb-6" />
            <div className="flex gap-3 mb-4">
              <div className="h-6 w-24 rounded-full bg-slate-200" />
              <div className="h-6 w-32 rounded bg-slate-200" />
            </div>
            <div className="h-8 w-5/6 rounded bg-slate-200 mb-4" />
            <div className="h-4 w-full rounded bg-slate-200 mb-2" />
            <div className="h-4 w-4/5 rounded bg-slate-200" />
          </article>
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors mb-6"
          >
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-x-1"
            >
              &larr;
            </span>
            <span>Back to News Feed</span>
          </Link>

          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50/80 p-8 text-center shadow-sm"
          >
            <p className="text-base font-semibold text-red-800 mb-1">
              Unable to load article details
            </p>
            <p className="text-sm text-red-600">
              {error?.message || 'Please try again in a moment.'}
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (!result) {
    return (
      <main className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors mb-6"
          >
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-x-1"
            >
              &larr;
            </span>
            <span>Back to News Feed</span>
          </Link>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-8 text-center shadow-sm">
            <p className="text-lg font-semibold text-slate-900 mb-1">
              Article not found
            </p>
            <p className="text-sm text-slate-600 mb-5">
              This story may have expired or been removed from the feed.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              <span>&larr;</span>
              <span>Return to Headlines</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link
            to="/generalnews"
            className="group inline-flex items-center gap-2 rounded-lg py-1.5 pr-3 text-sm font-semibold text-slate-600 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors"
          >
            <span
              aria-hidden="true"
              className="text-base leading-none transition-transform duration-200 group-hover:-translate-x-1"
            >
              &larr;
            </span>
            <span>Back to News Feed</span>
          </Link>
        </nav>

        <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80">
          <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src={
                result.image_url ||
                'https://placehold.co/800x450/e2e8f0/475569?text=No+Image+Available'
              }
              alt={result.title || 'Article cover image'}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  'https://placehold.co/800x450/e2e8f0/475569?text=No+Image+Available';
              }}
            />
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            {/* Category & Source */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700 ring-1 ring-inset ring-blue-600/15">
                {result.category?.[0] || 'General'}
              </span>

              {result.source_name && (
                <span className="text-sm font-medium text-slate-600">
                  Source:{' '}
                  <strong className="font-semibold text-slate-900">
                    {result.source_name}
                  </strong>
                </span>
              )}
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight mb-5">
              {result.title}
            </h1>

            {/* Lead Summary */}
            {result.description && (
              <p className="mb-7 border-l-4 border-blue-500 bg-slate-50/80 py-3 pl-4 pr-4 text-base sm:text-lg leading-relaxed text-slate-700 rounded-r-lg">
                {result.description}
              </p>
            )}

            {/* Optional Full Content Excerpt */}
            {result.content && result.content !== 'ONLY AVAILABLE IN PAID PLANS' && (
              <div className="mb-8 space-y-4 text-base leading-8 text-slate-700">
                <p>{result.content}</p>
              </div>
            )}

            {/* Metadata & External Source CTA */}
            <footer className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-slate-100 pt-6">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
                {formattedDate && (
                  <p>
                    Published:{' '}
                    <time
                      dateTime={result.pubDate}
                      className="font-semibold text-slate-800"
                    >
                      {formattedDate}
                    </time>
                  </p>
                )}
                {authorName && (
                  <p>
                    By{' '}
                    <span className="font-semibold text-slate-800">
                      {authorName}
                    </span>
                  </p>
                )}
              </div>

              {result.link && (
                <a
                  href={result.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 transition-all"
                >
                  <span>Read Full Article</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </a>
              )}
            </footer>
          </div>
        </article>
      </div>
    </main>
  );
}

export default DetailsPage;