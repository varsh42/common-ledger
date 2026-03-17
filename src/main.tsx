import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HomePage from './Home'
import ExpensesPage from './pages/ExpensesPage.tsx'
import ExpensePage from './pages/ExpensePage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import Layout from './Layout.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const router =
    createBrowserRouter([
        {
            path: '/',
            element: <Layout />,
            errorElement: <NotFoundPage />,
            children: [
                {
                    index: true,
                    element: <HomePage />
                },
                {
                    path: 'expenses',
                    element: <ExpensesPage />,
                    children: [
                        {
                            path: ':expenseId',
                            element: <ExpensePage />
                        }
                    ]
                }
            ]
        }
    ]);

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
      </QueryClientProvider>
  </StrictMode>,
)
