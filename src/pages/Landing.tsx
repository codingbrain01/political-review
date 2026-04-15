import { Link } from 'react-router-dom'
import { sortedReviews } from '../data/reviews'

const TAG_COLORS: Record<string, string> = {
  'Energy Policy': 'bg-orange-100 text-orange-800',
  'Fiscal Policy': 'bg-slate-100 text-slate-700',
  'Agrarian Reform': 'bg-emerald-100 text-emerald-800',
  Philippines: 'bg-stone-100 text-stone-700',
}

function tagClass(tag: string): string {
  return TAG_COLORS[tag] ?? 'bg-stone-100 text-stone-700'
}

export default function Landing() {
  const list = sortedReviews()

  return (
    <div className="min-h-screen flex flex-col">

      {/* ── Hero ── */}
      <header className="bg-stone-900 text-stone-50 px-6 py-16 md:py-24 text-center">
        <p className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-4">
          Independent Policy Research
        </p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
          Political Review
        </h1>
        <p className="text-stone-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Longitudinal analyses of political and economic decisions—and the structural consequences
          that outlast the administrations that made them.
        </p>
        <div className="mt-8 inline-flex items-center gap-2 bg-stone-800 border border-stone-700 rounded-full px-5 py-2 text-sm text-stone-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          {list.length} {list.length === 1 ? 'review' : 'reviews'} published
        </div>
      </header>

      {/* ── Review list ── */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12 md:py-16">

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-bold text-stone-800">All Reviews</h2>
          <span className="text-xs text-stone-400 font-medium uppercase tracking-wider">
            Sorted by date reviewed
          </span>
        </div>

        <ol className="space-y-6">
          {list.map((review, index) => (
            <li key={review.id}>
              <Link
                to={review.path}
                className="group block bg-white border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                {/* Row: index + meta */}
                <div className="flex items-start gap-5 md:gap-8">

                  {/* Index number */}
                  <div className="shrink-0 w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-sm font-bold text-stone-500 group-hover:bg-stone-800 group-hover:text-stone-50 transition-colors duration-200">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">

                    {/* Date + sections */}
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                        {review.displayDate}
                      </span>
                      <span className="text-stone-300">·</span>
                      <span className="text-xs text-stone-400">
                        {review.sections} sections
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg md:text-xl font-bold text-stone-900 mb-1 leading-snug group-hover:text-stone-700 transition-colors">
                      {review.title}
                    </h3>
                    <p className="text-stone-500 text-sm mb-3 font-medium">
                      {review.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-stone-600 text-sm leading-relaxed mb-4 line-clamp-2">
                      {review.description}
                    </p>

                    {/* Footer: author + tags */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-stone-800 flex items-center justify-center text-xs font-bold text-stone-50">
                          {review.author.charAt(0)}
                        </div>
                        <span className="text-xs text-stone-500">
                          <span className="font-semibold text-stone-700">{review.author}</span>
                          {' · '}{review.position}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {review.tags.map(tag => (
                          <span
                            key={tag}
                            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tagClass(tag)}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="shrink-0 self-center text-stone-300 group-hover:text-stone-800 group-hover:translate-x-1 transition-all duration-200 text-xl">
                    →
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-stone-200 py-6 text-center text-xs text-stone-400">
        Political Review · Independent Policy Research
      </footer>
    </div>
  )
}
