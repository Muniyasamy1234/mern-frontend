import './App.css';
import Header from './Components/Header';
import Hero from './Components/Hero';
import About from './Components/About';
import Contact from './Components/Contact/Contact';


function App() {

  return (
    <>
      <Header />
      <section id="home"><Hero /></section>
      <section id="about"><About /></section>
      <section id="contact"><Contact /></section>
    </>
  );
}

export default App;
