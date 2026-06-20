import React, {useContext} from 'react'
import { AppContext } from '../../App'
import Context2 from "./Context2"

export default function Context1() {
    const {theme} = useContext(AppContext);
  return (
    <div className="card">
      <h2>Context 1</h2>
      
       <Context2/>
    </div>
  )
}
