import { useState } from "react";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";

export default function App() {
  const [page, setPage] = useState("home");
  return (
    <>
      <Navbar />
      {page === "home" ? <Home setPage={setPage}/> : <Dashboard />}
    </>
  );
}
