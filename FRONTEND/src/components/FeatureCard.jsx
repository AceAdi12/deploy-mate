function FeatureCard({ title, description, index }) {
  return (
    <article className="feature-card">
      <span aria-hidden="true" className="feature-number">0{index}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default FeatureCard
