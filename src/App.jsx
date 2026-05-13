import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ProductSearch from './components/ProductSearch'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <ProductSearch />
    </div>
  )
}

export default App
