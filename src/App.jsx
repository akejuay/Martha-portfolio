import Home from './assets/Pages/Home'
import {  Route, Routes, Link } from 'react-router-dom'
import CardOverview from './assets/Pages/CardOverview'
import Martha from './IndividualFile/Martha'
import Paul from './IndividualFile/Paul'
import Abiodun from './IndividualFile/Abiodun'
import Faith from './IndividualFile/Faith'

function App() {
  return (
    <>
      <div>
        <Routes>
          <Route path='/' element={<CardOverview/>} />
          <Route path='/home' element={<Home/>} />
          <Route path='/martha' element={<Martha/>} />
          <Route path='/paul' element={<Paul/>} />
          <Route path='/abiodun' element={<Abiodun/>} />
          <Route path='/faith' element={<Faith/>} />
        </Routes>
      </div>
    </>
  )
}

export default App