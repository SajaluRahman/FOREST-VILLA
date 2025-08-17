'use client'
import Navbar from '../components/Navbar'
import ContactInfo from '../components/ContactInfo'
import ContactForm from '../components/ContactForm'
import { useStore } from '../store/index.ts'

export default function ContactPage() {
  const { page } = useStore()
  return (
    <>
      <Navbar />
<div
  className={
    page === 'contact'
      ? 'flex min-h-screen items-center bg-fixed bg-cover bg-center bg-[url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80)] bg-black/80 py-32 px-[5%]'
      : ''
  }
>
        <div className="max-w-[1200px] w-full grid md:grid-cols-2 gap-20 mx-auto">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </>
  )
}