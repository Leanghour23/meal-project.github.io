import React from 'react'
import Hero from '../components/Hero'
import Manu from '../components/manu'
import Page1 from './Page1'
import Page2 from './Page2'
import Page3 from './Page3'
import Page4 from './Page4'
import Bookingtable from '../components/Bookingtable'
import Latestnews from '../components/Latestnews'
import Contact from '../components/Contact'
function MainPage() {
  return (
    <div>
      <section id='home'>
      <Hero/>
      </section>
      
      <Page1/>

      <section id='meun'>
      <Manu/>
      </section>
      
      <Page2/>
      <Page3/>

      <section id='team'>
      <Page4/>
      </section>
      
      <section id='book'>
      <Bookingtable/>
      </section>
      
      <Latestnews/>

      <section id='contact'>
      <Contact/>
      </section>

    </div>
  )
}

export default MainPage
