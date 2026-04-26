import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import RestauranteAurum from './pages/prototypes/RestauranteAurum'
import Charo from './pages/prototypes/Charo'
import LotoRojo from './pages/prototypes/LotoRojo'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {<Route path="/restaurante-aurum" element={<RestauranteAurum />} />}
        <Route path="/charo" element={<Charo />} />
        <Route path="/loto-rojo" element={<LotoRojo />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App