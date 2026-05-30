import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Input from './components/input'
import CustomCursor from './components/CustomCursor'
import Intro from './components/Intro'

function App() {
  const [navanimation, setnavanimation] = useState(false)
  // Intro plays every time the page loads
  const [introPlayed, setIntroPlayed] = useState(false)

  const handleIntroDone = () => {
    setIntroPlayed(true)
  }

  return (
    <div>
      <CustomCursor />

      {!introPlayed && (
        <Intro onComplete={handleIntroDone} />
      )}

      {/* Main content — always rendered; intro overlay covers it */}
      <Navbar setanimation={setnavanimation} introPlayed={introPlayed} />
      <Hero navanimation={navanimation} introPlayed={introPlayed} />
      <Input />
    </div>
  )
}

export default App
