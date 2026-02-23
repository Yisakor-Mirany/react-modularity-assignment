import React from "react";

// default imports
import Header from "./components/Header";
import Footer from "./components/Footer";

// named imports
import { ContentA } from "./components/ContentA";
import { ContentB } from "./components/ContentB";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <Header />

      <main style={{ padding: "20px" }}>
        <ContentA />
        <ContentB />
      </main>

      <Footer />
    </div>
  );
}

export default App;