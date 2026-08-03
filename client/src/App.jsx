import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import ProtectedRoute from "./components/admin/ProtectedRoute";
import BackToTop from "./components/common/BackToTop";

import Categories from "./pages/Categories/Categories";
import Search from "./pages/Search/Search";
import Login from "./pages/Admin/Login";

import States from "./pages/States/States";

import StateDetails from "./pages/StateDetails/StateDetails";

import CityDetails from "./pages/CityDetails/CityDetails";

import PlaceDetails from "./pages/PlaceDetails/PlaceDetails";

import Dashboard from "./pages/Admin/Dashboard";

import Destinations from "./pages/Admin/Destinations";

import AddDestination from "./pages/Admin/AddDestination";
import EditDestination from "./pages/Admin/EditDestination";

import Home from "./pages/Home/Home";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/search" element={<Search />} />

          <Route path="/states" element={<States />} />
          <Route path="/states/:slug" element={<StateDetails />} />
          <Route path="/cities/:slug" element={<CityDetails />} />
          <Route path="/places/:slug" element={<PlaceDetails />} />

          {/* Admin Login */}
          <Route path="/admin" element={<Login />} />

          {/* Protected Admin Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/destinations" element={<Destinations />} />
            <Route
              path="/admin/add-destination"
              element={<AddDestination />}
            />
            <Route
              path="/admin/edit-destination/:slug"
              element={<EditDestination />}
            />
          </Route>
        </Routes>

        <Footer />
        <BackToTop />
      </div>
    </BrowserRouter>
  );
}

export default App;