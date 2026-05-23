import "./css/App.css";
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import NavBar from "./components/NavBar";

const App = () => {

  return (
    <div>
    <NavBar/>
    <main className="main-content">
     <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/favorites" element={<Favorites />}></Route>
     </Routes>
    </main>
    </div>
  );
}
export default App