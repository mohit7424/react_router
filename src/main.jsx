import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Layout from './layout'
import About from './components/About/about'
import Home from './components/Home/home'
import Contact from './components/Contact/contact'
import User from './components/user/user'
import './index.css'
import { RouterProvider,createBrowserRouter } from 'react-router-dom' 
const router = createBrowserRouter([   // This is the main router configuration for the application. It defines the routes and their corresponding components.
  {
    path: "/",
    element: <Layout/>,
    children: [{  
      path: "/",
      element: <Home/>
    },
    {
      path: "/about",
      element: <About/>
    },
    {
      path: "/contact",
      element: <Contact />
    
    },
    {
       path: "user/:id",  // This route is dynamic and will match any URL that starts with /userid/ followed by a user ID. The user ID can be accessed in the User component using the useParams hook.
      element: <User />
      
    }
      ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)

