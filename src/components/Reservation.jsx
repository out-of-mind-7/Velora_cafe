import styles from './Reservation.module.css'

export default function Reservation() {
  return (
    <section className={styles.section}>
      
      <h2 className={styles.heading}>
        Reserve your table in seconds
      </h2>

      <p className={styles.sub}>
        No waiting. No calls. Book instantly via WhatsApp.
      </p>

      <a
        href="https://wa.me/918111831107?text=Hi%20I%20want%20to%20reserve%20a%20table"
        className={styles.btn}
      >
        Book on WhatsApp
      </a>

      <p className={styles.trust}>
        ⚡ Quick response • Instant confirmation
      </p>

    </section>
  )
}