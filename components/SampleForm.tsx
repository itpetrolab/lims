import React, { useState } from 'react';
import { Sample, SampleStatus, SampleType, TestParameters } from '../types';
import { SAMPLE_TYPES } from '../constants';
import { Save, X } from 'lucide-react';

interface SampleFormProps {
  onSave: (sample: Sample) => void;
  onCancel: () => void;
}

export const SampleForm: React.FC<SampleFormProps> = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Sample>>({
    sampleType: SampleType.ENGINE_OIL,
    priority: 'Normal',
    status: SampleStatus.REGISTERED
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSample: Sample = {
      ...formData as Sample,
      id: `SMP-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      dateReceived: new Date().toISOString().split('T')[0],
      results: {} as TestParameters // Empty results initially
    };
    onSave(newSample);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-3xl mx-auto p-8 animate-fade-in-up">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Register New Sample</h2>
            <p className="text-sm text-slate-500 mt-1">Enter sample details for tracking and analysis.</p>
          </div>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Client Name</label>
              <input
                type="text"
                name="clientName"
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. Nusantara Mining Corp"
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Equipment ID</label>
              <input
                type="text"
                name="equipmentId"
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. DT-785-01"
                onChange={handleChange}
              />
            </div>

            <div className="col-span-2 space-y-2">
              <label className="block text-sm font-medium text-slate-700">Equipment Type / Model</label>
              <input
                type="text"
                name="equipmentType"
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder="e.g. Komatsu HD785 Dump Truck"
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Sample Type</label>
              <select
                name="sampleType"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
                onChange={handleChange}
                value={formData.sampleType}
              >
                {SAMPLE_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Date Sampled</label>
              <input
                type="date"
                name="dateSampled"
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                onChange={handleChange}
              />
            </div>
            
            <div className="space-y-2">
               <label className="block text-sm font-medium text-slate-700">Priority</label>
               <div className="flex gap-4 pt-1">
                 <label className="flex items-center space-x-2 cursor-pointer">
                   <input type="radio" name="priority" value="Normal" defaultChecked onChange={handleChange} className="text-indigo-600 focus:ring-indigo-500" />
                   <span className="text-slate-700">Normal</span>
                 </label>
                 <label className="flex items-center space-x-2 cursor-pointer">
                   <input type="radio" name="priority" value="Urgent" onChange={handleChange} className="text-red-600 focus:ring-red-500" />
                   <span className="text-slate-700 font-medium text-red-600">Urgent</span>
                 </label>
               </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end space-x-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2.5 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center shadow-md shadow-indigo-200"
            >
              <Save size={18} className="mr-2" />
              Register Sample
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};