import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Products'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/products" element={<Product />} />

      <Route path="*" element={<NotFound />} />

    </Routes>
  )
}

export default App