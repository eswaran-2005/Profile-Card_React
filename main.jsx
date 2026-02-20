import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import UserCard1 from './UserCard1'
//import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App/> */}
    <UserCard1/>
  </StrictMode>,
)
