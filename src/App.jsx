import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import RestauranteAurum from './pages/prototypes/RestauranteAurum'
import Charo from './pages/prototypes/Charo'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {<Route path="/restaurante-aurum" element={<RestauranteAurum />} />}
        <Route path="/charo" element={<Charo />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App