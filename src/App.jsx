import "./App.css";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Builder from "./pages/Builder";
import Preview from "./pages/Preview";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Builder />} />
        <Route path="/preview" element={<Preview />} />
      </Route>
    </Routes>
  );
}

export default App;
