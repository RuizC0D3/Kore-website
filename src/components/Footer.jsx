import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Cpu, Zap, Monitor, Smartphone, Mail, Send } from 'lucide-react'
import { toast } from 'sonner'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const [email, setEmail] = useState('')

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.success('¡Gracias por suscribirte!', {
        description: 'Te mantendremos informado de novedades.'
      })
      setEmail('')
    } else {
      toast.error('Por favor ingresa un email válido')
    }
  }

  return (
    <footer className="bg-text text-background py-16 mt-20 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link to="/" className="text-2xl md:text-3xl font-bold tracking-tight mb-4 block">
              KORE
            </Link>
            <p className="text-sm text-opacity-70 mb-6 max-w-sm">
              E-commerce minimalista de alto rendimiento. Productos tecnológicos seleccionados con cuidado para la mejor experiencia.
            </p>
            <div className="flex gap-4 mb-6">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-opacity-70 hover:text-accent transition-colors" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.72.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-1.166.165c.567.874 1.818 1.49 3.16 1.557a4.918 4.918 0 01-3.014 1.266 9.86 9.86 0 005.351 1.573c-2.006 1.572-4.543 2.517-7.378 2.517H.611a13.927 13.927 0 007.556 2.216c9.053 0 13.988-7.66 13.988-13.988 0-.213-.005-.425-.014-.636a10.003 10.003 0 002.46-2.547z" />
                </svg>
              </a>
              <a href="https://github.com/RuizC0D3/Kore-website" target="_blank" rel="noopener noreferrer" className="text-opacity-70 hover:text-accent transition-colors" aria-label="GitHub">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.699-.61.699-.61 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.64 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.37.202 2.389.1 2.64.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-opacity-70 hover:text-accent transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.644-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.644 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="flex gap-2 max-w-md">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Tu email"
                  className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-sm text-background placeholder:text-opacity-50 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                />
              </div>
              <button
                type="submit"
                className="bg-accent text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Suscribirse</span>
              </button>
            </form>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Categorías</h3>
            <ul className="space-y-3 text-sm text-opacity-70">
              <li>
                <Link to="/category/1" className="hover:text-accent transition-colors flex items-center gap-2">
                  <Cpu className="w-4 h-4" /> Procesadores
                </Link>
              </li>
              <li>
                <Link to="/category/2" className="hover:text-accent transition-colors flex items-center gap-2">
                  <Zap className="w-4 h-4" /> Tarjetas Gráficas
                </Link>
              </li>
              <li>
                <Link to="/category/3" className="hover:text-accent transition-colors flex items-center gap-2">
                  <Monitor className="w-4 h-4" /> Consolas
                </Link>
              </li>
              <li>
                <Link to="/category/4" className="hover:text-accent transition-colors flex items-center gap-2">
                  <Smartphone className="w-4 h-4" /> Celulares
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Empresa</h3>
            <ul className="space-y-3 text-sm text-opacity-70">
              <li><Link to="/about" className="hover:text-accent transition-colors">Sobre Nosotros</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Soporte</h3>
            <ul className="space-y-3 text-sm text-opacity-70">
              <li><Link to="/help" className="hover:text-accent transition-colors">Help Center</Link></li>
              <li><Link to="/terms" className="hover:text-accent transition-colors">Términos de Servicio</Link></li>
              <li><Link to="/privacy" className="hover:text-accent transition-colors">Política de Privacidad</Link></li>
              <li><Link to="/shipping" className="hover:text-accent transition-colors">Envíos y Devoluciones</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-opacity-20 mt-12 pt-8 text-center text-sm text-opacity-70">
          <p>© {currentYear} KORE. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
