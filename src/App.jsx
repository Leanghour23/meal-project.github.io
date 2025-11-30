import React from 'react';
import BottomBar from './UI/navigations/BottomBar';
import Navbar from './UI/navigations/Navbar';
import MainPage from './UI/page/MainPage';
import Hero from './UI/components/Hero';

function App() {
  return (
    <div className='font-custom'>
      {/* header website */}
      <Navbar />
      <MainPage />
      <main />

      {/* bottom bar for open on mobile app */}
      <BottomBar />
    </div>
  );
}

export default App;
