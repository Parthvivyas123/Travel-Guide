// src/App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home.jsx";
import MyTrips from "./pages/MyTrips";
import Contact from "./pages/Contact";
import PlaceDetails from "./pages/PlaceDetails";
import AdviceDetail from "./pages/AdviceDetail";  // ✅ You forgot this import earlier
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { AuthProvider, useAuth } from "./context/AuthContext";

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <MainLayout>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Home />} />

            {/* City Page */}
            <Route path="/place/:slug" element={<PlaceDetails />} />

            {/* Advice Page */}
            <Route path="/advice/:slug" element={<AdviceDetail />} />  {/* ✅ Correct */}

            {/* Contact + Auth */}
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected route */}
            <Route
              path="/my-trips"
              element={
                <RequireAuth>
                  <MyTrips />
                </RequireAuth>
              }
            />

            {/* Catch-all (optional) */}
            {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
          </Routes>
        </MainLayout>
      </Router>
    </AuthProvider>
  );
}

export default App;
