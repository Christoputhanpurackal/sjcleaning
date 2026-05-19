import React from 'react'

export default function FloatingWhatsApp() {
  return (
    <a href="https://wa.me/917034071793" target="_blank" rel="noreferrer" className="fixed right-4 bottom-6 z-50">
      <div className="floating-whatsapp bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 11-7.6-12.3 8.38 8.38 0 013.8.9L21 3v8.5z" />
        </svg>
      </div>
    </a>
  )
}
