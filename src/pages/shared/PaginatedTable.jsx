import React, { useState } from "react";

const PaginatedTable = ({ data, columns, renderRow }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentData = data.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="overflow-x-auto mt-4">
      <table className="min-w-full border border-gray-500/50 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center">
        <thead>
          <tr className="bg-[var(--gold-crayola)] text-[var(--smoky-black-1)]">
            {columns.map((col, idx) => (
              <th key={idx} className="py-3 px-4">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentData.length > 0 ? (
            currentData.map(renderRow)
          ) : (
            <tr>
              <td colSpan={columns.length} className="py-6 opacity-70">
                No data found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination footer */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 disabled:opacity-50 transition"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2 rounded transition ${
                currentPage === i + 1
                  ? "bg-[var(--gold-crayola)] text-[var(--smoky-black-1)]"
                  : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 disabled:opacity-50 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PaginatedTable;
