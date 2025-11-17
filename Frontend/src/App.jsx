import { Outlet } from "react-router-dom"
// import Students from "./features/students/StudentsTable"
import Navbar from "./components/Navbar"


function App() {
 return (
      <div className="m-4">
        <div>
          <Navbar></Navbar>
          <Outlet></Outlet>
        </div>
      </div>
  )
}

export default App;