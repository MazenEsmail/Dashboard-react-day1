import { createRoot } from 'react-dom/client'
import './index.css'
import MainPage from './components/mainPage.jsx'
import SideBar from './components/sideBar.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <div className="sidebar">
      <SideBar />
    </div>
    <div className="mainPage">
      <MainPage />
    </div>
  </>
)

