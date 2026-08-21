import { Navigate, Route, Routes } from "react-router-dom"
import SignIn from './pages/SignIn'
import SignUp from "./pages/Signup"
import Customize from "./pages/Customize"
import { useContext } from "react"
import { userDataContext } from "./contextApi/UserContext.jsx"
import Home from "./pages/Home"
import CustomizePage2 from "./pages/CustomizePage2.jsx"


// App.jsx
function App() {
  const { userData, loading } = useContext(userDataContext)

  if (loading) return <div>Loading...</div> 

  return (
    <Routes>
      <Route
        path='/'
        element={
          (userData?.assistantImage && userData?.assistantName)
            ? <Home />
            : <Navigate to={"/"} />
        }
      />
      <Route path='/signup' element={!userData ? <SignUp /> : <Navigate to={"/"} />} />
      <Route path="/signin" element={!userData ? <SignIn /> : <Navigate to={"/"} />} />
      <Route path="/customize" element={userData ? <Customize /> : <Navigate to={"/signin"} />} />
        <Route path="/customize2" element={userData ? <CustomizePage2 /> : <Navigate to={"/signin"} />} />
    </Routes>
  )
}


export default App
