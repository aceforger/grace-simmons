import { authorInfo } from '../data'

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/bg.png" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay to match theme */}
        <div className="absolute inset-0 bg-[#0A0F1E]/40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1E]/40 via-transparent to-[#1A2540]/70"></div>
      </div>

      {/* Stars */}
      {[...Array(100)].map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute bg-white rounded-full"
          style={{
            width: `${0.5 + Math.random() * 2}px`,
            height: `${0.5 + Math.random() * 2}px`,
            top: `${Math.random() * 60}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.6 + 0.1,
            animation: `twinkle ${2 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`
          }}
        ></div>
      ))}

      {/* Moon */}
      <div className="absolute top-20 right-20 w-32 h-32">
        <div className="w-full h-full bg-gradient-to-br from-[#D6D8E0] via-[#E8E9ED] to-[#C5C7CE] rounded-full shadow-[0_0_60px_rgba(214,216,224,0.3),0_0_120px_rgba(214,216,224,0.1)]"></div>
        <div className="absolute top-3 right-3 w-6 h-6 bg-[#C5C7CE]/30 rounded-full blur-sm"></div>
        <div className="absolute bottom-4 left-4 w-4 h-4 bg-[#C5C7CE]/20 rounded-full blur-sm"></div>
      </div>

      {/* Moonlit ocean at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-40">
        <div className="absolute inset-0 bg-gradient-to-t from-[#101C36]/80 to-transparent"></div>
        <div className="absolute bottom-0 right-20 w-20 h-20 bg-[#D6D8E0]/5 rounded-full blur-xl animate-moon-reflect"></div>
        <div className="absolute bottom-0 right-24 w-10 h-10 bg-[#D6D8E0]/3 rounded-full blur-lg animate-moon-reflect" style={{ animationDelay: '1s' }}></div>
        {[...Array(5)].map((_, i) => (
          <div
            key={`ripple-${i}`}
            className="absolute bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#D6D8E0]/10 to-transparent"
            style={{
              left: `${20 + i * 15}%`,
              width: `${60 + Math.random() * 80}px`,
              animation: `moonReflect ${3 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`
            }}
          ></div>
        ))}
      </div>

      {/* BURSTING AURA - Center Bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[450px]">
        
        {/* AURA GIF - Integrated into the design */}
        {/* <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[350px] h-[280px] opacity-90 mix-blend-screen">
          <img 
            src="/images/aura.gif" 
            alt="Energy aura" 
            className="w-full h-full object-contain"
            style={{
              filter: 'brightness(1.2) saturate(1.5) hue-rotate(-10deg)',
              maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 70%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 70%)'
            }}
          />
        </div> */}

        {/* Red aura layers behind gif */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-gradient-to-t from-[#C23B4A]/35 via-[#C23B4A]/12 to-transparent rounded-t-full blur-[35px] animate-mystical-glow"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[450px] h-[300px] bg-gradient-to-t from-[#FF9FB3]/25 via-[#FF9FB3]/8 to-transparent rounded-t-full blur-[25px] animate-mystical-glow" style={{ animationDelay: '1s' }}></div>
        
        {/* White hot core behind gif */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-36 h-36 bg-white/35 rounded-full blur-[25px] animate-pulse"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-white/50 rounded-full blur-[15px] animate-pulse" style={{ animationDelay: '0.3s' }}></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-14 bg-white/70 rounded-full blur-[8px] animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        </div>

        {/* Gold accent layer */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[350px] h-[250px] bg-gradient-to-t from-[#E6C77A]/15 via-[#E6C77A]/3 to-transparent rounded-t-full blur-[20px] animate-mystical-glow" style={{ animationDelay: '2s' }}></div>

        {/* Scattered fire particles */}
        {[...Array(25)].map((_, i) => (
          <div
            key={`fire-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
              bottom: `${Math.random() * 30}%`,
              left: `${32 + Math.random() * 36}%`,
              backgroundColor: Math.random() > 0.5 ? '#FFFFFF' : Math.random() > 0.3 ? '#FF9FB3' : '#C23B4A',
              opacity: 0,
              animation: `fireBurst ${2 + Math.random() * 2.5}s ease-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              boxShadow: Math.random() > 0.5 ? '0 0 6px rgba(255,159,179,0.5)' : '0 0 5px rgba(255,255,255,0.7)'
            }}
          ></div>
        ))}

        {/* Flying embers */}
        {[...Array(12)].map((_, i) => (
          <div
            key={`ember-${i}`}
            className="absolute"
            style={{
              bottom: `${Math.random() * 20}%`,
              left: `${36 + Math.random() * 28}%`,
              animation: `emberFly ${3 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <div 
              className="w-1 h-1 rounded-full"
              style={{
                backgroundColor: Math.random() > 0.5 ? '#FF9FB3' : '#E6C77A',
                boxShadow: '0 0 3px currentColor'
              }}
            ></div>
          </div>
        ))}
      </div>

      {/* Mystical particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={`particle-${i}`}
          className="absolute rounded-full"
          style={{
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            top: `${Math.random() * 80}%`,
            left: `${Math.random() * 100}%`,
            backgroundColor: Math.random() > 0.5 ? '#FF9FB3' : '#E6C77A',
            opacity: Math.random() * 0.3 + 0.1,
            animation: `floatUp ${5 + Math.random() * 8}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 6}s`
          }}
        ></div>
      ))}

      <div className="relative z-20 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 border border-[#FF9FB3]/30 text-[#FF9FB3] px-4 py-2 mb-8 text-sm font-raleway font-semibold rounded-full bg-[#FF9FB3]/5 backdrop-blur-sm animate-fade-up">
              <span className="w-2 h-2 bg-[#FF9FB3] rounded-full shadow-[0_0_8px_#FF9FB3]"></span>
              Young Adult Author
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-cinzel text-[#D6D8E0] mb-6 leading-tight animate-fade-up drop-shadow-[0_0_30px_rgba(255,159,179,0.2)]">
              {authorInfo.name}
            </h1>
            <div className="w-24 h-[3px] bg-gradient-to-r from-[#C23B4A] via-[#FF9FB3] to-[#E6C77A] mb-8 mx-auto md:mx-0 rounded-full"></div>
            <p className="text-xl text-[#FF9FB3] mb-6 font-raleway font-semibold animate-fade-up-delayed">
              Author of the <span className="text-[#E6C77A] font-bold">Secret Series</span>
            </p>
            <p className="text-[#D6D8E0]/50 leading-relaxed max-w-lg mx-auto md:mx-0 font-inter text-base border-l-2 border-[#C23B4A]/50 pl-6 py-2 animate-fade-up-delayed">
              "Just when they thought the adventure was over, a new one began."
            </p>
            <div className="flex flex-wrap gap-3 my-8 justify-center md:justify-start animate-fade-up-delayed-2">
              {authorInfo.roles.map((role, i) => (
                <span key={i} className="px-4 py-2 bg-[#D6D8E0]/3 backdrop-blur-sm text-[#D6D8E0]/60 text-sm font-raleway font-semibold border border-[#FF9FB3]/20 hover:border-[#FF9FB3]/50 hover:text-[#FF9FB3] hover-lift transition-all rounded-full">
                  {role}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-up-delayed-2">
              <a href="#about" onClick={(e) => handleScroll(e, '#about')} className="px-8 py-4 bg-gradient-to-r from-[#C23B4A] to-[#A3303E] text-white font-raleway font-bold hover:shadow-[0_0_30px_rgba(194,59,74,0.4)] transition-all text-center hover-lift rounded-full">
                About the Author
              </a>
              <a href="#books" onClick={(e) => handleScroll(e, '#books')} className="px-8 py-4 border-2 border-[#FF9FB3]/40 text-[#FF9FB3] font-raleway font-bold hover:border-[#FF9FB3] hover:bg-[#FF9FB3]/5 transition-all text-center hover-lift rounded-full">
                View Books
              </a>
            </div>
          </div>

          <div className="relative mx-auto max-w-sm animate-fade-up">
            <div className="relative">
              <div className="absolute -inset-12 bg-[#FF9FB3]/8 rounded-full blur-3xl animate-mystical-glow"></div>
              <div className="absolute -inset-6 bg-[#E6C77A]/5 rounded-full blur-2xl"></div>
              
              <div className="relative bg-gradient-to-br from-[#0A0F1E]/90 to-[#101C36]/80 backdrop-blur-sm shadow-2xl border border-[#C23B4A]/20 overflow-hidden hover-lift">
                <div className="aspect-[3/4] overflow-hidden flex items-center justify-center bg-gradient-to-br from-[#0A0F1E] to-[#101C36]">
                  <div className="text-center p-8 relative">
                    <div className="relative w-40 h-52 mx-auto mb-4">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#C23B4A] to-[#A3303E] rounded-r-lg shadow-[0_0_40px_rgba(194,59,74,0.3)]"></div>
                      <div className="absolute left-0 top-0 w-3 h-full bg-gradient-to-r from-[#0A0F1E] to-[#C23B4A]/50 rounded-l-sm"></div>
                      <div className="absolute top-2 left-4 right-4 h-[1px] bg-[#E6C77A]/30"></div>
                      <div className="absolute top-1/2 left-4 right-4 h-[1px] bg-[#FF9FB3]/20"></div>
                      <div className="absolute top-4 right-4 w-1 h-1 bg-[#E6C77A] rounded-full animate-twinkle"></div>
                      <div className="absolute bottom-8 left-6 w-1 h-1 bg-[#FF9FB3] rounded-full animate-twinkle" style={{ animationDelay: '1s' }}></div>
                      <div className="absolute top-1/3 right-8 w-0.5 h-0.5 bg-[#E6C77A] rounded-full animate-twinkle" style={{ animationDelay: '2s' }}></div>
                    </div>
                    <div className="text-2xl font-cinzel font-bold text-[#E6C77A] mb-2 drop-shadow-[0_0_10px_rgba(230,199,122,0.3)]">GS</div>
                    <p className="text-xs font-raleway font-semibold text-[#D6D8E0]/50 uppercase tracking-wider">{authorInfo.name}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-32 h-16 bg-gradient-to-b from-[#FF9FB3]/10 to-transparent rounded-full blur-2xl animate-mystical-glow"></div>
          </div>
        </div>
      </div>
    </section>
  )
}