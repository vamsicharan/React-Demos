import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Greeting from "./components/greeting"


function App(){
  return( <Greeting/>)
}

export default App



// let Person = {
//   name: "Harish",
//   Role: "Software devoloper"
// }

// const { name, Role } = Person

// let fruits = [
//   { id: 1, name: "Mango", weight: "200kg", price: 200 },
//   { id: 2, name: "Apple", weight: "200kg", price: 200 }
// ]


// function Profile() {
//   return (
//     <>
//      <Listitem/>
//     </>
//   )
// }

// export default Profile


// function Listitem() {
//   return(
//   <>
//     {fruits.map((element) => {
//       <div key={element.id}>
//         <li>{element.name}</li>
//         <li>{element.weight}</li>
//         <li>{element.price}</li>
//       </div>
//     })}
//   </>
//   )

// }

// export function Unorderedlist() {
//   return (
//     <div>
//       <ul>
//         <Listitem />
//       </ul>
//     </div>
//   )
// }


// export function Header() {
//   return (
//     <div>
//       <p style={{ color: "Red", fontSize: "100px" }}>Logo</p>
//       <ol>
//         <Listitem />
//       </ol>
//     </div>
//   )
// }

// Header()

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
