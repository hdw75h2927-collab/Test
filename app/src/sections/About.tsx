import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Check, Users, Microscope, Award, Clock } from 'lucide-react'

const features = [
  'Современное оборудование премиум-класса',
  'Опытные врачи с высшей категорией',
  'Индивидуальный подход к каждому пациенту',
  'Безболезненное лечение под седацией',
  'Гарантия на все виды работ до 5 лет',
  'Удобное расположение в центре города',
]

const stats = [
  { icon: Users, value: '50 000+', label: 'Довольных пациентов', color: 'bg-teal-100 text-teal-600' },
  { icon: Microscope, value: '15+', label: 'Лет опыта работы', color: 'bg-cyan-100 text-cyan-600' },
  { icon: Award, value: '25+', label: 'Сертифицированных врачей', color: 'bg-emerald-100 text-emerald-600' },
  { icon: Clock, value: '0', label: 'Очередей и ожиданий', color: 'bg-violet-100 text-violet-600' },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images Grid */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop"
                  alt="Современное оборудование"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=400&fit=crop"
                  alt="Стоматологическая процедура"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="space-y-4 pt-8"
              >
                <img
                  src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=400&h=400&fit=crop"
                  alt="Кабинет стоматолога"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=300&fit=crop"
                  alt="Команда врачей"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
              </motion.div>
            </div>

            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-6 -right-6 bg-gradient-to-br from-teal-500 to-cyan-600 text-white rounded-2xl p-6 shadow-xl"
            >
              <div className="text-4xl font-bold">15+</div>
              <div className="text-sm opacity-90">лет опыта</div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-medium mb-4">
              О клинике
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Мы создаём <span className="text-gradient">идеальные улыбки</span> с 2010 года
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              DentalCare Premium — это современная стоматологическая клиника, где каждый пациент 
              получает индивидуальный подход и комплексное решение dental-проблем любой сложности.
            </p>
            <p className="text-gray-600 mb-8">
              Наша команда состоит из высококвалифицированных специалистов, которые постоянно 
              повышают свою квалификацию и используют только проверенные технологии и материалы 
              мировых брендов.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-teal-600" />
                  </div>
                  <span className="text-gray-700 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-6 text-center hover:bg-gray-100 transition-colors"
            >
              <div className={`w-14 h-14 ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className="w-7 h-7" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
