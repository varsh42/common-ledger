import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HomePage from './Home'
import ExpensesPage from './pages/ExpensesPage.tsx'
import ExpensePage from './pages/ExpensePage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router =
    createBrowserRouter([
        {
            path: '/',
            element: <HomePage/>,
            errorElement: <NotFoundPage/>
        },
        {
            path: '/expenses',
            element: <ExpensesPage/>,
            children: [
                {
                    path: '/expenses/:expenseId',
                    element: <ExpensePage/>
                }
            ]
        },
    ]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
