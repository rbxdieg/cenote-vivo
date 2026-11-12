import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Site from './Site.jsx'
import Deck from './Deck.jsx'
const isDeck = location.pathname.startsWith('/presentacion')
createRoot(document.getElementById('root')).render(isDeck ? <Deck/> : <Site/>)
