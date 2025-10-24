import { useState } from 'react'
import './App.css'
import MyButton, { user } from './assets/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>welcome to my app</h1>
        <MyButton />
        <img className="avatar" />
        <h1>About {user.name}</h1>
        <img 
          src={user.imageUrl} 
          alt={'picture of '+ user.name}
          style={{
            width: user.imageSize,
            height: user.imageSize
          }}
         />
        <p>Hello there.<br />How do you do?</p>
      </div>
    </>
  )
}

export default App
