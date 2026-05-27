import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ContentHubPage from "./pages/ContentHubPage";
import HomePage from "./pages/HomePage";
import QuotePage from "./pages/QuotePage";
import TransformationsPage from "./pages/TransformationsPage";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/transformations" element={<TransformationsPage />} />
        <Route path="/content-hub" element={<ContentHubPage />} />
        <Route path="/quote" element={<QuotePage />} />
      </Routes>
      <Footer />
    </div>
  );
}
