import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import './Home.css'

const Home = () => {
  const heroRef = useRef(null)
  const aboutRef = useRef(null)
  const featuresRef = useRef(null)
  const menuPreviewRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.2])

  const aboutInView = useInView(aboutRef, { once: true, margin: "-100px" })
  const featuresInView = useInView(featuresRef, { once: true, margin: "-100px" })
  const menuInView = useInView(menuPreviewRef, { once: true, margin: "-100px" })

  const menuItems = [
    {
      title: "Плов Самаркандский",
      description: "Традиционный плов с нежной бараниной и ароматными специями",
      price: "65 000",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop"
    },
    {
      title: "Шашлык из баранины",
      description: "Сочный шашлык из отборной баранины на мангале",
      price: "85 000",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop"
    },
    {
      title: "Лагман",
      description: "Домашняя лапша с овощами и говядиной в ароматном бульоне",
      price: "55 000",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop"
    }
  ]

  const features = [
    {
      icon: (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2"/>
          <path d="M32 18V32L42 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: "Свежие продукты",
      description: "Только качественные ингредиенты от проверенных поставщиков"
    },
    {
      icon: (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 8L38 24H54L41 34L46 50L32 40L18 50L23 34L10 24H26L32 8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Авторские рецепты",
      description: "Уникальные блюда от шеф-повара с многолетним опытом"
    },
    {
      icon: (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="20" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="2"/>
          <path d="M20 20V16C20 12 24 8 32 8C40 8 44 12 44 16V20" stroke="currentColor" strokeWidth="2"/>
          <circle cx="32" cy="36" r="4" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      title: "Премиум сервис",
      description: "Внимательное обслуживание и уютная атмосфера"
    }
  ]

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="hero" ref={heroRef}>
        <motion.div 
          className="hero-bg"
          style={{ y: heroY, scale: heroScale }}
        >
          <div className="hero-overlay"></div>
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop" 
            alt="Creative Gulistan Restaurant Interior"
          />
        </motion.div>

        <motion.div 
          className="hero-content"
          style={{ opacity: heroOpacity }}
        >
          <div className="hero-content-inner">
            <motion.span
              className="hero-tagline"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Добро пожаловать в
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Creative<br />
              <span className="highlight">Gulistan</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Откройте для себя изысканные вкусы восточной кухни в современном исполнении. 
              Каждое блюдо — это история традиций и креативности.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Link to="/menu" className="btn-primary">
                Посмотреть меню
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link to="/contact" className="btn-secondary">
                Забронировать стол
              </Link>
            </motion.div>
          </div>

          <motion.div 
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <span>Листайте вниз</span>
            <div className="scroll-line">
              <div className="scroll-dot"></div>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <div className="hero-decorations">
          <motion.div 
            className="decoration decoration-1"
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="decoration decoration-2"
            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </section>

      {/* About Preview Section */}
      <section className="about-preview" ref={aboutRef}>
        <div className="container">
          <div className="about-grid">
            <motion.div
              className="about-images"
              initial={{ opacity: 0, x: -50 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="about-image-main">
                <img 
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=800&fit=crop" 
                  alt="Restaurant dish"
                />
              </div>
              <div className="about-image-secondary">
                <img 
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=500&fit=crop" 
                  alt="Chef preparing food"
                />
              </div>
              <div className="about-experience">
                <span className="experience-number">15+</span>
                <span className="experience-text">лет опыта</span>
              </div>
            </motion.div>

            <motion.div
              className="about-content"
              initial={{ opacity: 0, x: 50 }}
              animate={aboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="section-subtitle">О нас</span>
              <h2>Традиции <span className="text-gradient">восточной кухни</span> в современном формате</h2>
              <p>
                Creative Gulistan — это место, где встречаются вековые кулинарные традиции и современное искусство. 
                Наши повара создают блюда, которые рассказывают истории народов Востока, 
                сохраняя аутентичные рецепты и привнося в них элементы современной гастрономии.
              </p>
              <p>
                Мы тщательно отбираем каждый ингредиент, чтобы гарантировать непревзойдённое качество 
                и незабываемые впечатления от каждого посещения.
              </p>
              <Link to="/about" className="btn-primary">
                Узнать больше
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" ref={featuresRef}>
        <div className="features-bg"></div>
        <div className="container">
          <motion.div
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span>Наши преимущества</span>
            <h2>Почему выбирают нас</h2>
          </motion.div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 50 }}
                animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Preview Section */}
      <section className="menu-preview" ref={menuPreviewRef}>
        <div className="container">
          <motion.div
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            animate={menuInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span>Наше меню</span>
            <h2>Популярные блюда</h2>
          </motion.div>

          <div className="menu-grid">
            {menuItems.map((item, index) => (
              <motion.div
                key={index}
                className="menu-card"
                initial={{ opacity: 0, y: 50 }}
                animate={menuInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -10 }}
              >
                <div className="menu-card-image">
                  <img src={item.image} alt={item.title} />
                  <div className="menu-card-overlay">
                    <span className="price">{item.price} сум</span>
                  </div>
                </div>
                <div className="menu-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="menu-cta"
            initial={{ opacity: 0, y: 30 }}
            animate={menuInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link to="/menu" className="btn-primary">
              Полное меню
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-bg">
          <img 
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&h=600&fit=crop" 
            alt="Restaurant atmosphere"
          />
          <div className="cta-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Забронируйте столик</h2>
            <p>Подарите себе и близким незабываемый вечер с изысканными блюдами и тёплой атмосферой</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn-primary">
                Забронировать
              </Link>
              <a href="tel:+998711234567" className="btn-secondary">
                +998 71 123 45 67
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.main>
  )
}

export default Home
