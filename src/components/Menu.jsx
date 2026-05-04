import styles from './Menu.module.css'
import { useReveal } from '../hooks/UseReveal'

const ITEMS = [
  {
    title: 'Grilled Chicken',
    price: '₹350',
    img: '/grilled.jpg',
  },
  {
    title: 'Paneer Tikka',
    price: '₹280',
    img: '/paneer.jpg',
  },
  {
    title: 'Butter Naan',
    price: '₹60',
    img: '/butternaan.jpg',
  },
  {
    title: 'Mocktail Special',
    price: '₹180',
    img: '/mock.jpg',
  },
]

export default function Menu() {
  useReveal()

  return (
    <section className={`${styles.menu} reveal`}>
      
      {/* Heading */}
      <h2 className={styles.heading}>Our Menu</h2>
      <p className={styles.sub}>
        Crafted with passion & premium ingredients
      </p>

      {/* Categories */}
      <div className={styles.categories}>
        <button className={styles.active}>All</button>
        <button>Starters</button>
        <button>Main Course</button>
        <button>Drinks</button>
      </div>

      {/* Grid */}
      <div className={styles.grid}>
        {ITEMS.map((item, i) => (
          <div key={i} className={styles.card}>
            
            <div className={styles.image}>
              <img src={item.img} alt={item.title} />
            </div>

            <div className={styles.cardContent}>
              <h3>{item.title}</h3>
              <span className={styles.price}>{item.price}</span>
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}