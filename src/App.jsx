import {
  Routes,
  Route,
  useLocation,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductListing from "./pages/ProductListing";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import RecipeListing from "./pages/RecipeListing";
import Contact from "./pages/Contact";
import RecipeDetails from "./pages/RecipeDetails";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminForgotPassword from "./pages/admin/AdminForgotPassword";
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";

function Placeholder({ title }) {
  return (
    <main className="page-content">
      <h1>{title}</h1>
      <p>This page will be implemented later.</p>
    </main>
  );
}

function App() {
  const location = useLocation();

  const isAdminPage =
    location.pathname === "/admin" ||
    location.pathname.startsWith("/admin/");

  return (
    <>
      {!isAdminPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductListing />} />
        <Route path="/product/:slug" element={<ProductDetails />} />
        <Route path="/recipes" element={<RecipeListing />} />
        <Route path="/recipe/:slug" element={<RecipeDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Placeholder title="FAQ" />} />

        <Route
          path="/admin"
          element={<Navigate to="/admin/login" replace />}
        />

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin/forgot-password"
          element={<AdminForgotPassword />}
        />

        <Route path="/admin" element={<AdminLayout />}>

          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="products"
            element={<Placeholder title="Product Management" />}
          />

          <Route
            path="products/new"
            element={<Placeholder title="Add Product" />}
          />

          <Route
            path="categories"
            element={<Placeholder title="Category Management" />}
          />

          <Route
            path="media"
            element={<Placeholder title="Media Library" />}
          />

          <Route
            path="staff"
            element={<Placeholder title="Staff Accounts" />}
          />

          <Route
            path="activity"
            element={<Placeholder title="Activity History" />}
          />

          <Route
            path="help"
            element={<Placeholder title="Help" />}
          />

          <Route
            path="account"
            element={<Placeholder title="Staff Account" />}
          />

        </Route>
      </Routes>

      {!isAdminPage && <Footer />}
    </>
  );
}

export default App;