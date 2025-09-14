

import React from "react";
import Home from "./pages/Home.jsx";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AllBooks from "./pages/AllBooks.jsx";
import LogIn from "./pages/LogIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import Cart from "./pages/Cart.jsx";
import Profile from "./pages/Profile.jsx";
import ViewBookDetails from "./components/ViewBookDetails/ViewBookDetails.jsx";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/all-books" element={<AllBooks />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/Profile" element={<Profile />} />
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/logIn" element={<LogIn />} />
          <Route path="view-book-details/:id" element={<ViewBookDetails/>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;

