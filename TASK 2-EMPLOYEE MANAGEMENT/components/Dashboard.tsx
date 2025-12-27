
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Employee, Department } from '../types';

interface DashboardProps {
  employees: Employee[];
}

const Dashboard: React.FC<DashboardProps> = ({ employees }) => {
  const deptData = Object.values(Department).map(dept => ({
    name: dept,
    count: employees.filter(e => e.department === dept).length
  }));

  const COLORS = ['#2563eb', '#64748b', '#0f172a', '#3b82f6', '#94a3b8', '#1e293b'];

  const stats = [
    { label: 'Total Headcount', value: employees.length, color: 'text-blue-600' },
    { label: 'Avg Salary', value: `$${(employees.reduce((acc, curr) => acc + curr.salary, 0) / (employees.length || 1)).toLocaleString()}`, color: 'text-slate-900' },
    { label: 'Active Staff', value: employees.filter(e => e.status === 'Active').length, color: 'text-emerald-600' },
    { label: 'Pending/Leave', value: employees.filter(e => e.status !== 'Active').length, color: 'text-amber-600' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
            <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">{stat.label}</p>
            <h3 className={`text-3xl font-bold mt-2 ${stat.color}`}>{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 p-8 rounded-xl shadow-sm h-[450px]">
          <h3 className="text-lg font-bold text-slate-800 mb-8 border-b border-slate-50 pb-4">Department Distribution</h3>
          <ResponsiveContainer width="100%" height="80%">
            <PieChart>
              <Pie
                data={deptData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={4}
                dataKey="count"
              >
                {deptData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-slate-200 p-8 rounded-xl shadow-sm h-[450px]">
          <h3 className="text-lg font-bold text-slate-800 mb-8 border-b border-slate-50 pb-4">Staff Count by Division</h3>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={deptData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
              />
              <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
