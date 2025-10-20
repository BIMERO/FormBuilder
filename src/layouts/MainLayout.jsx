import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <main className="flex w-full min-h-screen">
      <Sidebar />
      <div className="w-full">
        <Navbar />
        <Outlet />
      </div>
    </main>
  );
};

export default MainLayout;
