
import React, { useState, useEffect } from 'react';
import { Employee, EmployeeStatus, Department } from './types';
import { INITIAL_EMPLOYEES } from './constants';
import Dashboard from './components/Dashboard';
import EmployeeModal from './components/EmployeeModal';
import EmployeeDetailModal from './components/EmployeeDetailModal';
import { getPerformanceInsights, getSmartSearchHelp } from './services/geminiService';

const App: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [view, setView] = useState<'dashboard' | 'directory'>('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [aiQuery, setAiQuery] = useState('');
  const [aiSearchResponse, setAiSearchResponse] = useState<string | null>(null);

  const filteredEmployees = employees.filter(emp => 
    `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSaveEmployee = (employee: Employee) => {
    if (employees.find(e => e.id === employee.id)) {
      setEmployees(employees.map(e => e.id === employee.id ? employee : e));
    } else {
      setEmployees([...employees, employee]);
    }
    setIsModalOpen(false);
    setSelectedEmployee(null);
  };

  const handleDeleteEmployee = (id: string) => {
    if (window.confirm('Delete this employee record? This action cannot be undone.')) {
      setEmployees(employees.filter(e => e.id !== id));
    }
  };

  const handleViewDetails = (emp: Employee) => {
    setSelectedEmployee(emp);
    setIsDetailOpen(true);
  };

  const handleEditEmployee = (emp: Employee) => {
    setSelectedEmployee(emp);
    setIsModalOpen(true);
  };

  const generateInsight = async (emp: Employee) => {
    setIsAiLoading(true);
    setAiInsight(null);
    const result = await getPerformanceInsights(emp);
    setAiInsight(result);
    setIsAiLoading(false);
  };

  const handleAiSearch = async () => {
    if (!aiQuery.trim()) return;
    setIsAiLoading(true);
    const result = await getSmartSearchHelp(aiQuery, employees);
    setAiSearchResponse(result);
    setIsAiLoading(false);
  };

  return (
    <div className="min-h-screen app-bg flex">
      {/* Sidebar */}
      <aside className="w-72 sidebar-bg hidden lg:flex flex-col sticky top-0 h-screen shadow-sm">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-xl">N</span>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">Nexus HR</span>
          </div>

          <nav className="space-y-1.5">
            <button 
              onClick={() => setView('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all ${view === 'dashboard' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v12a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z"></path></svg>
              Executive Summary
            </button>
            <button 
              onClick={() => setView('directory')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all ${view === 'directory' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
              Personnel Directory
            </button>
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-slate-100">
          <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.1em] text-slate-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Strategic AI Insights
            </h4>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Query workforce data..."
                className="w-full bg-white border border-slate-200 rounded-lg py-2.5 px-3 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
              />
            </div>
            {aiSearchResponse && (
              <div className="text-xs text-slate-600 bg-white border border-slate-100 p-3 rounded-lg shadow-sm animate-in fade-in slide-in-from-bottom-2">
                {aiSearchResponse}
                <button onClick={() => setAiSearchResponse(null)} className="block mt-2 text-blue-600 font-bold hover:underline">Dismiss</button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-12 max-w-7xl mx-auto w-full">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-slate-900 mb-2">
              {view === 'dashboard' ? 'Workforce Intelligence' : 'Employee Directory'}
            </h1>
            <p className="text-slate-500 font-medium">Strategic Personnel Management Portal</p>
          </div>
          <div className="flex items-center">
            <button 
              onClick={() => {
                setSelectedEmployee(null);
                setIsModalOpen(true);
              }}
              className="primary-button px-6 py-3 rounded-lg font-bold shadow-md shadow-blue-500/10 hover:translate-y-[-1px] transition-all flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              Register Employee
            </button>
          </div>
        </header>

        {view === 'dashboard' ? (
          <Dashboard employees={employees} />
        ) : (
          <div className="space-y-8">
            <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Filter by ID, Name, Role, or Department..."
                  className="w-full bg-slate-50 border border-slate-100 rounded-lg py-3 pl-12 pr-4 text-slate-700 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/10 transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg className="w-6 h-6 absolute left-4 top-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredEmployees.map(emp => (
                <div key={emp.id} className="bg-white border border-slate-200 p-8 rounded-2xl hover:shadow-xl hover:border-blue-200 transition-all group flex flex-col">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img src={emp.avatar} alt={emp.firstName} className="w-16 h-16 rounded-xl object-cover border border-slate-100 shadow-sm" />
                        <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${emp.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'}`}></span>
                      </div>
                      <div>
                        <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md mb-1 inline-block">{emp.employeeId}</span>
                        <h4 className="text-slate-900 font-extrabold text-xl group-hover:text-blue-700 transition-colors leading-tight">
                          {emp.firstName} {emp.lastName}
                        </h4>
                        <p className="text-slate-500 text-sm font-semibold">{emp.role}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-8 py-6 border-y border-slate-50">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500 font-medium">Department</span>
                      <span className="text-slate-900 font-bold">{emp.department}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500 font-medium">Email</span>
                      <span className="text-slate-900 font-semibold text-xs truncate max-w-[150px]">{emp.email}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500 font-medium">Remuneration</span>
                      <span className="text-slate-900 font-black">${emp.salary.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 mt-auto">
                    <button 
                      onClick={() => handleViewDetails(emp)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-sm font-bold transition-all shadow-md shadow-blue-500/10 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                      View Profile
                    </button>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleEditEmployee(emp)}
                        className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-lg text-xs font-bold transition-colors"
                      >
                        Modify
                      </button>
                      <button 
                        onClick={() => generateInsight(emp)}
                        className="px-3 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors group/btn"
                        title="AI Assessment"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"></path></svg>
                      </button>
                      <button 
                        onClick={() => handleDeleteEmployee(emp.id)}
                        className="px-3 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Overlays */}
      {isAiLoading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-white font-bold tracking-tight">Consulting Nexus Strategic Intelligence...</p>
          </div>
        </div>
      )}

      {aiInsight && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-white p-10 rounded-2xl shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"></path></svg>
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">AI Assessment Result</h3>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Strategic Performance Review</p>
              </div>
            </div>
            <div className="prose max-w-none mb-10">
              <p className="text-slate-600 leading-relaxed text-sm italic font-medium">"{aiInsight}"</p>
            </div>
            <button 
              onClick={() => setAiInsight(null)}
              className="w-full py-4 primary-button font-bold rounded-lg"
            >
              Close Assessment
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <EmployeeModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setSelectedEmployee(null);
        }}
        onSave={handleSaveEmployee}
        employee={selectedEmployee}
      />

      <EmployeeDetailModal 
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedEmployee(null);
        }}
        employee={selectedEmployee}
      />
    </div>
  );
};

export default App;
