import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 mt-8 bg-gray-50 dark:bg-gray-800 rounded-lg shadow">
      <div className="h-1 bg-cyan-400 rounded mb-6" />
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">🏠 ยินดีต้อนรับสู่หน้า Home</h1>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        นี่คือหน้าแรกของแอปตัวอย่างที่ใช้ React Router — สรุปและนำทางไปยังหน้าอื่น ๆ ได้จากที่นี่
      </p>

      <section className="bg-white dark:bg-gray-700 rounded-lg shadow p-4 mb-4">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">สรุปฟีเจอร์</h2>
        <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
          <li>ดูข้อมูลทั่วไปของแอป</li>
          <li>เข้าถึงหน้าข้อมูล (About)</li>
          <li>ติดต่อทีมพัฒนา (Contact)</li>
        </ul>
        <div className="mt-3">
          <Link to="/about" className="text-sm text-blue-600 hover:underline mr-4">ไปยัง About</Link>
          <Link to="/contact" className="text-sm text-blue-600 hover:underline">ไปยัง Contact</Link>
        </div>
      </section>

      <section className="bg-white dark:bg-gray-700 rounded-lg shadow p-4">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">คำแนะนำ</h2>
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          เพิ่มลิงก์หรือเมนูที่เชื่อมโยงไปยัง /about และ /contact ในส่วน navigation ของแอปเพื่อการใช้งานที่สะดวกขึ้น
        </p>
      </section>
    </div>
  );
};

export default Home;