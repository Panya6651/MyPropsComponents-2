import React from "react";

const Cafe = ({ img, title, op, priceColor }) => {
  const priceStyle = { color: priceColor || "red" };
  const badgeStyle = {
    backgroundColor: "rgba(255,255,255,0.92)",
    border: `1px solid ${priceColor || "red"}`,
  };

  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg transition-transform transform hover:-translate-y-1 flex flex-col overflow-hidden h-full">
      <div className="relative w-full h-48 sm:h-56 lg:h-64">
        <img
          src={img}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "/image/placeholder.png";
          }}
        />
        <div
          className="absolute top-3 right-3 px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-2 shadow-sm"
          style={badgeStyle}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: priceColor || "red" }}
          />
          <span style={priceStyle}>{op}</span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
          {title}
        </h3>

        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mb-4">
        </p>

        <div className="mt-auto flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            className="w-full sm:w-auto flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-400"
            aria-label={`ซื้อ ${title}`}
          >
            ซื้อเลย
          </button>
          <button
            type="button"
            className="w-full sm:w-auto flex-1 bg-transparent border border-gray-200 hover:bg-gray-50 text-gray-700 py-2 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gray-300"
            aria-label={`รายละเอียด ${title}`}
          >
            รายละเอียด
          </button>
        </div>
      </div>
    </article>
  );
};

export default Cafe;
