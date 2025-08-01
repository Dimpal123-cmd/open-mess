// App.js
import 'bootstrap/dist/css/bootstrap.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import AdminHome from './components/admin/AdminHome';
import Login from './components/Login';
import ChangePass from './components/ChangePass';
import Editprof from './components/Editprof';
import AdminReg from './components/admin/AdminReg';
import ShowAdmins from './components/admin/ShowAdmins';
import Search from './components/Search';
import Signup from './components/Signup';
import VendorReg from './components/vendor/VendorReg';
import ShowVendors from './components/vendor/ShowVendors';
import EditVendor from './components/vendor/EditVendor';
import DeleteVendors from './components/vendor/DeleteVendors';
import VendorHome from './components/vendor/VendorHome';
import FoodReg from './components/vendor/FoodReg';
import Editprofvendor from './components/vendor/Editprofvendor';

import ClientHome from './components/client/ClientHome';
import EditProfile from './components/client/EditProfile';
import Cart from './components/client/Cart';
import Wallet from './components/client/Wallet';
import ShowClients from './components/client/ShowClients';
import RechargeClient from './components/client/RechargeClient';

import { CartProvider } from './components/client/CartContext';
import Orders from './components/client/Orders';
import ConfirmOrder from './components/vendor/ConfirmOrder';

function App() {
  return (
    <Router>
      <Routes>
        {/* 🌐 Public Routes */}
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/change_pass" element={<ChangePass />} />
        <Route path="/get_admin" element={<Editprof />} />
        <Route path="/search" element={<Search />} />

        {/* 👨‍💼 Admin Routes */}
        <Route path="/admin/*" element={<AdminHome />} />
        <Route path="/admin/register_admin" element={<AdminReg />} />
        <Route path="/admin/show_admins" element={<ShowAdmins />} />
        <Route path="/admin/register_vendors" element={<VendorReg />} />
        <Route path="/edit_vendors/:id" element={<EditVendor />} />
        <Route path="/delete_vendors/:id" element={<DeleteVendors />} />
        <Route path="/admin/show_vendors" element={<ShowVendors />} />
        <Route path="/admin/edit_admin" element={<Editprof />} />

        {/* 🏪 Vendor Routes */}
        <Route path="/vendor/*" element={<VendorHome />} />
        <Route path="/vendor/order_food" element={<FoodReg />} />
        <Route path="/vendor/orders" element={<ConfirmOrder />} />
        <Route path="/vendor/edit_vendor" element={<Editprofvendor />} />
        <Route path="/vendor/show_clients" element={<ShowClients />} />
        <Route path="/vendor/recharge_client/:client_email" element={<RechargeClient />} />

        {/* 👤 Client Routes (wrapped with CartProvider) */}
        <Route
          path="/client/*"
          element={
            <CartProvider>
              <ClientHome />
            </CartProvider>
          }
        />
        <Route
          path="/client/edit_profile"
          element={
            <CartProvider>
              <EditProfile />
            </CartProvider>
          }
        />
        <Route
          path="/client/see_cart"
          element={
            <CartProvider>
              <Cart />
            </CartProvider>
          }
        />
        <Route
          path="/client/wallet"
          element={
            <CartProvider>
              <Wallet />
            </CartProvider>
          }
        />

        <Route path="/client/orders" element={<Orders />} />

      </Routes>
    </Router>
  );
}

export default App;
