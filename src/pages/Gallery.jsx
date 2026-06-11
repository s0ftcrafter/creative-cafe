import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import './Gallery.css'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [activeFilter, setActiveFilter] = useState('all')
  const galleryRef = useRef(null)
  const galleryInView = useInView(galleryRef, { once: true, margin: "-100px" })

  const filters = [
    { id: 'all', name: 'Все' },
    { id: 'food', name: 'Блюда' },
    { id: 'interior', name: 'Интерьер' },
    { id: 'events', name: 'События' }
  ]

  const images = [
    {
      id: 1,
      category: 'food',
      src: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=600&fit=crop',
      title: 'Плов Самаркандский',
      description: 'Наше фирменное блюдо'
    },
    {
      id: 2,
      category: 'interior',
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
      title: 'Главный зал',
      description: 'Уютная атмосфера'
    },
    {
      id: 3,
      category: 'food',
      src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop',
      title: 'Шашлык из баранины',
      description: 'Готовим на открытом огне'
    },
    {
      id: 4,
      category: 'events',
      src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=600&fit=crop',
      title: 'Празднования',
      description: 'Идеальное место для торжеств'
    },
    {
      id: 5,
      category: 'food',
      src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
      title: 'Авторская подача',
      description: 'Внимание к деталям'
    },
    {
      id: 6,
      category: 'interior',
      src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop',
      title: 'VIP комната',
      description: 'Для особых гостей'
    },
    {
      id: 7,
      category: 'food',
      src: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop',
      title: 'Домашний лагман',
      description: 'По традиционному рецепту'
    },
    {
      id: 8,
      category: 'events',
      src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&h=600&fit=crop',
      title: 'Банкеты',
      description: 'Организация мероприятий'
    },
    {
      id: 9,
      category: 'interior',
      src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&h=600&fit=crop',
      title: 'Терраса',
      description: 'Летняя площадка'
    },
    {
      id: 10,
      category: 'food',
      src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop',
      title: 'Гриль меню',
      description: 'Свежее мясо каждый день'
    },
    {
      id: 11,
      category: 'food',
      src: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=800&h=600&fit=crop',
      title: 'Восточные сладости',
      description: 'Традиционные десерты'
    },
    {
      id: 12,
      category: 'interior',
      src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=600&fit=crop',
      title: 'Зона отдыха',
      description: 'Комфорт и уют'
    }
  ]

  const filteredImages = activeFilter === 'all' 
    ? images 
    : images.filter(img => img.category === activeFilter)

  return (
    <motion.main
      className="gallery-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="gallery-hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=600&fit=crop" 
            alt="Gallery background"
          />
          <div className="gallery-hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="gallery-hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="page-subtitle">Визуальное путешествие</span>
            <h1>Галерея</h1>
            <p>Погрузитесь в атмосферу Creative Gulistan</p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section" ref={galleryRef}>
        <div className="container">
          {/* Filters */}
          <motion.div
            className="gallery-filters"
            initial={{ opacity: 0, y: 30 }}
            animate={galleryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.name}
              </button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div className="gallery-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  className="gallery-item"
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="gallery-item-image">
                    <img src={image.src} alt={image.title} />
                    <div className="gallery-item-overlay">
                      <div className="gallery-item-content">
                        <h3>{image.title}</h3>
                        <p>{image.description}</p>
                        <span className="view-icon">
                          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                            <path d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedImage.src} alt={selectedImage.title} />
              <div className="lightbox-info">
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.description}</p>
              </div>
              <button 
                className="lightbox-close"
                onClick={() => setSelectedImage(null)}
                aria-label="Close lightbox"
              >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instagram CTA */}
      <section className="instagram-cta">
        <div className="container">
          <motion.div
            className="instagram-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="instagram-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
                <circle cx="18" cy="6" r="1.5" fill="currentColor"/>
              </svg>
            </div>
            <h2>Подписывайтесь на наш Instagram</h2>
            <p>Следите за новостями, специальными предложениями и кулинарным вдохновением</p>
            <a 
              href="https://www.instagram.com/creative_gulistan" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary"
            >
              @creative_gulistan
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </motion.div>
        </div>
      </section>
    </motion.main>
  )
}

export default Gallery
