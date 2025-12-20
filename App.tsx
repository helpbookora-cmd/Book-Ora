import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { BookDetails } from './pages/BookDetails';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { PluginsRoot } from './components/Plugins';

// Placeholder for generic text page
const InfoPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="max-w-3xl mx-auto px-4 py-20">
    <h1 className="font-serif text-4xl font-bold mb-6 text-slate-900 dark:text-white">{title}</h1>
    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
      This is a placeholder for the {title} page. In a full implementation, this would contain company history, contact forms with validation, or policy details. The robust architecture allows for easy expansion of these static content areas.
    </p>
  </div>
);

function App() {
  return (
    <StoreProvider>
      <Router>
        <Layout>
          {/* Plugin System Injection */}
          <PluginsRoot />
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/book/:id" element={<BookDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/about" element={<InfoPage title="About Us" />} />
            <Route path="/contact" element={<InfoPage title="Contact Us" />} />
          </Routes>
        </Layout>
      </Router>
    </StoreProvider>
  );
}

export default App;