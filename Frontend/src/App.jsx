import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Update from "./pages/Update.jsx";
import UserDetails from "./pages/UserDetails.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Header />
        <main className="container mx-auto py-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/update/:id" element={<Update/>} />
            <Route path="/user-Details" element={<UserDetails />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
