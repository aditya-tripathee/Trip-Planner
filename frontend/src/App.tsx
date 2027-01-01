import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import { useEffect } from 'react'
import api from './lib/axios'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './redux/store.ts'
import { setUser } from './redux/authSlice.ts'
import LoadingScreen from './components/LoadingScreen.tsx'
import ProtectedRoute from './components/ProtectedRoute.tsx'
import PageNotFound from './components/PageNotFound.tsx'

const App = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, isAuthenticated } = useSelector((state: RootState) => state.auth);
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await api.get("/api/v1/auth/me");
        dispatch(setUser(data.user));
        console.log(data);
      } catch (error) {
        console.log(error);
        dispatch(setUser(null));
      }
    }
    checkAuth();
  }, [dispatch]);
  if (loading) {
    return <LoadingScreen />
  }
  return (
    <Routes>
      <Route path='/login' element={isAuthenticated ? <Navigate to="/" /> : <Login />} />
      <Route element={<ProtectedRoute />}>
        <Route path='/' element={<Home />} />
      </Route>
      <Route path='/' element={<Navigate to={isAuthenticated ? "/" : "/login"} />} />
      <Route path='*' element={<PageNotFound/>}/>
    </Routes>
  )
}

export default App;