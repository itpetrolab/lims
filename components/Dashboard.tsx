import React from 'react';
import { Sample, SampleStatus } from '../types';
import { AlertCircle, CheckCircle2, Clock, TestTube2, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  samples: Sample[];
  onViewSample: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ samples, onViewSample }) => {
  const totalSamples = samples.length;
  const criticalSamples = samples.filter(s => s.aiStatus === 'Critical').length;
  const inProgress = samples.filter(s => s.status === SampleStatus.IN_PROGRESS).length;
  const completed = samples.filter(s => s.status === SampleStatus.COMPLETED || s.status === SampleStatus.REVIEWED).length;

  const statusData = [
    { name: 'Registered', value: samples.filter(s => s.status === SampleStatus.REGISTERED).length, color: '#94a3b8' },
    { name: 'In Progress', value: inProgress, color: '#3b82f6' },
    { name: 'Completed', value: completed, color: '#22c55e' },
  ];

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Lab Overview</h1>
        <p className="text-slate-500 mt-1">Real-time insights and operational metrics.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Total Samples</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-2">{totalSamples}</h3>
            <span className="text-xs text-green-600 flex items-center mt-2 font-medium">
              <TrendingUp size={12} className="mr-1" /> +12% this week
            </span>
          </div>
          <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
            <TestTube2 size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Critical Alerts</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-2">{criticalSamples}</h3>
            <span className="text-xs text-red-600 flex items-center mt-2 font-medium">
              Action Required
            </span>
          </div>
          <div className="p-3 bg-red-50 rounded-lg text-red-600">
            <AlertCircle size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">In Progress</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-2">{inProgress}</h3>
            <span className="text-xs text-slate-500 mt-2 block">Processing now</span>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
            <Clock size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Turnaround Time</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-2">24h</h3>
            <span className="text-xs text-green-600 mt-2 block">-2h vs last month</span>
          </div>
          <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600">
            <CheckCircle2 size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-semibold text-slate-800">Recent Samples</h3>
            <button className="text-sm text-indigo-600 font-medium hover:text-indigo-800">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3">Sample ID</th>
                  <th className="px-6 py-3">Client</th>
                  <th className="px-6 py-3">Date Received</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {samples.slice(0, 5).map(sample => (
                  <tr key={sample.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">{sample.id}</td>
                    <td className="px-6 py-4 text-slate-600">{sample.clientName}</td>
                    <td className="px-6 py-4 text-slate-600">{sample.dateReceived}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        sample.status === 'Completed' || sample.status === 'Reviewed' ? 'bg-green-100 text-green-800' :
                        sample.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-slate-100 text-slate-800'
                      }`}>
                        {sample.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => onViewSample(sample.id)}
                        className="text-indigo-600 hover:text-indigo-900 font-medium"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Charts/Side Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-semibold text-slate-800 mb-6">Sample Status Distribution</h3>
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-indigo-50 rounded-lg">
            <h4 className="text-sm font-semibold text-indigo-900 mb-1">AI Insights</h4>
            <p className="text-xs text-indigo-700 leading-relaxed">
              Detection of abnormal wear in Caterpillar engines has increased by 5% this month. Check for common factors in dust entry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};