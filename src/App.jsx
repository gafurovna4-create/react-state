import { useState } from 'react'
import Form from './assets/components/form'

function App() {
const [state, setState] = useState(0)
const increment = () => setState(state + 1)
const decrement = () => setState(state - 1)
  return (
    <>
    <h1>hello world</h1>
    <h2>{state}</h2>
    <button onClick={increment}>Hisobni Oshirish</button>
    <button onClick={decrement}>Hisobni Kamaytirish</button>
    <Form />
    </>
  )
}

export default App
