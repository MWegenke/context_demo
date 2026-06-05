import { useState } from "react"

import {MessageContext} from "./MessageContext"

import Layout from "./Layout"

function App() {

  const [message, setMessage] = useState("RUSS has a  MESSAGE")
  let russTalksAlot = true

  return (
    <>
      <MessageContext.Provider value={{message, setMessage, russTalksAlot}}>
        <div id="context-demo" style={{ border: "5px solid orange", padding: "10px" }}>
          <h1>CONTEXT DEMO</h1>
          <Layout />
        </div>
      </MessageContext.Provider>
    </>
  )
}

export default App
