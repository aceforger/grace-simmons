import { contactInfo, authorInfo } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0A0F1E] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#FF9FB3]/5 rounded-full blur-[80px] animate-mystical-glow"></div>
        <div className="absolute bottom-10 right-10 w-56 h-56 bg-[#E6C77A]/3 rounded-full blur-[70px]"></div>
      </div>
      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 border border-[#FF9FB3]/30 text-[#FF9FB3] px-4 py-2 mb-8 text-sm font-raleway font-semibold rounded-full">
          <span className="w-2 h-2 bg-[#FF9FB3] rounded-full shadow-[0_0_8px_#FF9FB3]"></span>
          Contact
        </div>
        <h2 className="text-4xl md:text-5xl font-cinzel text-[#D6D8E0] mb-6 animate-fade-up">GET IN TOUCH</h2>
        <p className="text-[#D6D8E0]/40 text-lg mb-12 max-w-md mx-auto font-inter animate-fade-up-delayed">
          Reach out to {authorInfo.firstName} directly
        </p>
        <div className="bg-[#101C36]/50 backdrop-blur-sm p-10 shadow-2xl border border-[#C23B4A]/20 rounded-2xl animate-fade-up-delayed-2 hover-lift">
          <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[#C23B4A] to-[#A3303E] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(194,59,74,0.3)]">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          </div>
          <a href={`mailto:${contactInfo.email}`} className="inline-flex items-center gap-3 px-10 py-5 bg-[#C23B4A] text-white font-raleway font-bold hover:bg-[#A3303E] transition-all text-lg w-full justify-center rounded-full shadow-[0_0_20px_rgba(194,59,74,0.2)]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            {contactInfo.email}
          </a>
        </div>
      </div>
    </section>
  )
}