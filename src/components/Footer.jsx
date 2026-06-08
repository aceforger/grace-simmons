import { useNavigate } from 'react-router-dom'
import { authorInfo, navLinks } from '../data'

export default function Footer() {
  const navigate = useNavigate()

  const handleScroll = (e, href) => {
    e.preventDefault()
    navigate('/' + href)
  }

  return (
    <footer className="bg-[#080C18] text-white border-t border-[#C23B4A]/10">
      <div className="bg-[#050810] border-b border-[#C23B4A]/10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-cinzel font-bold text-[#E6C77A] mb-1">Ready to Publish?</h3>
              <p className="text-[#D6D8E0]/30 text-sm font-inter">Access the go-live portal for your book</p>
            </div>
            <div className="flex justify-center">
              <a
                href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#C23B4A] via-[#D45562] to-[#C23B4A] text-white text-xl font-raleway font-bold py-5 px-12 rounded-full shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-[#C23B4A]/30 animate-mystical-glow"
              >
                Launch & Go-Live Portal
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-cinzel text-lg text-[#E6C77A]">{authorInfo.name}</span>
            </div>
            <p className="text-[#D6D8E0]/30 text-sm font-inter leading-relaxed">Author of the Secret Series</p>
          </div>
          <div>
            <h4 className="text-sm font-raleway font-bold mb-4 text-[#FF9FB3] uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} onClick={(e) => handleScroll(e, link.href)} className="text-[#D6D8E0]/30 hover:text-[#FF9FB3] transition-colors text-sm font-inter">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-raleway font-bold mb-4 text-[#FF9FB3] uppercase tracking-wider">Contact</h4>
            <a href={`mailto:${authorInfo.email}`} className="text-[#D6D8E0]/30 hover:text-[#FF9FB3] transition-colors text-sm font-inter block">{authorInfo.email}</a>
          </div>
        </div>
        <div className="border-t border-[#C23B4A]/10 mt-12 pt-8 text-center">
          <p className="text-[#D6D8E0]/10 text-sm font-inter">
            &copy; {new Date().getFullYear()} {authorInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}