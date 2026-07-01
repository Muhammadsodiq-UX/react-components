const topics = ['React bilan boshlash', 'Componentlar', 'State va Props', 'JSX']
const randomTopic = topics[Math.floor(Math.random() * topics.length)]

export default function MainSection() {
  return (
    <main className="component main-section">
      <h2>Asosiy bo'lim</h2>
      <p>Bu yerda asosiy kontent: <strong>{randomTopic}</strong>.</p>
      <p>React loyihasini o‘rganishda bu bo‘limni o‘zgartirish va kengaytirish mumkin.</p>
    </main>
  )
}
