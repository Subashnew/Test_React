import { useState } from "react";
import "./App.css";
import "./index.css";
import { Link, Route, Routes } from "react-router";

import Layout from "./Component/Layout/Layout";
import Content from "./Pages/Content";

function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/content" element={<Content />} />
        </Routes>
      </Layout>
    </>
  );
}

export default App;
