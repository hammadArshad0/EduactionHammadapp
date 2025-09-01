import React from 'react';
import Navbar from './components/navbar/Navbar';
import Hero from './components/navbar/Hero/Hero';
import Program from './components/program/Program';
import Title from './components/title/Title';
import About from './components/about/About';
import Campus from './components/campus/Campus';
import Testimonal from './components/testimonal/Testimonal';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import Videoplay from './components/video/Videoplay';

const App = () => {
  const [isVideoVisible, setVideoVisible] = React.useState(false);

  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container">
        {/* props  used */}
        <Title subTitle="Our Programs" title="What We Offer" />
        <Program />
        <About  setVideoVisible={setVideoVisible} />
        <Title subTitle="Gallery" title="Campus Photo" />
        <Campus />
        <Title subTitle="TESTMONIALS" title="What Student Says" />
        <Testimonal />
        <Title subTitle="Contact us" title="Get in Touch" />
        <Contact />
        <Footer/>
      </div>
   <Videoplay isVideoVisible={isVideoVisible} setVideoVisible={setVideoVisible} />
    </div>
 
  );
}

export default App;
