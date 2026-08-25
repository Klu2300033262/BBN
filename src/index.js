import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import ReactDOM from "react-dom/client";

import Navbar from "./navbar";
import Footer from "./footer";

import Home from "./home";
import About from "./about";
import Activities from "./activities";
import Team from "./team";
import Projects from "./projects";
import Login from "./login";

import AdminSidebar from "./AdminSidebar";
import AdminHome from "./AdminHome";
import AdminProjects from "./adminprojects";
import AdminTeam from "./adminteam";
import AdminActivities from "./adminactivities";
import AddEvent from "./addevent";
import AddTeam from "./addteam";
import AddProjects from "./addprojects";
import EmailSender from "./EmailSender";

import ProtectedRoute from "./ProtectedRoute";
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};


function Website() {
  return (
    <BrowserRouter>
     <ScrollToTop />
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/activities" element={<Layout><Activities /></Layout>} />
        <Route path="/projects" element={<Layout><Projects /></Layout>} />
        <Route path="/team" element={<Layout><Team /></Layout>} />
        <Route path="/login" element={<Layout><Login /></Layout>} />

        {/* ================= ADMIN ROUTES (JWT PROTECTED) ================= */}
        <Route
          path="/adminhome"
          element={
            <ProtectedRoute>
              <AdminLayout><AdminHome /></AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/adminteam"
          element={
            <ProtectedRoute>
              <AdminLayout><AdminTeam /></AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/adminprojects"
          element={
            <ProtectedRoute>
              <AdminLayout><AdminProjects /></AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/adminactivities"
          element={
            <ProtectedRoute>
              <AdminLayout><AdminActivities /></AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/addteam"
          element={
            <ProtectedRoute>
              <AdminLayout><AddTeam /></AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/addprojects"
          element={
            <ProtectedRoute>
              <AdminLayout><AddProjects /></AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/addevent"
          element={
            <ProtectedRoute>
              <AdminLayout><AddEvent /></AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/subscribers"
          element={
            <ProtectedRoute>
              <AdminLayout><EmailSender /></AdminLayout>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

/* ================= LAYOUTS ================= */

const Layout = ({ children }) => (
  <>
    <Navbar />
    {children}
    <Footer />
  </>
);

const AdminLayout = ({ children }) => (
  <div className="admin-container">
    <AdminSidebar />
    <div className="admin-content">{children}</div>
  </div>
);

/* ================= RENDER ================= */

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Website />
  </React.StrictMode>
);
