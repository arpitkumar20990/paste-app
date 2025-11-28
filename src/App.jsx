import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Home from './components/Home';
import Navbar from './components/Navbar';
import Paste from './components/Paste';
import ViewPaste from './components/ViewPaste';
import Footer from './components/Footer';


const router = createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div className='flex flex-col min-h-screen'>
        <Navbar/>
        <div className='flex-1'>
          <Home/>
        </div>
        <Footer/>
      </div>
    },

    {
      path:"/pastes",
      element:
      <div className='flex flex-col min-h-screen'>
        <Navbar/>
        <div className='flex-1'>
          <Paste/>
        </div>
        <Footer/>
      </div>
    },
    {
      path:"/pastes/:id",
      element:
      <div className='flex flex-col min-h-screen'>
        <Navbar/>
        <div className='flex-1'>
          <ViewPaste/>
        </div>
        <Footer/>
      </div>
    },
  ]
);

function App() {

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
