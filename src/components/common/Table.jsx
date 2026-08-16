import React from 'react';
import Loader from './Loader';
import EmptyState from './EmptyState';

const Table = ({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = "No records found matching your query.",
  onRowClick,
  className = ""
}) => {
  if (loading) {
    return <Loader type="table" rows={6} cols={columns.length || 5} />;
  }

  if (!data || data.length === 0) {
    return <EmptyState title="No Data Found" message={emptyMessage} />;
  }

  return (
    <div className={`w-full overflow-x-auto border border-slate-200 rounded bg-white shadow-sm ${className}`}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            {columns.map((col, idx) => (
              <th
                key={idx}
                className={`erp-table-th ${col.className || ''}`}
                style={col.style}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {data.map((row, rowIndex) => (
            <tr
              key={row.id || rowIndex}
              onClick={() => onRowClick && onRowClick(row)}
              className={`hover:bg-slate-50 transition-colors ${onRowClick ? 'cursor-pointer' : ''}`}
            >
              {columns.map((col, colIndex) => (
                <td key={colIndex} className={`erp-table-td ${col.cellClassName || ''}`}>
                  {col.cell ? col.cell(row, rowIndex) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
