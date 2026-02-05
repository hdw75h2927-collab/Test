import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Stethoscope, 
  Sparkles, 
  Syringe, 
  Wrench, 
  Baby, 
  Scan,
  ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const services = [
  {
    icon: Stethoscope,
    title: 'Профессиональная гигиена',
    description: 'Комплексная чистка зубов от налёта и камня с полировкой и фторированием.',
    price: 'от 3 500 ₽',
    features: ['Ультразвуковая чистка', 'Air Flow полировка', 'Фторирование эмали'],
    color: 'from-teal-500 to-teal-600',
    bgColor: 'bg-teal-50',
  },
  {
    icon: Sparkles,
    title: 'Отбеливание зубов',
    description: 'Безопасное профессиональное отбеливание для ослепительной улыбки.',
    price: 'от 15 000 ₽',
    features: ['Zoom 4 отбеливание', 'Лазерное отбеливание', 'Домашнее отбеливание'],
    color: 'from-cyan-500 to-cyan-600',
    bgColor: 'bg-cyan-50',
  },
  {
    icon: Syringe,
    title: 'Лечение кариеса',
    description: 'Современное лечение с использованием качественных пломбировочных материалов.',
    price: 'от 4 500 ₽',
    features: ['Диагностика', 'Лечение под микроскопом', 'Эстетическая реставрация'],
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50',
  },
  {
    icon: Wrench,
    title: 'Имплантация',
    description: 'Установка имплантатов премиум-класса с пожизненной гарантией.',
    price: 'от 45 000 ₽',
    features: ['Консультация хирурга', 'Установка имплантата', 'Коронка на имплантат'],
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Baby,
    title: 'Детская стоматология',
    description: 'Бережное лечение детей с использованием современных методик.',
    price: 'от 2 000 ₽',
    features: ['Адаптационный визит', 'Лечение под седацией', 'Герметизация фиссур'],
    color: 'from-violet-500 to-violet-600',
    bgColor: 'bg-violet-50',
  },
  {
    icon: Scan,
    title: 'Ортодонтия',
    description: 'Исправление прикуса с помощью брекетов и капп Invisalign.',
    price: 'от 180 000 ₽',
    features: ['3D диагностика', 'Брекеты/каппы', 'Ретейнеры'],
    color: 'from-rose-500 to-rose-600',
    bgColor: 'bg-rose-50',
  },
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
            Наши услуги
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Комплексная стоматологическая <span className="text-gradient">помощь</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Предлагаем полный спектр стоматологических услуг с использованием современного 
            оборудования и материалов премиум-класса.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full">
                    {/* Icon */}
                    <div className={`w-14 h-14 ${service.bgColor} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform relative`}>
                      <service.icon className={`w-7 h-7 text-teal-600`} />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {service.description}
                    </p>

                    {/* Price & Link */}
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-teal-600">
                        {service.price}
                      </span>
                      <span className="flex items-center text-sm font-medium text-gray-500 group-hover:text-teal-600 transition-colors">
                        Подробнее
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </DialogTrigger>

                <DialogContent className="sm:max-w-lg">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${service.bgColor} rounded-xl flex items-center justify-center`}>
                        <service.icon className="w-6 h-6 text-teal-600" />
                      </div>
                      <span>{service.title}</span>
                    </DialogTitle>
                  </DialogHeader>
                  <div className="mt-4">
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Что входит:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-gray-600">
                            <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${service.color}`} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div>
                        <div className="text-sm text-gray-500">Стоимость</div>
                        <div className="text-2xl font-bold text-teal-600">{service.price}</div>
                      </div>
                      <Button 
                        onClick={() => {
                          const element = document.querySelector('#contact')
                          if (element) element.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className={`bg-gradient-to-r ${service.color} text-white`}
                      >
                        Записаться
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            Не нашли нужную услугу? Свяжитесь с нами для консультации.
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              const element = document.querySelector('#contact')
              if (element) element.scrollIntoView({ behavior: 'smooth' })
            }}
            className="border-2 border-teal-200 text-teal-700 hover:bg-teal-50"
          >
            Получить консультацию
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
