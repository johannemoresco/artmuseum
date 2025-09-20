// import necessary files
import { Route, Routes } from "react-router-dom";
import './App.css';
import Artworks from './Artwork';
import Home from './Home';
import Chat from './Chat';

function App() {
  return (
   <Routes>
    
    <Route path="/" element={<Home/>}></Route>
    <Route path="/artworks" element={<Artworks/>}/>
    <Route path="/chat" element={<Chat />} />
   </Routes>
  );
}
export default App;
