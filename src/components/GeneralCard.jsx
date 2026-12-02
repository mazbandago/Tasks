import React from 'react';
import { Link } from 'react-router-dom';

function GeneralCard({ result }) {
  return (
    <Link
      to={`/Details/${result.article_id}`}
      className="group block rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 overflow-hidden"
    >
      <article>
        {result.image_url && (
          <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <img
              src={result.image_url}
              alt={result.title || result.source_name || 'News article image'}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
        )}

        <div className="p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            {result.source_name && (
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-semibold text-blue-700 ring-1 ring-inset ring-blue-600/15">
                {result.source_name}
              </span>
            )}
            {result.pubDate && (
              <time dateTime={result.pubDate} className="text-slate-400">
                {result.pubDate}
              </time>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-blue-700 mb-2.5 line-clamp-2">
            {result.title}
          </h2>

          {result.description && (
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 line-clamp-3 mb-4">
              {result.description}
            </p>
          )}

          <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 text-sm font-medium text-blue-600">
            <span>Read full story</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default GeneralCard;






// import React from 'react'
// import { Link } from 'react-router-dom';


// function GeneralCard({result}) {
//   return (
//     <Link to={`/Details/${result.article_id}`}>
//       <div className ='p-6 mx-auto max-w-3xl bg-white shadow-2xl mb-4 rounded-2xl border hover:border-blue-300 transition-all transform duration-300 group-hover:scale-[1.02] hover:shadow-lg/500' >
//       <img src={result.image_url} alt= {result.source_name} className='w-full h-85 object-cover shadow-lg transition-transform duration-300 hover:scale-105 rounded-xl mb-6 ' />
//       <div>
//         <h2 className='text-2xl font-extrabold text-gray-700 mb-6'>{result.title}</h2>
//         <p className='text-gray-400 text-xl mb-6  border-l-4 pl-3 border-blue-400 italic'>{result.description}</p>
//         <p>Published Date:<span className='font-extrabold text-gray-700'>{result.pubDate}</span></p>
//       </div>
//       </div>
//     </Link> 
//   )
// }

// export default GeneralCard;