import React from 'react'

const About = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 mt-8">
      <div className="h-1 bg-cyan-400 rounded mb-6" />
      <h1 className="text-2xl font-bold text-gray-900 mb-4">ℹ️ เกี่ยวกับโปรเจกต์</h1>
      <p className="text-gray-700 mb-6">
        แอปตัวอย่างนี้แสดงการใช้งาน React Router เพื่อจัดการเส้นทางและหน้า (pages)
        ต่าง ๆ ในโปรเจกต์ React
      </p>

      <section className="bg-white rounded-lg shadow p-4 mb-4">
        <h2 className="font-semibold text-gray-800 mb-2">ภารกิจ</h2>
        <p className="text-gray-600">
          สร้างตัวอย่างที่เรียบง่ายและเข้าใจได้ เพื่อสาธิตการตั้งค่า route และการแยกคอมโพเนนต์เป็นหน้า
        </p>
      </section>

      <section className="bg-white rounded-lg shadow p-4 mb-4">
        <h2 className="font-semibold text-gray-800 mb-2">ทีมพัฒนา</h2>
        <ul className="list-disc list-inside text-gray-600">
          <li>Developer A — Frontend</li>
          <li>Developer B — Routing & Architecture</li>
        </ul>
      </section>

      <section className="bg-white rounded-lg shadow p-4">
        <h2 className="font-semibold text-gray-800 mb-2">เทคโนโลยีที่ใช้</h2>
        <ul className="list-disc list-inside text-gray-600">
          <li>React</li>
          <li>React Router</li>
          <li>JavaScript / JSX</li>
        </ul>
      </section>
    </div>
  )
}

export default About