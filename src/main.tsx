import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {BrowserRouter} from "react-router";
import {MotionConfig} from "motion/react";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      {/* Respektiert die Systemeinstellung "Bewegung reduzieren" */}
      <MotionConfig reducedMotion="user">
          <BrowserRouter>
              <App />
          </BrowserRouter>
      </MotionConfig>
  </StrictMode>,
)
