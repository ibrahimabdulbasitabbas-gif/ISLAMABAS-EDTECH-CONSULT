
import React, { useState } from 'react';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Schools', value: '42', icon: '🏫', trend: '+12%' },
    { label: 'Lessons Generated', value: '1,284', icon: '🧠', trend: '+24%' },
    { label: 'Exams Created', value: '312', icon: '📝', trend: '+8%' },
    { label: 'Pending Inquiries', value: '18', icon: '📬', trend: 'New' },
  ];

  const recentActivity = [
    { school: 'Greenfield Academy', action: 'Result Computation', date: '2 mins ago', status: 'Completed' },
    { school: 'St. Mary College', action: 'AI Lesson Note', date: '15 mins ago', status: 'Completed' },
    { school: 'Federal Science School', action: 'New Exam Bank', date: '1 hour ago', status: 'Processing' },
    { school: 'Bright Path Prep', action: 'Portal Customization', date: '3 hours ago', status: 'Pending' },
  ];

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: '🏠' },
    { id: 'cms', label: 'Site Content (CMS)', icon: '🌐' },
    { id: 'lessons', label: 'AI Lessons Log', icon: '🧠' },
    { id: 'schools', label: 'School Manager', icon: '🏫' },
    { id: 'billing', label: 'Payments', icon: '💰' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col shrink-0">
        <div className="p-6 flex items-center space-x-3">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center font-black text-white text-lg">I</div>
          <span className="font-bold text-white tracking-tight">ISLAMABAS <span className="text-emerald-500">ADMIN</span></span>
        </div>
        
        <nav className="flex-grow px-4 mt-6 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all text-sm font-bold ${
                activeTab === item.id 
                ? 'bg-emerald-600/10 text-emerald-500 border border-emerald-500/20' 
                : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-rose-500/10 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest"
          >
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900 capitalize">{activeTab}</h2>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-400 hover:text-emerald-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900">Admin Staff</p>
                <p className="text-[10px] font-bold text-emerald-600 uppercase">Super User</p>
              </div>
              <img src="https://picsum.photos/seed/admin/100/100" className="w-10 h-10 rounded-full border-2 border-emerald-500/20" alt="Avatar" />
            </div>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="flex-grow p-8 overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-xl">{stat.icon}</div>
                      <span className={`text-[10px] font-black px-2 py-1 rounded-full ${stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                        {stat.trend}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                    <h4 className="text-3xl font-black text-slate-900 mt-1">{stat.value}</h4>
                  </div>
                ))}
              </div>

              {/* Table Section */}
              <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="font-black text-slate-900">Recent Service Requests</h3>
                  <button className="text-emerald-600 text-sm font-bold hover:underline">View All Activity</button>
                </div>
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <tr>
                      <th className="px-8 py-4">School Institution</th>
                      <th className="px-8 py-4">Action Taken</th>
                      <th className="px-8 py-4">Timestamp</th>
                      <th className="px-8 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentActivity.map((act, i) => (
                      <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-4 text-sm font-bold text-slate-900">{act.school}</td>
                        <td className="px-8 py-4 text-sm text-slate-600">{act.action}</td>
                        <td className="px-8 py-4 text-sm text-slate-400">{act.date}</td>
                        <td className="px-8 py-4">
                          <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase ${
                            act.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 
                            act.status === 'Processing' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {act.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'cms' && (
            <div className="bg-white rounded-3xl border border-slate-200 p-8 animate-in fade-in slide-in-from-bottom-2">
              <h3 className="text-2xl font-black mb-2">Website CMS</h3>
              <p className="text-slate-500 mb-8">Update your landing page content without touching code.</p>
              
              <div className="grid gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Main Hero Title</label>
                  <input type="text" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl" defaultValue="Join the AI Automation Revolution In Education" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Hero Description</label>
                  <textarea rows={3} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl" defaultValue="Stop burning precious time on tasks AI can handle. We streamline your school operations, empower teachers, and save costs. Built for the modern Nigerian institution." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Primary CTA Text</label>
                    <input type="text" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl" defaultValue="Start Free Trial" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Secondary CTA Text</label>
                    <input type="text" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl" defaultValue="Talk to an Expert" />
                  </div>
                </div>
                <button className="bg-emerald-600 text-white font-black py-4 rounded-2xl shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all">
                  Publish Updates to Live Site
                </button>
              </div>
            </div>
          )}

          {activeTab !== 'overview' && activeTab !== 'cms' && (
            <div className="flex items-center justify-center h-full text-slate-400">
              <div className="text-center">
                <p className="text-4xl mb-4 opacity-30">🏗️</p>
                <p className="font-bold">This module is under development.</p>
                <p className="text-xs">Staff Admin: Access permissions granted.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
