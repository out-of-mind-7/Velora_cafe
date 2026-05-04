export default function FloatingCTA() {
  return (
    <a
      href="https://wa.me/918111831107?text=Hi%20I%20want%20to%20order"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        background: "#25D366",
        padding: "14px 20px",
        borderRadius: "50px",
        color: "#000",
        fontWeight: "600",
        zIndex: 999
      }}
    >
      WhatsApp
    </a>
  )
}