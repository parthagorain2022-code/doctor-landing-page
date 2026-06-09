import Header from "../components/Header";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import About from "../components/About";
import Departments from "../components/Departments";
import Footer from "../components/Footer";

import "../styles/Global.css";

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Stats />
      <About />
      <Departments />
      <Footer />
    </>
  );
}

export default Home;