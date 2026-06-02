import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import PersonalLanding from './personal/PersonalLanding'

const params = new URLSearchParams(window.location.search)
const isPersonal = params.get('personal') === '1'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isPersonal ? <PersonalLanding /> : <App />}
  </React.StrictMode>,
)
