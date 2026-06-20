import React,{useContext} from 'react'
import { AppContext } from '../../App'
import Context3 from "./Context3"

export default function Context2() {
    const{theme}=useContext(AppContext);
  return (
    <div className = "card">
      <h2>Context 2</h2>
     
      <Context3/>
    </div>
  )
}
