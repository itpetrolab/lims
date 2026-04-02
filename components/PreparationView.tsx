import React from 'react';
import { Sample, SampleStatus, PreparationDetails } from '../types';
import { Play, CheckCircle2, Clock, PackageOpen, TestTube2, AlertCircle, Tag, Eye, Wind } from 'lucide-react';

interface PreparationViewProps {
  samples: Sample[];
  onUpdateSample: (sample: Sample) => void;
}

export const PreparationView: React.FC<PreparationViewProps> = ({ samples, onUpdateSample }) => {
  const pendingSamples = samples.filter(s => s.status === SampleStatus.REGISTERED);
  const preparingSamples = samples.filter(s => s.status === SampleStatus.PREPARING);

  const handleStartPrep = (sample: Sample) => {
    // Generate a suggested Lab No based on date and random digit for convenience
    const suggestedLabNo = `LAB-${new Date().getFullYear().toString().substr(-2)}${(new Date().getMonth()+1).toString().padStart(2,'0')}-${Math.floor(Math.random()*1000).toString().padStart(4,'0')}`;
    
    onUpdateSample({
      ...sample,
      labNo: suggestedLabNo, // Pre-fill suggestion
      status: SampleStatus.PREPARING,
      preparationDetails: {
        appearance: 'Bright',
        odor: 'Normal',
        sediment: 'None'
      }
    });
  };

  const handleUpdateDetails = (sample: Sample, field: keyof PreparationDetails | 'labNo', value: string) => {
    if (field === 'labNo') {
      onUpdateSample({ ...sample, labNo: value });
    } else {
      onUpdateSample({
        ...sample,
        preparationDetails: {
          ...sample.preparationDetails,
          [field]: value
        }
      });
    }
  };

  const handleFinishPrep = (sample: Sample) => {
    if (!sample.labNo) {
      alert("Please assign a Lab Number before completing preparation.");
      return;
    }
    onUpdateSample({
      ...sample,
      status: SampleStatus.IN_PROGRESS
    });
  };

  return (
    <div className="p-8 animate-fade-in h-[calc(100vh-2rem)] flex flex-col">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Sample Preparation</h1>
        <p className="text-slate-500 mt-1">Assign Lab Numbers and record physical properties.</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-0">
        {/* Column 1: Pending Queue */}
        <div className="flex flex-col bg-slate-100 rounded-xl p-4 border border-slate-200">
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="font-semibold text-slate-700 flex items-center">
              <PackageOpen className="mr-2 text-slate-500" size={20} />
              Pending Queue
              <span className="ml-2 bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold">
                {pendingSamples.length}
              </span>
            </h2>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
            {pendingSamples.length > 0 ? (
              pendingSamples.map(sample => (
                <div key={sample.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow group">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-indigo-600 text-sm">{sample.id}</span>
                        {sample.priority === 'Urgent' && (
                          <span className="bg-red-50 text-red-600 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase flex items-center">
                            <AlertCircle size={10} className="mr-1" /> Urgent
                          </span>
                        )}
                      </div>
                      <h4 className="font-medium text-slate-800 mt-1">{sample.clientName}</h4>
                      <p className="text-xs text-slate-500 mt-1">{sample.sampleType}</p>
                    </div>
                    <button 
                      onClick={() => handleStartPrep(sample)}
                      className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium"
                      title="Start Preparation"
                    >
                      <span>Prep</span>
                      <Play size={16} fill="currentColor" className="opacity-80" />
                    </button>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-50 flex items-center text-xs text-slate-400">
                    <Clock size={12} className="mr-1" />
                    Received: {sample.dateReceived}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-lg">
                <p className="text-slate-400 text-sm">No pending samples.</p>
              </div>
            )}
          </div>
        </div>

        {/* Column 2: In Preparation */}
        <div className="flex flex-col bg-indigo-50/50 rounded-xl p-4 border border-indigo-100">
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="font-semibold text-indigo-900 flex items-center">
              <TestTube2 className="mr-2 text-indigo-500" size={20} />
              In Preparation
              <span className="ml-2 bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-xs font-bold">
                {preparingSamples.length}
              </span>
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
             {preparingSamples.length > 0 ? (
              preparingSamples.map(sample => (
                <div key={sample.id} className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100 hover:shadow-md transition-shadow relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-amber-400"></div>
                  <div className="pl-3">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-800 text-sm">{sample.id}</span>
                          <span className="text-xs text-slate-400">({sample.equipmentType})</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleFinishPrep(sample)}
                        className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-xs font-bold shadow-sm"
                      >
                        <CheckCircle2 size={14} />
                        <span>Send to Lab</span>
                      </button>
                    </div>
                    
                    {/* Lab Number Assignment */}
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mb-3">
                      <label className="flex items-center text-xs font-bold text-slate-600 mb-1">
                        <Tag size={12} className="mr-1" />
                        Assign Lab Number
                      </label>
                      <input 
                        type="text" 
                        value={sample.labNo || ''}
                        onChange={(e) => handleUpdateDetails(sample, 'labNo', e.target.value)}
                        className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none font-mono text-indigo-700 font-bold bg-white"
                        placeholder="e.g. LAB-2311-001"
                      />
                    </div>

                    {/* Physical Properties Form */}
                    <div className="grid grid-cols-2 gap-3">
                       <div className="space-y-1">
                          <label className="flex items-center text-xs font-medium text-slate-500">
                            <Eye size={12} className="mr-1" /> Appearance
                          </label>
                          <select 
                            className="w-full text-xs px-2 py-1.5 border border-slate-300 rounded bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                            value={sample.preparationDetails?.appearance || 'Bright'}
                            onChange={(e) => handleUpdateDetails(sample, 'appearance', e.target.value)}
                          >
                            <option value="Bright">Bright</option>
                            <option value="Clear">Clear</option>
                            <option value="Hazy">Hazy</option>
                            <option value="Cloudy">Cloudy</option>
                            <option value="Dark">Dark</option>
                            <option value="Black">Black</option>
                          </select>
                       </div>
                       
                       <div className="space-y-1">
                          <label className="flex items-center text-xs font-medium text-slate-500">
                            <Wind size={12} className="mr-1" /> Odor
                          </label>
                          <select 
                            className="w-full text-xs px-2 py-1.5 border border-slate-300 rounded bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                            value={sample.preparationDetails?.odor || 'Normal'}
                            onChange={(e) => handleUpdateDetails(sample, 'odor', e.target.value)}
                          >
                            <option value="Normal">Normal</option>
                            <option value="Fuel">Fuel</option>
                            <option value="Burnt">Burnt</option>
                            <option value="Sweet">Sweet</option>
                            <option value="Chemical">Chemical</option>
                          </select>
                       </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 border-2 border-dashed border-indigo-100 rounded-lg bg-white/50">
                <p className="text-indigo-300 text-sm">Work area clear.</p>
                <p className="text-indigo-300 text-xs mt-1">Start preparing samples from the queue.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};