import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Bar } from './Bar';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <section style={{ display: "block", margin: "0 auto", maxWidth: 650, paddingTop: 20}}>
      <div style={{ width: 610, height: 1, backgroundColor: "#e5011c", marginTop: 14 }}></div>
      <div style={{ width: 36, height: 9, backgroundColor: '#e5011c' }}></div>
      <h2 style={{ margin: " 5px 0px 5px 0px "}}>Escape artists</h2>
      <p style={{ fontSize: "16px", color: "#0f172a", fontWeight: "400" }}>Number of laboratory-acquired infections, 1970-2021</p>
      <Bar />
      <p style={{ fontSize: "12px", color: "#808080", marginBottom: -10, marginTop: -30 }}>Sources: Laboratory-Acquired Infection Database; American Biological Safety Association</p>
      <p style={{ fontSize: "12px", color: "#808080" }}>The Economist</p>
    </section>
    </>
  )
}

export default App
