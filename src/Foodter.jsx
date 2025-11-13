import React from "react";

const Foodter = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gradient-to-r from-black to-purple-500 text-white mt-8">
      <div className="container mx-auto px-4 py-6">
        <p className="text-center">&copy; {year} มั่ว SHOP. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Foodter;