import { authorInfo } from '../data'

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#101C36] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-80 h-80 bg-[#FF9FB3]/5 rounded-full blur-[100px] animate-mystical-glow"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-[#E6C77A]/5 rounded-full blur-[80px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 border border-[#FF9FB3]/30 text-[#FF9FB3] px-4 py-2 mb-4 text-sm font-raleway font-semibold rounded-full">
            <span className="w-2 h-2 bg-[#FF9FB3] rounded-full shadow-[0_0_8px_#FF9FB3]"></span>
            The Author
          </div>
          <h2 className="text-4xl md:text-5xl font-cinzel text-[#D6D8E0] mb-4">{authorInfo.name}</h2>
          <div className="w-20 h-[3px] bg-gradient-to-r from-[#C23B4A] via-[#FF9FB3] to-[#E6C77A] mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-5 gap-10 max-w-6xl mx-auto">
          <div className="md:col-span-2">
            <div className="bg-gradient-to-br from-[#0A0F1E] to-[#101C36] rounded-2xl overflow-hidden border border-[#C23B4A]/10 shadow-lg animate-fade-up">
              <div className="aspect-[3/4] overflow-hidden flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-7xl font-cinzel font-bold text-[#E6C77A] mb-4 drop-shadow-[0_0_30px_rgba(230,199,122,0.3)]">GS</div>
                  <p className="text-sm font-raleway font-semibold text-[#D6D8E0]/40 uppercase tracking-wider">{authorInfo.name}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-6">
            <div className="bg-[#0A0F1E]/50 backdrop-blur-sm p-8 rounded-2xl border border-[#C23B4A]/10 animate-fade-up hover-lift">
              <p className="text-[#D6D8E0]/60 leading-relaxed font-inter">{authorInfo.bio}</p>
            </div>
            <div className="bg-[#0A0F1E]/50 backdrop-blur-sm p-8 rounded-2xl border-l-2 border-[#E6C77A] animate-fade-up-delayed hover-lift">
              <p className="text-[#D6D8E0]/40 leading-relaxed font-inter">{authorInfo.bio2}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {authorInfo.roles.map((role, i) => (
                <span key={i} className="px-5 py-2.5 bg-[#0A0F1E]/50 text-[#FF9FB3] text-sm font-raleway font-semibold border border-[#FF9FB3]/20 hover:border-[#FF9FB3]/50 hover:bg-[#FF9FB3]/5 hover-lift transition-all rounded-full">
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}