import { Toaster } from "react-hot-toast"
import { Navigate, Route, Routes } from "react-router-dom"
import Login from "./pages/auth/Login"
import ProtectedRoutes from "./components/ProtectedRoutes"
import ProtectedLayout from "./components/ProtectedLayout"
import Dashboard from "./pages/Dashboard"
import Sessions from "./pages/Sessions"
import Pricing from "./pages/Pricing"
import MeetingRoom from "./pages/MeetingRoom"


function App() {


  return (
  <>
  <Toaster/>
  <Routes>

    {/* Public Routes: Everybody can access */}
      <Route path="/login" element ={<Login mode = "login"/>}/>
      <Route path="/register" element ={<Login mode = "register"/>}/>

    {/* Private Routes: Only logged in user can access */}
    <Route element = {<ProtectedRoutes/>}>
       <Route element={<ProtectedLayout/>}>
          <Route path = '/dashboard' element={<Dashboard/>}/>
          <Route path = '/sessions' element={<Sessions/>}/>
          <Route path = '/pricing' element={<Pricing/>}/>
       </Route>
          <Route path = '/meeting/:meetingId' element={<MeetingRoom/>}/>
    </Route>


    {/* Others Routes: unregistered routes */}
     <Route path = '*' element={<Navigate to= '/dashboard' replace/>}/>
  </Routes>
  </>
  )
}

export default App
