import { useContext } from "react"
import {MessageContext} from "./MessageContext"

export default function DeepChild() {
  const {message} = useContext(MessageContext)

  return (
    <div style={{ border: "5px solid red", padding: "10px" }}>
      <h4>Deep Child</h4>
      <p>{message}</p>
    </div>
  )
}