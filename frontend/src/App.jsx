 import { BrowserRouter,Routes,Route } from "react-router-dom"
import Login from "./pages/Login"
import MainLayout from "./layout/MainLayout"
import HrRoutes from "./routes/HrRoutes"
import RoleRedirect from "./components/RoleRedirect"


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login></Login>} />

        <Route path="/" element={<MainLayout />}>

        <Route index element={<RoleRedirect />} />

          <Route path="hr">
            {HrRoutes}
          </Route>


        
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
