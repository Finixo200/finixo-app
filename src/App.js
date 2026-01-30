import { BrowserRouter, Routes, Route } from "react-router-dom";

import PrivateRoute from "./components/PrivateRoutes";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import Home from "./pages/Home";
import Withdraw from "./pages/Withdraw";
import History from "./pages/History";
import Vip from "./pages/Vip";
import Recharge from "./pages/Recharge";
import Profile from "./pages/Profile";
import Wallet from "./pages/Wallet";
import Tasks from "./pages/Tasks";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/home" element={<Home/>}/>
        <Route path="/withdraw" element={<Withdraw/>}/>
        <Route path="/history" element={<History/>}/>
        <Route path="/vip" element={<Vip/>}/>
        <Route path="/recharge" element={<Recharge/>}/>
        <Route path="/profile" element={<Profile />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
