import { BrowserRouter, Routes,Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import Snacks from "./Snacks";
import MyCart from "./pages/MyCart";
import Login from "./pages/Login"
import Register from "./pages/Register";

const App=()=>{
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>} >
      <Route index element={<Home/>} />
      <Route path="home" element={<Home/>} />
      <Route path="snacks" element={<Snacks/>}/>
      <Route path="mycart" element={<MyCart/>}/>
      <Route path="Login/" element={<Login/>}/>
      <Route path="Register/" element={<Register/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}
export default App;