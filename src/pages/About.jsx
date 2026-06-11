import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import './About.css'

const About = () => {
  const parallaxRef = useRef(null)
  const storyRef = useRef(null)
  const valuesRef = useRef(null)
  const teamRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"]
  })

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  const storyInView = useInView(storyRef, { once: true, margin: "-100px" })
  const valuesInView = useInView(valuesRef, { once: true, margin: "-100px" })
  const teamInView = useInView(teamRef, { once: true, margin: "-100px" })

  const values = [
    {
      number: '01',
      title: 'Качество',
      description: 'Мы используем только свежие и отборные продукты от проверенных поставщиков.'
    },
    {
      number: '02',
      title: 'Традиции',
      description: 'Сохраняем аутентичные рецепты, передаваемые из поколения в поколение.'
    },
    {
      number: '03',
      title: 'Гостеприимство',
      description: 'Каждый гость для нас — почётный, и мы стремимся создать тёплую атмосферу.'
    },
    {
      number: '04',
      title: 'Инновации',
      description: 'Не боимся экспериментировать, сочетая традиции с современными техниками.'
    }
  ]

  const teamMembers = [
    {
      name: 'Рустам Каримов',
      role: 'Шеф-повар',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&h=500&fit=crop',
      description: 'Более 20 лет опыта в восточной кухне'
    },
    {
      name: 'Азиза Холматова',
      role: 'Су-шеф',
      image: 'https://images.unsplash.com/photo-1583394293214-28ez24e8a6c?w=400&h=500&fit=crop',
      description: 'Мастер традиционной выпечки'
    },
    {
      name: 'Тимур Юсупов',
      role: 'Управляющий',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop',
      description: 'Гарантирует безупречный сервис'
    }
  ]

  return (
    <motion.main
      className="about-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1920&h=600&fit=crop" 
            alt="About background"
          />
          <div className="about-hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="page-subtitle">Узнайте нас ближе</span>
            <h1>О нас</h1>
            <p>История любви к кулинарному искусству и гостеприимству</p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section" ref={storyRef}>
        <div className="container">
          <div className="story-grid">
            <motion.div
              className="story-content"
              initial={{ opacity: 0, x: -50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="section-subtitle">Наша история</span>
              <h2>От семейных <span className="text-gradient">традиций</span> к ресторану</h2>
              <p>
                Creative Gulistan начался как мечта — создать место, где каждый гость почувствует себя 
                как дома, наслаждаясь лучшими блюдами восточной кухни.
              </p>
              <p>
                В 2009 году наш основатель, вдохновлённый кулинарными традициями своей семьи, 
                открыл небольшое кафе в сердце Ташкента. Сегодня Creative Gulistan — это 
                уютный ресторан, где встречаются вековые рецепты и современное гастрономическое искусство.
              </p>
              <p>
                Наша философия проста: использовать только лучшие ингредиенты, готовить с любовью 
                и заботиться о каждом госте так, как это делали наши предки.
              </p>

              <div className="story-stats">
                <div className="stat">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Лет опыта</span>
                </div>
                <div className="stat">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Блюд в меню</span>
                </div>
                <div className="stat">
                  <span className="stat-number">10K+</span>
                  <span className="stat-label">Довольных гостей</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="story-images"
              initial={{ opacity: 0, x: 50 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="story-image-main">
                <img 
                  src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=700&fit=crop" 
                  alt="Restaurant interior"
                />
              </div>
              <div className="story-image-accent">
                <img 
                  src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=400&fit=crop" 
                  alt="Restaurant dish"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Parallax Quote Section */}
      <section className="quote-section" ref={parallaxRef}>
        <motion.div className="quote-bg" style={{ y: parallaxY }}>
          <img 
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&h=800&fit=crop" 
            alt="Kitchen"
          />
        </motion.div>
        <div className="quote-overlay"></div>
        <div className="container">
          <motion.blockquote
            className="quote-content"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <svg className="quote-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 11H6C5.46957 11 4.96086 10.7893 4.58579 10.4142C4.21071 10.0391 4 9.53043 4 9V7C4 6.46957 4.21071 5.96086 4.58579 5.58579C4.96086 5.21071 5.46957 5 6 5H8C8.53043 5 9.03914 5.21071 9.41421 5.58579C9.78929 5.96086 10 6.46957 10 7V15C10 16.0609 9.57857 17.0783 8.82843 17.8284C8.07828 18.5786 7.06087 19 6 19H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20 11H16C15.4696 11 14.9609 10.7893 14.5858 10.4142C14.2107 10.0391 14 9.53043 14 9V7C14 6.46957 14.2107 5.96086 14.5858 5.58579C14.9609 5.21071 15.4696 5 16 5H18C18.5304 5 19.0391 5.21071 19.4142 5.58579C19.7893 5.96086 20 6.46957 20 7V15C20 16.0609 19.5786 17.0783 18.8284 17.8284C18.0783 18.5786 17.0609 19 16 19H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p>Еда — это не просто питание. Это история, культура и любовь, которую мы делим с каждым, кто садится за наш стол.</p>
            <cite>— Рустам Каримов, Шеф-повар</cite>
          </motion.blockquote>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section" ref={valuesRef}>
        <div className="container">
          <motion.div
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span>Наша философия</span>
            <h2>Ценности, которые нас ведут</h2>
          </motion.div>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="value-card"
                initial={{ opacity: 0, y: 50 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <span className="value-number">{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section" ref={teamRef}>
        <div className="team-bg"></div>
        <div className="container">
          <motion.div
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span>Наша команда</span>
            <h2>Мастера своего дела</h2>
          </motion.div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="team-card"
                initial={{ opacity: 0, y: 50 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                  <div className="team-overlay">
                    <p>{member.description}</p>
                  </div>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <span>{member.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.main>
  )
}

export default About
