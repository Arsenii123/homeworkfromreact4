import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Name from './components/name.jsx'
import Participants from "./components/participants.jsx";
import Album from './components/mini-albums.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App/>
        <Name/>
        <Participants/>
        <Album/>

    </StrictMode>,
)
