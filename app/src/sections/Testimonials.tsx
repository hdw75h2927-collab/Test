import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Button } from '@/components/ui/button'

const testimonials = [
  {
    name: 'Мария Соколова',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Потрясающая клиника! Делала имплантацию у доктора Петрова — всё прошло абсолютно безболезненно. Очень внимательный персонал, современное оборудование. Теперь только сюда!',
    service: 'Имплантация',
    date: '2 недели назад',
  },
  {
    name: 'Дмитрий Волков',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Хожу в эту клинику уже 5 лет. Отличные специалисты, всегда чисто и комфортно. Особенно нравится подход к детям — мой сын теперь не боится стоматологов!',
    service: 'Детская стоматология',
    date: '1 месяц назад',
  },
  {
    name: 'Анна Морозова',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Проходила курс отбеливания Zoom 4 — результат превзошёл все ожидания! Зубы стали на 8 тонов светлее. Спасибо доктору Смирновой за профессионализм!',
    service: 'Отбеливание',
    date: '2 месяца назад',
  },
  {
    name: 'Сергей Кузнецов',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Лечил кариес у доктора Иванова. Очень доволен работой — пломба не отличить от настоящего зуба! Цены адекватные, качество на высоте.',
    service: 'Лечение кариеса',
    date: '3 месяца назад',
  },
  {
    name: 'Ольга Попова',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Ношу элайнеры Invisalign уже 8 месяцев — зубы выровнялись значительно. Доктор Смирнова всегда на связи, отвечает на все вопросы. Рекомендую!',
    service: 'Ортодонтия',
    date: '4 месяца назад',
  },
]

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
            Отзывы пациентов
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Что говорят <span className="text-gradient">наши пациенты</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Более 50 000 довольных пациентов доверяют нам заботу о своей улыбке
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Desktop Grid */}
          <div className="hidden lg:grid grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} isInView={isInView} />
            ))}
          </div>

          {/* Mobile/Tablet Carousel */}
          <div className="lg:hidden">
            <div className="overflow-hidden">
              <motion.div
                className="flex"
                animate={{ x: `-${currentIndex * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <TestimonialCard testimonial={testimonial} index={index} isInView={isInView} />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevSlide}
                className="rounded-full border-2 border-teal-200 hover:bg-teal-50"
              >
                <ChevronLeft className="w-5 h-5 text-teal-600" />
              </Button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentIndex ? 'bg-teal-600' : 'bg-teal-200'
                    }`}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={nextSlide}
                className="rounded-full border-2 border-teal-200 hover:bg-teal-50"
              >
                <ChevronRight className="w-5 h-5 text-teal-600" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8"
        >
          <div className="flex items-center gap-4">
            <div className="text-5xl font-bold text-gray-900">4.9</div>
            <div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="text-sm text-gray-500">На основе 2,847 отзывов</div>
            </div>
          </div>
          <div className="flex gap-4">
            {['Google', 'Яндекс', '2ГИС'].map((platform) => (
              <div key={platform} className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium text-gray-700">{platform}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

interface TestimonialCardProps {
  testimonial: typeof testimonials[0]
  index: number
  isInView: boolean
}

function TestimonialCard({ testimonial, index, isInView }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 * index }}
      className="bg-gray-50 rounded-2xl p-6 h-full flex flex-col"
    >
      {/* Quote Icon */}
      <Quote className="w-10 h-10 text-teal-200 mb-4" />

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>

      {/* Text */}
      <p className="text-gray-700 mb-6 flex-grow">{testimonial.text}</p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-grow">
          <div className="font-semibold text-gray-900">{testimonial.name}</div>
          <div className="text-sm text-teal-600">{testimonial.service}</div>
        </div>
        <div className="text-sm text-gray-400">{testimonial.date}</div>
      </div>
    </motion.div>
  )
}
