import logo from './logo.svg';
import './App.css';
import Main from './Components/Main';
import Main1 from './Components/Main1';
 import { useState } from 'react';
  import { BrowserRouter, Routes, Route } from 'react-router-dom';
  import Home from './Components/Home';

 
function App() {
     const [parti, setparti] = useState([]);

  return (
    <>
 <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
    <Route path="/main" element={<Main parti={parti} setparti={setparti} />} />
        <Route path="/main1" element={<Main1 parti={parti}/>} />
      </Routes>
    </BrowserRouter>

      
    
    
    
    
    </>
  );
}

export default App;
