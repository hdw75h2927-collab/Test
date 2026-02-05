import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import { useState } from 'react'

const footerLinks = {
  services: [
    { name: 'Профессиональная гигиена', href: '#services' },
    { name: 'Отбеливание зубов', href: '#services' },
    { name: 'Лечение кариеса', href: '#services' },
    { name: 'Имплантация', href: '#services' },
    { name: 'Ортодонтия', href: '#services' },
    { name: 'Детская стоматология', href: '#services' },
  ],
  company: [
    { name: 'О клинике', href: '#about' },
    { name: 'Наши врачи', href: '#doctors' },
    { name: 'Отзывы', href: '#testimonials' },
    { name: 'Цены', href: '#services' },
    { name: 'Акции', href: '#' },
    { name: 'Блог', href: '#' },
  ],
  support: [
    { name: 'Частые вопросы', href: '#' },
    { name: 'Политика конфиденциальности', href: '#' },
    { name: 'Договор оферты', href: '#' },
    { name: 'Лицензии', href: '#' },
  ],
}

export function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      toast.success('Спасибо за подписку!')
      setEmail('')
    }
  }

  const scrollToSection = (href: string) => {
    if (href === '#') {
      toast.info('Раздел в разработке')
      return
    }
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.a
              href="#hero"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#hero')
              }}
              className="flex items-center gap-3 mb-6"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">D</span>
              </div>
              <div>
                <div className="font-bold text-xl">DentalCare</div>
                <div className="text-teal-400 text-sm">Premium</div>
              </div>
            </motion.a>
            <p className="text-gray-400 mb-6 max-w-sm">
              Современная стоматологическая клиника премиум-класса. 
              Заботимся о вашей улыбке с 2010 года.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a href="tel:+78001234567" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Phone className="w-5 h-5 text-teal-500" />
                +7 (800) 123-45-67
              </a>
              <a href="mailto:info@dentalcare.ru" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5 text-teal-500" />
                info@dentalcare.ru
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                <span>г. Москва, ул. Примерная, д. 123<br />БЦ «МедПлаза», 5 этаж</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Youtube, label: 'Youtube' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    toast.info(`${social.label} в разработке`)
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-teal-600 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Услуги</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">О клинике</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Поддержка</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-12 border-t border-gray-800">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-semibold text-xl mb-2">Подпишитесь на рассылку</h3>
              <p className="text-gray-400">
                Получайте полезные статьи о здоровье зубов и специальные предложения
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3">
              <Input
                type="email"
                placeholder="Ваш email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                required
              />
              <Button
                type="submit"
                className="h-12 px-6 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white"
              >
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2026 DentalCare Premium. Все права защищены.
            </p>
            <p className="text-gray-500 text-sm">
              Лицензия на осуществление медицинской деятельности № ЛО-77-01-012345
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
