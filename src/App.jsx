import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import "./scss/main.scss";
import Features from "./components/Features";
import Articles from "./components/Articles";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Features />
      <Articles />
      <Footer />
    </div>
  );
}

export default App;
