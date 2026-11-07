import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/site.css'
import './styles/editorial.css'

document.documentElement.dataset.experiment = 'editorial'
if (import.meta.env.MODE === 'motion-lab') {
  // O gate de build elimina controles e CSS experimentais da distribuição normal; localhost não basta.
  const container = document.createElement('div')
  container.id = 'motion-lab-root'
  container.className = 'motion-lab-slot'
  document.body.prepend(container)
  void import('./experiments/motion-lab/MotionLab').then(({ MotionLab }) => {
    createRoot(container).render(<MotionLab />)
  })
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
