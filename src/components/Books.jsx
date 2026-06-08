import { useState } from 'react'
import { book } from '../data'

export default function Books() {
  const [selectedBook, setSelectedBook] = useState(null)

  return (
    <section id="books" className="py-24 bg-[#0A0F1E] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF9FB3]/3 rounded-full blur-[120px] animate-mystical-glow"></div>
      </div>
      {[...Array(30)].map((_, i) => (
        <div key={`star-${i}`} className="absolute bg-white rounded-full"
          style={{
            width: `${0.5 + Math.random() * 1.5}px`, height: `${0.5 + Math.random() * 1.5}px`,
            top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.3 + 0.05,
            animation: `twinkle ${3 + Math.random() * 5}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 6}s`
          }}
        ></div>
      ))}

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 border border-[#FF9FB3]/30 text-[#FF9FB3] px-4 py-2 mb-4 text-sm font-raleway font-semibold rounded-full">
            <span className="w-2 h-2 bg-[#FF9FB3] rounded-full shadow-[0_0_8px_#FF9FB3]"></span>
            Books
          </div>
          <h2 className="text-4xl md:text-5xl font-cinzel text-[#D6D8E0] mb-4">THE SECRET SERIES</h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-[#C23B4A] via-[#FF9FB3] to-[#E6C77A] mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {book.map((bookItem, i) => (
            <div key={bookItem.id} className="group animate-fade-up" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="bg-[#101C36]/50 border border-[#C23B4A]/10 hover:border-[#FF9FB3]/30 transition-all shadow-lg hover:shadow-xl hover-lift h-full flex flex-col rounded-2xl overflow-hidden">
                <div className="bg-gradient-to-br from-[#0A0F1E] to-[#101C36] overflow-hidden relative flex items-center justify-center p-4">
                  <div className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-[#C23B4A] text-white text-xs font-raleway font-bold rounded-full">
                    {bookItem.statusText}
                  </div>
                  <img src={bookItem.coverImage} alt={bookItem.title} className="w-40 h-52 object-contain group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentElement.classList.add('min-h-[220px]')
                      e.target.parentElement.innerHTML = `<div class="text-center p-6"><div class="text-4xl font-cinzel font-bold text-[#E6C77A]">${bookItem.title.split(' ').map(w => w[0]).join('')}</div></div>`
                    }}
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  {bookItem.subtitle && <p className="text-[#FF9FB3] text-[10px] font-raleway font-semibold uppercase tracking-wider mb-1.5">{bookItem.subtitle}</p>}
                  <h3 className="text-lg font-cinzel text-[#D6D8E0] mb-1.5 group-hover:text-[#E6C77A] transition-colors">{bookItem.title}</h3>
                  <p className="text-[#D6D8E0]/40 text-xs font-inter leading-relaxed mb-3 flex-1 line-clamp-3">{bookItem.description}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {bookItem.themes.slice(0, 2).map((theme, i) => (
                      <span key={i} className="px-2 py-0.5 bg-[#0A0F1E] text-[#FF9FB3] text-[9px] font-raleway font-semibold rounded-full border border-[#FF9FB3]/10">{theme}</span>
                    ))}
                  </div>
                  <button onClick={() => setSelectedBook(bookItem)} className="w-full py-2 border-2 border-[#FF9FB3]/30 text-[#FF9FB3] font-raleway font-semibold text-xs rounded-full hover:bg-[#FF9FB3]/5 hover:border-[#FF9FB3]/50 transition-all">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0F1E]/95 backdrop-blur-sm" onClick={() => setSelectedBook(null)}>
          <div className="bg-[#101C36] max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#C23B4A]/20 rounded-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-[#C23B4A]/10 sticky top-0 bg-[#101C36] z-10">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-[#C23B4A] text-white text-xs font-raleway font-bold rounded-full">{selectedBook.statusText}</span>
                <span className="text-[#D6D8E0]/20">|</span>
                <span className="text-[#D6D8E0]/40 text-xs font-raleway uppercase">{selectedBook.subtitle}</span>
              </div>
              <button onClick={() => setSelectedBook(null)} className="text-[#D6D8E0]/40 hover:text-[#FF9FB3] transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 md:p-10">
              <div className="grid md:grid-cols-5 gap-10">
                <div className="md:col-span-2">
                  <div className="bg-[#0A0F1E] rounded-xl p-4 flex items-center justify-center">
                    <img src={selectedBook.coverImage} alt={selectedBook.title} className="w-full h-auto max-h-[400px] object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.parentElement.classList.add('min-h-[300px]')
                        e.target.parentElement.innerHTML = `<div class="text-center p-8"><div class="text-5xl font-cinzel font-bold text-[#E6C77A]">${selectedBook.title.split(' ').map(w => w[0]).join('')}</div></div>`
                      }}
                    />
                  </div>
                </div>
                <div className="md:col-span-3 flex flex-col justify-center space-y-6">
                  <div>
                    {selectedBook.subtitle && <p className="text-[#FF9FB3] text-xs font-raleway font-semibold uppercase tracking-wider mb-2">{selectedBook.subtitle}</p>}
                    <h2 className="text-3xl md:text-4xl font-cinzel text-[#D6D8E0] mb-2">{selectedBook.title}</h2>
                    <div className="w-16 h-[3px] bg-gradient-to-r from-[#C23B4A] via-[#FF9FB3] to-[#E6C77A] mt-4 rounded-full"></div>
                  </div>
                  <p className="text-[#D6D8E0]/60 leading-relaxed font-inter">{selectedBook.description}</p>
                  {selectedBook.description2 && <p className="text-[#D6D8E0]/40 leading-relaxed font-inter text-sm">{selectedBook.description2}</p>}
                  {selectedBook.description3 && <p className="text-[#D6D8E0]/30 leading-relaxed font-inter text-sm italic border-l-2 border-[#E6C77A]/30 pl-4">{selectedBook.description3}</p>}
                  <div className="flex flex-wrap gap-2">
                    {selectedBook.themes.map((theme, i) => (
                      <span key={i} className="px-3 py-1 bg-[#0A0F1E] text-[#FF9FB3] text-xs font-raleway font-semibold rounded-full border border-[#FF9FB3]/10">{theme}</span>
                    ))}
                  </div>
                  {selectedBook.status === 'published' && selectedBook.purchaseLinks && (
                    <div className="pt-4 space-y-3">
                      <p className="text-[#E6C77A] text-sm font-raleway font-semibold">Available at:</p>
                      <div className="flex flex-wrap gap-3">
                        {selectedBook.purchaseLinks.map((link, i) => (
                          <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-[#C23B4A] text-white font-raleway font-bold text-sm rounded-full hover:bg-[#A3303E] transition-all hover-lift">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"/>
                            </svg>
                            {link.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}