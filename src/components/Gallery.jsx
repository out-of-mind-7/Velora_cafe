import styles from './Gallery.module.css'
import { useReveal } from '../hooks/UseReveal'

const IMAGES = [
  '/g1.jpeg',
  '/g2.jpeg',
  '/g3.jpg',
  '/g4.jpg',
  '/g5.jpeg',
  '/g6.jpeg',
]

export default function Gallery() {
  useReveal() // ✅ activate hook

  return (
    <section className={`${styles.gallery} reveal`}>
      
      <h2 className={styles.heading}>Our Space</h2>
      <p className={styles.sub}>
        A glimpse of our ambiance & signature dishes
      </p>

      <div className={styles.grid}>
        {IMAGES.map((img, i) => (
          <div key={i} className={`${styles.card} reveal`}>
            <img src={img} alt="restaurant" />
          </div>
        ))}
      </div>

    </section>
  )
}