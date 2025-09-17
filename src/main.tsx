import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import {router} from './App'
import { UserProvider } from './contexts/user'
import { Toaster } from "react-hot-toast"; 

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UserProvider>
      <Toaster
        position="top-right"
        reverseOrder={false}
      />
      <RouterProvider router={router}/>
    </UserProvider>
  </StrictMode>,
)
