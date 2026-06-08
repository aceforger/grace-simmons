import { reviews, book } from '../data'

export default function Reviews() {
  const getBookTitle = (bookId) => {
    const found = book.find(b => b.id === bookId)
    return found ? found.title : ''
  }

  return (
    <section id="reviews" className="py-24 bg-[#101C36] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#E6C77A]/3 rounded-full blur-[100px] animate-mystical-glow"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 border border-[#FF9FB3]/30 text-[#FF9FB3] px-4 py-2 mb-4 text-sm font-raleway font-semibold rounded-full">
            <span className="w-2 h-2 bg-[#FF9FB3] rounded-full shadow-[0_0_8px_#FF9FB3]"></span>
            Reviews
          </div>
          <h2 className="text-4xl md:text-5xl font-cinzel text-[#D6D8E0] mb-4">WHAT READERS SAY</h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-[#C23B4A] via-[#FF9FB3] to-[#E6C77A] mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Single Review - Centered */}
        <div className="flex justify-center">
          {reviews.map((review, i) => (
            <div key={review.id} className="animate-fade-up max-w-2xl w-full" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="bg-[#0A0F1E]/50 backdrop-blur-sm border border-[#C23B4A]/10 hover:border-[#FF9FB3]/30 transition-all hover-lift p-8 rounded-2xl">
                {/* Book Title & Stars Row */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[#FF9FB3] text-xs font-raleway font-semibold uppercase tracking-wider mb-1">{getBookTitle(review.bookId)}</p>
                    <h3 className="text-[#D6D8E0] font-raleway font-bold text-lg">{review.title}</h3>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-5 h-5 ${i < review.rating ? 'text-[#E6C77A]' : 'text-[#D6D8E0]/10'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <div className="mb-6">
                  <p className="text-[#D6D8E0]/50 text-base font-inter leading-relaxed italic text-center border-l-2 border-[#E6C77A]/30 pl-6 py-2 bg-gradient-to-r from-[#E6C77A]/3 to-transparent">
                    "{review.review}"
                  </p>
                </div>

                {/* Reviewer Info */}
                <div className="flex items-center justify-between border-t border-[#C23B4A]/10 pt-4">
                  <div>
                    <p className="text-[#D6D8E0] text-sm font-raleway font-bold">{review.reviewer}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-[#D6D8E0]/20 text-xs font-inter">{review.date}</p>
                      {review.verified && (
                        <span className="text-[#FF9FB3] text-xs font-raleway font-semibold flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                          </svg>
                          Verified Purchase
                        </span>
                      )}
                    </div>
                  </div>
                  {review.helpful > 0 && (
                    <div className="text-right">
                      <p className="text-[#E6C77A] text-xs font-raleway font-semibold">{review.helpful}</p>
                      <p className="text-[#D6D8E0]/15 text-xs font-inter">found this helpful</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}