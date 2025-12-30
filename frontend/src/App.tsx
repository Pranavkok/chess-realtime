import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/landing'
import Game from './pages/game'


function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<LandingPage/>}></Route>
      <Route path='/game' element={<Game/>}></Route>
    </Routes>
    </BrowserRouter>

  )
}

export default App
