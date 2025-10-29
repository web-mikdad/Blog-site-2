import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { router } from './route/index.ts'
import { RouterProvider } from 'react-router'
import { ThemeProvider } from './components/Provider/Theme-Provider.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
     <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
       <RouterProvider router={router} />,
    </ThemeProvider>
  </StrictMode>,
)


