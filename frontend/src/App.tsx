import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import { useEffect } from 'react'
import api from './lib/axios'

const App = () => {
  useEffect(()=>{
      const checkAuth = async() =>{
        try {
          const { data } = await api.get("/api/v1/auth/me");
          console.log(data);
        } catch (error) {
          console.log(error);
        }
      }
      checkAuth();
      
  },[]);
  return (
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/login' element={<Login/>}/>
    </Routes>
  )
}

export default App;

