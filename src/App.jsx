import './App.css'
import Header from './components/Header.jsx'
import MainSection from './components/MainSection.jsx'
import Footer from './components/Footer.jsx'

const components = [Header, MainSection, Footer]
const randomOrder = components.sort(() => Math.random() - 0.5)

function App() {
  return (
    <div className="app-container">
      <h1>React Starter Project</h1>
      <div className="page-layout">
        {randomOrder.map((Component, index) => (
          <Component key={index} />
        ))}
      </div>
    </div>
  )
}

export default App
