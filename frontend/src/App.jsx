import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Upload from "./components/Upload";
import Footer from "./components/Footer";

function App() {
  return (
    <div class="app-container">
      <Navbar />

      <main>
        <Home />
        <Upload />
      </main>

      <Footer />
    </div>
  );
}

export default App;