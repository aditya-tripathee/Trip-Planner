import type { RootState } from "@/redux/store"
import { useSelector } from "react-redux"

const Home = () => {
  const {user, isAuthenticated} = useSelector((state?:RootState)=> state.auth)
  return (
    <div>
       <p>User: {user?.name}</p>
       <p>User authentication status: {isAuthenticated ? 'Authenticated' : 'Not Authenticated'}</p>
    </div>
  )
}

export default Home