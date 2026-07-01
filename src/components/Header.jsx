const greetings = ['Salom', 'Hello', 'Assalomu alaykum', 'Hi']
const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)]

export default function Header() {
  return (
    <header className="component header">
      <h2>{randomGreeting}, bu Header bo'limi</h2>
      <p>Bu yerda sayt nomi, menyu yoki menyu tugmalari bo'lishi mumkin.</p>
    </header>
  )
}
