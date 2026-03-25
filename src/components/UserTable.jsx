import { useNavigate } from 'react-router-dom';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

export default function UserTable({ users, onSort, sortConfig }) {
  const navigate = useNavigate();

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) return <ArrowUpDown className="h-4 w-4 text-slate-400" />;
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="h-4 w-4 text-blue-600" />
    ) : (
      <ArrowDown className="h-4 w-4 text-blue-600" />
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-600">
              <th className="p-4 cursor-pointer select-none hover:bg-slate-100 transition-colors" onClick={() => onSort('name')}>
                <div className="flex items-center gap-2">Name {getSortIcon('name')}</div>
              </th>
              <th className="p-4">Email</th>
              <th className="p-4 hidden md:table-cell">Phone</th>
              <th className="p-4 cursor-pointer select-none hover:bg-slate-100 transition-colors" onClick={() => onSort('company')}>
                <div className="flex items-center gap-2">Company {getSortIcon('company')}</div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {users.map((user) => (
              <tr
                key={user.id}
                onClick={() => navigate(`/user/${user.id}`)}
                className="hover:bg-blue-50/50 cursor-pointer transition-colors group"
              >
                <td className="p-4 font-medium text-blue-600 group-hover:underline">{user.name}</td>
                <td className="p-4 text-slate-600">{user.email}</td>
                <td className="p-4 text-slate-500 hidden md:table-cell">{user.phone}</td>
                <td className="p-4 text-slate-700">{user.company.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {users.length === 0 && (
        <div className="text-center py-12 text-slate-500">No users match that query.</div>
      )}
    </div>
  );
}