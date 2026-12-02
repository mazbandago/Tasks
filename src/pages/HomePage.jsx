import React from 'react';
import { useQuery } from '@tanstack/react-query';
import fetchTasks from '../Api';
import GeneralCard from '../components/GeneralCard';

function HomePage() {
  const {
    data: results,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['results'],
    queryFn: fetchTasks,
    staleTime: 60 * 1000 * 1,
    gcTime: 60 * 1000 * 2,
  });

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 border-b border-slate-200 pb-4 flex items-baseline justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-1">
              Top Stories
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              General News Feed
            </h1>
          </div>
          {results && results.length > 0 && (
            <span className="text-sm text-slate-500">
              {results.length} {results.length === 1 ? 'article' : 'articles'}
            </span>
          )}
        </header>

        {isPending && (
          <div className="space-y-6" aria-busy="true" aria-label="Loading news">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="animate-pulse rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80"
              >
                <div className="h-60 w-full rounded-xl bg-slate-200 mb-5" />
                <div className="h-4 w-28 rounded bg-slate-200 mb-3" />
                <div className="h-6 w-3/4 rounded bg-slate-200 mb-3" />
                <div className="h-4 w-full rounded bg-slate-200 mb-2" />
                <div className="h-4 w-5/6 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div
            role="alert"
            className="my-12 rounded-2xl border border-red-200 bg-red-50/80 p-8 text-center shadow-sm"
          >
            <p className="text-base font-semibold text-red-800 mb-1">
              Unable to load latest news
            </p>
            <p className="text-sm text-red-600">
              Please check your connection and try again in a moment.
            </p>
          </div>
        )}

        {!isPending && !isError && (!results || results.length === 0) && (
          <div className="my-12 rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
            No news articles available right now.
          </div>
        )}

        {results && results.length > 0 && (
          <div className="space-y-6">
            {results.map((result) => (
              <GeneralCard key={result.article_id} result={result} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default HomePage;


// import React from 'react'
// import { useQuery } from '@tanstack/react-query';
// import fetchTasks from '../Api';
// import GeneralCard from '../components/GeneralCard';


// function HomePage() {
// const{data:results, loading, error} = useQuery({
//     queryKey: ["results"],
//     queryFn: fetchTasks,
//     staleTime: 60 * 1000 * 1,
//     cacheTime: 60 * 1000 * 2
   
// })

//   return (
//     <div>
//         <h1 className='font-bold text-2xl mt-8 mb-4 text-gray-800 text-center'>General News Feed</h1>
//         {loading && <p className='p-12 mt-40 mx-auto w-lg font-bold text-2xl border rounded-2xl h-50 text-center shadow-xl/30 hover:shadow-amber-200 hover:bg-indigo-700'>Loading...</p>}
//         {error && <p className='p-12 mt-40 mx-auto w-lg font-bold text-2xl border rounded-2xl h-50 text-center shadow-xl/30 hover:shadow-amber-200 hover:bg-indigo-700'>SORRY CAN NOT FETCH LATEST NEWS, TRY AGAIN ANOTHER TIME</p>}
//         <div className='mx-auto min-h-screen'>
//         {results && results.length > 0 && (
//             results.map((result) => (
//               <GeneralCard key={result.article_id} result={result}/>
//             ))
//         )}
//         </div>
//     </div>
//   )
// }

// export default HomePage;