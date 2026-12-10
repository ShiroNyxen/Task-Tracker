import { useEffect } from 'react'

export default function Modal({ isOpen, onClose, title, children }){
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose}/>
       <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-[fadeIn_0.2s_ease-out]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          <button className="text-gray-400 hover:text-gray-600 transition-colors text-xl leading-none" onClick={onClose}>X</button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  )
}