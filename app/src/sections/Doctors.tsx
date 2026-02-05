import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, GraduationCap, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const doctors = [
  {
    name: 'Александр Петров',
    position: 'Главный врач, хирург-имплантолог',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop',
    experience: '18 лет опыта',
    education: 'МГМСУ им. Евдокимова',
    specialization: 'Имплантация, костная пластика, синус-лифтинг',
    certificates: ['Straumann', 'Nobel Biocare', 'Dentsply Sirona'],
    description: 'Ведущий специалист в области имплантологии. Провёл более 5000 успешных операций по установке имплантатов.',
  },
  {
    name: 'Елена Смирнова',
    position: 'Врач-ортодонт',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop',
    experience: '12 лет опыта',
    education: 'Первый МГМУ им. Сеченова',
    specialization: 'Исправление прикуса, элайнеры, брекеты',
    certificates: ['Invisalign Diamond', 'Ormco', '3M Unitek'],
    description: 'Специалист по исправлению прикуса любой сложности. Сертифицированный провайдер Invisalign.',
  },
  {
    name: 'Михаил Иванов',
    position: 'Врач-терапевт, эндодонтист',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=500&fit=crop',
    experience: '15 лет опыта',
    education: 'РНИМУ им. Пирогова',
    specialization: 'Лечение кариеса, эндодонтия, реставрация',
    certificates: ['Dentsply Maillefer', 'Kerr', 'Ivoclar Vivadent'],
    description: 'Эксперт в области эндодонтии и эстетической реставрации зубов. Работает с микроскопом.',
  },
  {
    name: 'Анна Козлова',
    position: 'Детский стоматолог',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop',
    experience: '10 лет опыта',
    education: 'МГМСУ им. Евдокимова',
    specialization: 'Детская стоматология, профилактика, лечение под седацией',
    certificates: ['Детская стоматология', 'Седация'],
    description: 'Специалист по работе с детьми всех возрастов. Создаёт комфортную атмосферу для маленьких пациентов.',
  },
]

export function Doctors() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="doctors" className="py-24 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
            Наша команда
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Профессионалы <span className="text-gradient">высшего класса</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Наши врачи — это команда экспертов с многолетним опытом и международными сертификатами.
          </p>
        </motion.div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                    {/* Image */}
                    <div className="relative h-72 overflow-hidden">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-1">{doctor.name}</h3>
                        <p className="text-white/80 text-sm">{doctor.position}</p>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                        <Award className="w-4 h-4 text-teal-600" />
                        <span>{doctor.experience}</span>
                      </div>
                      <p className="text-gray-500 text-sm line-clamp-2">{doctor.specialization}</p>
                    </div>
                  </div>
                </DialogTrigger>

                <DialogContent className="sm:max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">{doctor.name}</DialogTitle>
                  </DialogHeader>
                  <div className="mt-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Image */}
                      <div className="rounded-xl overflow-hidden">
                        <img
                          src={doctor.image}
                          alt={doctor.name}
                          className="w-full h-64 object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div>
                        <p className="text-teal-600 font-medium mb-4">{doctor.position}</p>
                        <p className="text-gray-600 mb-4">{doctor.description}</p>

                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <GraduationCap className="w-5 h-5 text-teal-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-gray-900">Образование</div>
                              <div className="text-sm text-gray-600">{doctor.education}</div>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Award className="w-5 h-5 text-teal-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-gray-900">Сертификаты</div>
                              <div className="text-sm text-gray-600">{doctor.certificates.join(', ')}</div>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Calendar className="w-5 h-5 text-teal-600 mt-0.5" />
                            <div>
                              <div className="font-medium text-gray-900">Опыт работы</div>
                              <div className="text-sm text-gray-600">{doctor.experience}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex justify-end">
                      <Button
                        onClick={() => {
                          const element = document.querySelector('#contact')
                          if (element) element.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white"
                      >
                        Записаться к врачу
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
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-3xl p-8 md:p-12 text-center text-white"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Нужна консультация специалиста?
          </h3>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Запишитесь на бесплатную консультацию и получите персональный план лечения
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => {
              const element = document.querySelector('#contact')
              if (element) element.scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-white text-teal-600 hover:bg-gray-100"
          >
            Записаться на консультацию
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
