import React, { useState, useEffect } from 'react';
import { Sun, Moon, User, ShoppingCart, LogOut, Wallet } from 'lucide-react';
import axios from 'axios';

function ClientMenu() {
  const [isDark, setIsDark] = useState(true);
  const [balance, setBalance] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  useEffect(() => {
    displayBalance();
    displayCartCount();
  }, []);

  const displayBalance = async () => {
    try {
      const res = await axios.get("http://localhost:5000/client_balance");
      console.log(res)
      if (res.data.data !== "Failed") {
        setBalance(res.data.balance);
        console.log(balance);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const displayCartCount = async () => {
    try {
      const res = await axios.get("http://localhost:5000/cart_count");

      if (res.data.data !== "Failed") {
        setCartCount(res.data.total);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className={`navbar-container ${isDark ? 'dark' : 'light'}`}>
        {/* Background Elements */}
        <div className="background-element-1"></div>
        <div className="background-element-2"></div>
        <div className="background-element-3"></div>

        <nav className="navbar navbar-expand-md bg-transparent">
          <div className="container">
            <a href="/client/*" className={`navbar-brand ${isDark ? 'text-white' : 'text-dark'}`}>
              Client Dashboard
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <div className="navbar-nav ms-auto">
                <a
                  href="/client/*"
                  className={`nav-link px-3 d-flex align-items-center gap-2 ${isDark ? 'text-white' : 'text-dark'}`}
                >
                  Home
                </a>

                <a
                  href="/client/see_cart"
                  className={`nav-link px-3 d-flex align-items-center gap-2 ${isDark ? 'text-white' : 'text-dark'}`}
                >
                  <ShoppingCart size={16} />
                  Cart
                  <span className="badge bg-danger">{cartCount}</span>
                </a>

                <div
                  className={`nav-link px-3 d-flex align-items-center gap-2 ${isDark ? 'text-white' : 'text-dark'}`}
                >
                  <Wallet size={16} />
                  ₹{balance.toFixed(2)}
                </div>

                <a
                  href="/client/orders"
                  className={`nav-link px-3 d-flex align-items-center gap-2 ${isDark ? 'text-white' : 'text-dark'}`}
                >
                  Orders
                </a>

                <a
                  href="/client/edit_profile"
                  className={`nav-link px-3 d-flex align-items-center gap-2 ${isDark ? 'text-white' : 'text-dark'}`}
                >
                  <User size={16} />
                  Edit Profile
                </a>

                <a
                  href="/login"
                  className={`nav-link px-3 d-flex align-items-center gap-2 ${isDark ? 'text-white' : 'text-dark'}`}
                >
                  <LogOut size={16} />
                  Logout
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}

export default ClientMenu;
