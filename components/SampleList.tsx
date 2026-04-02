import React, { useState } from 'react';
import { Sample } from '../types';
import { Search, Filter, ChevronRight } from 'lucide-react';

interface SampleListProps {
  samples: Sample[];
  onSelectSample: (id: string) => void;
}

export const SampleList: React.FC<SampleListProps> = ({ samples, onSelectSample }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredSamples = samples.filter(sample => {
    const matchesSearch = 
      sample.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sample.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sample.equipmentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || sample.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Sample Registry</h1>
          <p className="text-slate-500 text-sm mt-1">Manage and track all laboratory samples.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search ID, Client, Equipment..."
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center px-4 py-2 border border-slate-300 rounded-lg bg-white text-slate-600 hover:bg-slate-50">
            <Filter size={18} className="mr-2" />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Sample ID</th>
                <th className="px-6 py-4">Date Rcvd</th>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Equipment</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSamples.length > 0 ? (
                filteredSamples.map(sample => (
                  <tr key={sample.id} className="hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => onSelectSample(sample.id)}>
                    <td className="px-6 py-4 font-medium text-indigo-600">{sample.id}</td>
                    <td className="px-6 py-4 text-slate-600">{sample.dateReceived}</td>
                    <td className="px-6 py-4 text-slate-800 font-medium">{sample.clientName}</td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="flex flex-col">
                        <span>{sample.equipmentId}</span>
                        <span className="text-xs text-slate-400">{sample.equipmentType}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{sample.sampleType}</td>
                    <td className="px-6 py-4">
                       <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                          sample.status === 'Completed' || sample.status === 'Reviewed' ? 'bg-green-50 text-green-700 border-green-200' :
                          sample.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          sample.aiStatus === 'Critical' ? 'bg-red-50 text-red-700 border-red-200' :
                          'bg-slate-100 text-slate-600 border-slate-200'
                        }`}>
                          {sample.status}
                        </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-500 inline-block transition-colors" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                    No samples found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 text-xs text-slate-500 flex justify-between">
            <span>Showing {filteredSamples.length} records</span>
            <div className="flex gap-2">
                <button className="disabled:opacity-50">Previous</button>
                <button className="disabled:opacity-50">Next</button>
            </div>
        </div>
      </div>
    </div>
  );
};