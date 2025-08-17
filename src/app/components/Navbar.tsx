'use client'
import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useStore } from '../store/index.ts'

// Define the type for page keys
type PageKey = 'home' | 'about' | 'projects' | 'contact'

const navLinks = [
  { name: 'Home', page: 'home' as PageKey, path: '/' },
  { name: 'About Us', page: 'about' as PageKey, path: '/about' },
  { name: 'Our Projects', page: 'projects' as PageKey, path: '/projects' },
  { name: 'Contact Us', page: 'contact' as PageKey, path: '/contact' },
]

export default function Navbar() {
  const { page, setPage } = useStore() as {
    page: PageKey
    setPage: (page: PageKey) => void
  }
  const navbarRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // highlight nav based on url
    const match = navLinks.find(link => pathname === link.path)
    if (match) setPage(match.page)
  }, [pathname, setPage])

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 100) {
        navbarRef.current?.classList.add('scrolled')
      } else {
        navbarRef.current?.classList.remove('scrolled')
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      ref={navbarRef}
      className="navbar fixed top-0 w-full z-[1000] py-5 px-[5%] bg-gradient-to-b from-black/80 to-black/0 backdrop-blur transition-all duration-300"
    >
      <div className="flex justify-between items-center max-w-[1400px] mx-auto">
        <div className="logo font-playfair text-[28px] font-bold text-[#d4af37] tracking-[2px]">
          FOREST VILLA
        </div>
        <ul className="hidden md:flex gap-10 list-none">
          {navLinks.map((nav) => (
            <li key={nav.page}>
              <a
                href={nav.path}
                className={`nav-link relative font-normal text-[16px] transition-all duration-300 ${
                  page === nav.page ? 'text-[#d4af37] active' : 'text-white'
                }`}
                onClick={e => {
                  e.preventDefault()
                  setPage(nav.page)
                  router.push(nav.path)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                {nav.name}
                <span className={`absolute left-0 -bottom-1 h-[2px] bg-[#d4af37] transition-all duration-300 ${page === nav.page ? 'w-full' : 'w-0'}`}></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}