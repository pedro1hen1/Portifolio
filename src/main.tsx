import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import './components/experiment.css'

document.documentElement.dataset.experiment = 'editorial'
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
