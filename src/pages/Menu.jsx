import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import './Menu.css'

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const menuRef = useRef(null)
  const menuInView = useInView(menuRef, { once: true, margin: "-100px" })

  const categories = [
    { id: 'all', name: 'Все блюда' },
    { id: 'appetizers', name: 'Закуски' },
    { id: 'soups', name: 'Супы' },
    { id: 'main', name: 'Горячее' },
    { id: 'grills', name: 'Мангал' },
    { id: 'desserts', name: 'Десерты' },
    { id: 'drinks', name: 'Напитки' }
  ]

  const menuItems = [
    // Закуски
    {
      id: 1,
      category: 'appetizers',
      name: 'Ассорти восточных закусок',
      description: 'Хумус, баба гануш, мутабаль с теплыми лепёшками',
      price: '45 000',
      image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400&h=300&fit=crop',
      tags: ['Популярное']
    },
    {
      id: 2,
      category: 'appetizers',
      name: 'Самса с бараниной',
      description: 'Хрустящее тесто, сочная баранина с луком и специями',
      price: '25 000',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
      tags: ['Хит']
    },
    {
      id: 3,
      category: 'appetizers',
      name: 'Долма виноградная',
      description: 'Нежная говядина с рисом в виноградных листьях',
      price: '35 000',
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop',
      tags: []
    },
    // Супы
    {
      id: 4,
      category: 'soups',
      name: 'Шурпа по-узбекски',
      description: 'Наваристый суп с бараниной, овощами и зеленью',
      price: '40 000',
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
      tags: ['Популярное']
    },
    {
      id: 5,
      category: 'soups',
      name: 'Мастава',
      description: 'Традиционный рисовый суп с овощами и катыком',
      price: '35 000',
      image: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=400&h=300&fit=crop',
      tags: []
    },
    // Горячее
    {
      id: 6,
      category: 'main',
      name: 'Плов Самаркандский',
      description: 'Традиционный плов с нежной бараниной и ароматными специями',
      price: '65 000',
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',
      tags: ['Фирменное']
    },
    {
      id: 7,
      category: 'main',
      name: 'Лагман домашний',
      description: 'Домашняя лапша с овощами и говядиной в ароматном бульоне',
      price: '55 000',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
      tags: ['Хит']
    },
    {
      id: 8,
      category: 'main',
      name: 'Манты',
      description: 'Сочные манты с бараниной на пару, подаются со сметаной',
      price: '50 000',
      image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=300&fit=crop',
      tags: []
    },
    {
      id: 9,
      category: 'main',
      name: 'Чучвара в бульоне',
      description: 'Миниатюрные пельмени с говядиной в наваристом бульоне',
      price: '45 000',
      image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=300&fit=crop',
      tags: []
    },
    // Мангал
    {
      id: 10,
      category: 'grills',
      name: 'Шашлык из баранины',
      description: 'Сочный шашлык из отборной баранины на мангале',
      price: '85 000',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
      tags: ['Фирменное']
    },
    {
      id: 11,
      category: 'grills',
      name: 'Люля-кебаб',
      description: 'Ароматный кебаб из рубленой баранины с восточными специями',
      price: '70 000',
      image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop',
      tags: ['Хит']
    },
    {
      id: 12,
      category: 'grills',
      name: 'Цыплёнок тандыр',
      description: 'Целый цыплёнок, запечённый в тандыре до золотистой корочки',
      price: '95 000',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop',
      tags: []
    },
    {
      id: 13,
      category: 'grills',
      name: 'Казан-кебаб',
      description: 'Томлёное мясо баранины с картофелем в казане',
      price: '80 000',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop',
      tags: []
    },
    // Десерты
    {
      id: 14,
      category: 'desserts',
      name: 'Пахлава медовая',
      description: 'Слоёный десерт с орехами и медовым сиропом',
      price: '30 000',
      image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=400&h=300&fit=crop',
      tags: ['Популярное']
    },
    {
      id: 15,
      category: 'desserts',
      name: 'Чак-чак',
      description: 'Традиционный восточный десерт из теста с мёдом',
      price: '25 000',
      image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=400&h=300&fit=crop',
      tags: []
    },
    {
      id: 16,
      category: 'desserts',
      name: 'Халва самаркандская',
      description: 'Нежная халва с фисташками и миндалём',
      price: '20 000',
      image: 'https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?w=400&h=300&fit=crop',
      tags: []
    },
    // Напитки
    {
      id: 17,
      category: 'drinks',
      name: 'Чай зелёный с травами',
      description: 'Ароматный зелёный чай с мятой и лимоном',
      price: '15 000',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop',
      tags: []
    },
    {
      id: 18,
      category: 'drinks',
      name: 'Компот из сухофруктов',
      description: 'Домашний компот из узбекских сухофруктов',
      price: '12 000',
      image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop',
      tags: []
    },
    {
      id: 19,
      category: 'drinks',
      name: 'Айран',
      description: 'Освежающий кисломолочный напиток',
      price: '10 000',
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&h=300&fit=crop',
      tags: ['Освежающий']
    }
  ]

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <motion.main
      className="menu-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="menu-hero">
        <div className="menu-hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=600&fit=crop" 
            alt="Menu background"
          />
          <div className="menu-hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="menu-hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="page-subtitle">Откройте вкус</span>
            <h1>Наше Меню</h1>
            <p>Изысканные блюда восточной кухни, приготовленные с любовью и заботой</p>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="menu-section" ref={menuRef}>
        <div className="container">
          {/* Category Filter */}
          <motion.div
            className="menu-categories"
            initial={{ opacity: 0, y: 30 }}
            animate={menuInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </motion.div>

          {/* Menu Grid */}
          <motion.div 
            className="menu-items-grid"
            layout
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="menu-item-card"
                initial={{ opacity: 0, y: 50 }}
                animate={menuInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                layout
                whileHover={{ y: -10 }}
              >
                <div className="menu-item-image">
                  <img src={item.image} alt={item.name} />
                  <div className="menu-item-tags">
                    {item.tags.map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="menu-item-content">
                  <div className="menu-item-header">
                    <h3>{item.name}</h3>
                    <span className="menu-item-price">{item.price} сум</span>
                  </div>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Note Section */}
      <section className="menu-note">
        <div className="container">
          <motion.div
            className="note-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="note-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 8V12M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <p>
              Все наши блюда готовятся из свежих продуктов. Возможны изменения в меню в зависимости от сезона.
              При наличии аллергий, пожалуйста, сообщите официанту.
            </p>
          </motion.div>
        </div>
      </section>
    </motion.main>
  )
}

export default Menu
