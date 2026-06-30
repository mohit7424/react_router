import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Layout from './layout'
import About from './components/About/about'
import Home from './components/Home/home'
import Contact from './components/Contact/contact'
import User from './components/user/user'
import Github from './components/github/github'
import './index.css'
import github , { githubLoader } from './components/github/github'
import { createRoutesFromElements, Route } from 'react-router-dom'
import { RouterProvider,createBrowserRouter } from 'react-router-dom' 
// const router = createBrowserRouter([   // This is the main router configuration for the application. It defines the routes and their corresponding components.
//   {
//     path: "/",
//     element: <Layout/>,
//     children: [{  
//       path: "/",
//       element: <Home/>
//     },
//     {
//       path: "/about",
//       element: <About/>
//     },
//     {
//       path: "/contact",
//       element: <Contact />
    
//     },
//     {
//        path: "user/:id",  // This route is dynamic and will match any URL that starts with /userid/ followed by a user ID. The user ID can be accessed in the User component using the useParams hook.
//       element: <User />
      
//     }
//       ]
//   }
// ])
const router = createBrowserRouter(
createRoutesFromElements (
<Route path='/' element={<Layout />}>
<Route path='/' element={<Home />} />
<Route path='about' element={<About />} />
<Route path='contact' element={<Contact />} />
<Route path='user/:id' element={<User />} />
<Route 
loader={githubLoader}
 path='github' 
 element={<Github 
 />} />

</Route>
)
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)

