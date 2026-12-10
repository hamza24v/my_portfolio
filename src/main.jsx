import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/inter'
import './index.css'

// The build prerenders the page into #root; hydrate it rather than redraw it.
ReactDOM.hydrateRoot(
  document.getElementById('root'),
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
