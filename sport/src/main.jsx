import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Page1 from './Page1/Page1.jsx'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import ReactDOM from "react-dom";
import Footer from "./Footer/Footer.jsx";
import Page2 from "./Page2/Page2.jsx";
import Header from "./Header/Header.jsx";
import Page3 from "./Page3/Page3.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
          <Header/>
          <main style={{ marginTop: '-9vw' }}>
              <Routes>
                  <Route path="/Page1" index element = {<Page1/>}/>
                  <Route path="/Page2" element = {<Page2/>}/>
                  <Route path="/Page3" element = {<Page3/>}/>
              </Routes>
          </main>

          <Footer/>
      </BrowserRouter>
  </StrictMode>
)
