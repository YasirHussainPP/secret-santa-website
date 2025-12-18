import React, { useState } from 'react'; // Import useState
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; 

import Header from './components/Header/Header';
import AuthModal from './components/AuthModal/AuthModal'; // Import the Modal

import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import Footer from './components/Footer/Footer';

function App() {
  // State to control modal visibility
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Functions to open/close
  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  return (
    <Router>
      <div className="App">
        {/* Pass the open function to Header */}
        <Header onOpenAuth={openAuthModal} />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gifting" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        {/* Render the Modal conditionally, outside the Routes */}
        <AuthModal isOpen={isAuthModalOpen} onClose={closeAuthModal} />
      </div>
    </Router>
  );
}

export default App;