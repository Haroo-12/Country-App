
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import NavContext from './Context/NavContext.jsx'

createRoot(document.getElementById('root')).render(
    <NavContext>
<BrowserRouter>
    <App />
</BrowserRouter>
    </NavContext>


)
