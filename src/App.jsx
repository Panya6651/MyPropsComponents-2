import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import course from "./data/courses";
import Cafe from "./components/Cafe";
import Header from "./components/Header";
import Foodter from "./Foodter";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <Router>
      <Header />
  
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                    สินค้า
                  </h2>
                  <p className="text-sm text-gray-500">
                    รวม {course.length} รายการ
                  </p>
                </div>

                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {course.map((ohm, idx) => (
                    <div key={idx} className="w-full">
                      <Cafe
                        img={ohm.image}
                        title={ohm.title}
                        op={ohm.description}
                        priceColor={ohm.priceColor}
                      />
                    </div>
                  ))}
                </div>
              </>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Foodter />
    </Router>
  );
};

export default App;
