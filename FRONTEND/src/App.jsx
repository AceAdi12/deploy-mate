import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Deployments from './pages/Deployments.jsx'
import Assistant from './pages/Assistant.jsx'
import Login from './pages/Login.jsx'

function AppLayout() {
  const { pathname } = useLocation()
  const isLogin = pathname === '/login'

  return (
    <div className={`app-shell${isLogin ? ' login-shell' : ''}`}>
      {!isLogin && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/deployments" element={<Deployments />} />
          <Route path="/ai-assistant" element={<Assistant />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isLogin && <Footer />}
    </div>
  )
}

function App() {
  return <BrowserRouter><AppLayout /></BrowserRouter>
}

export default App
