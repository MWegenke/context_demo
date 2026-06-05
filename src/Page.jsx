import DeepChild from "./DeepChild"

import { useContext } from "react"
import {MessageContext} from "./MessageContext"

export default function Page() {

  const {setMessage} = useContext(MessageContext)

  function handleClick(){
    setMessage(Math.floor(Math.random() * 1000))
  }

  return (
    <div style={{ border: "5px solid green", padding: "10px" }}>
      <h3>Page</h3>
      <button onClick={handleClick}>BUTTON</button>
      <DeepChild />
    </div>
  )
}