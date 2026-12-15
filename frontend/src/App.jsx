import TextAnalysis from "./pages/TextAnalysis";
import VideoAnalysis from "./pages/VideoAnalysis";

import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import Dashboard from "./pages/Dashboard";

function Layout() {
  return (
    <div className="flex min-h-screen bg-[#F8F5F2]">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <Navbar />

        <main className="p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function ComingSoon({ title }) {
  return (
    <div className="rounded-2xl border border-[#EAE2DC] bg-white p-8">
      <h1 className="text-2xl font-bold text-[#4B0715]">{title}</h1>
      <p className="mt-2 text-sm text-gray-500">
        This page will be developed in the next step.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/text-analysis" element={<TextAnalysis />} />
          <Route path="/video-analysis" element={<VideoAnalysis />} />
          <Route
            path="/analytics"
            element={<ComingSoon title="Analytics" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
