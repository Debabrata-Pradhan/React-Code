import React from 'react'
import Footer from './components/Footer'
import { ShoppingBag } from 'lucide-react';
import Header from './components/Header.jsx'
import MainBody from './components/MainBody';
import Button from './components/Button.jsx';
const App = () => {
  return (
    <div>
      <Header />
      <MainBody/>
      <Footer/>
    </div>
  );
};

export default App;

