import styles from './Hero.module.css'
import { useReveal } from '../hooks/useReveal'
import { useState } from 'react'

export default function RestaurantHero() {
  useReveal()

  const [pos, setPos] = useState({ x: 50, y: 50 })

  const handleMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 100
    const y = (e.clientY / window.innerHeight) * 100
    setPos({ x, y })
  }

  return (
    <section
      className={`${styles.hero} reveal`}
      onMouseMove={handleMove}
      style={{
        background: `
          radial-gradient(circle at ${pos.x}% ${pos.y}%,
          rgba(255,122,24,0.18),
          transparent 40%),
          linear-gradient(rgba(5,5,8,0.75), rgba(5,5,8,0.9)),
          url('/hero-food.jpg') center/cover no-repeat
        `
      }}
    >
      
      <div
        className={styles.content}
        style={{
          transform: `translateY(${pos.y * 0.05}px)`
        }}
      >
        
        <h1 className={styles.heading}>
          Velora <span>Dining</span><br />
          Experience flavors that tell a story
        </h1>

        <p className={styles.sub}>
          Premium dining crafted with passion. Reserve your table or order instantly.
        </p>

        <div className={styles.actions}>
          <a href="#menu" className={styles.btnPrimary}>
            View Menu
          </a>

          <a
            href="https://wa.me/918111831107"
            className={styles.btnGhost}
          >
            Book on WhatsApp
          </a>
        </div>

      </div>

    </section>
  )
}