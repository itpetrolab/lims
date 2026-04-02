import React, { useState, useEffect } from 'react';
import { Sample, SampleStatus, TestParameters } from '../types';
import { analyzeSampleResults } from '../services/geminiService';
import { BrainCircuit, Save, CheckCircle, AlertTriangle, XCircle, Printer, FileText, ArrowLeft, Loader2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AnalysisViewProps {
  sample: Sample;
  onUpdate: (updatedSample: Sample) => void;
  onBack: () => void;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ sample, onUpdate, onBack }) => {
  const [results, setResults] = useState<TestParameters>(sample.results || {});
  const [status, setStatus] = useState<SampleStatus>(sample.status);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<{status?: string, analysis?: string, recommendations?: string[]} | null>(
    sample.aiAnalysis ? { analysis: sample.aiAnalysis, status: sample.aiStatus } : null
  );

  // Mock trend data for chart
  const trendData = [
    { name: 'Sample 1', iron: 10, copper: 2 },
    { name: 'Sample 2', iron: 12, copper: 3 },
    { name: 'Sample 3', iron: 15, copper: 2 },
    { name: 'Current', iron: results.iron || 0, copper: results.copper || 0 },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setResults(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  const handleSave = () => {
    onUpdate({
      ...sample,
      results,
      status: SampleStatus.IN_PROGRESS
    });
  };

  const handleComplete = () => {
     onUpdate({
      ...sample,
      results,
      status: SampleStatus.COMPLETED
    });
  }

  const handleAIAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      // Construct a temporary sample object with current form data
      const currentSample = { ...sample, results };
      const analysisResult = await analyzeSampleResults(currentSample);
      
      setAiAnalysis(analysisResult);
      onUpdate({
        ...sample,
        results,
        aiAnalysis: analysisResult.analysis,
        aiStatus: analysisResult.status as any,
        status: SampleStatus.REVIEWED
      });
    } catch (err) {
      alert("AI Analysis failed. Check console/API key.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getStatusColor = (s?: string) => {
    switch(s) {
      case 'Normal': return 'bg-green-100 text-green-800 border-green-200';
      case 'Caution': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="p-8 animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              {sample.id}
              <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(aiAnalysis?.status || 'Unknown')}`}>
                {aiAnalysis?.status || sample.status}
              </span>
            </h1>
            <p className="text-slate-500">{sample.equipmentType} - {sample.equipmentId}</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button onClick={() => window.print()} className="flex items-center space-x-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50">
            <Printer size={16} />
            <span>Print Report</span>
          </button>
          <button onClick={handleSave} className="flex items-center space-x-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-900">
            <Save size={16} />
            <span>Save Draft</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center">
              <FileText size={18} className="mr-2 text-indigo-500" />
              Test Results Entry
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {/* Physical Properties */}
              <div className="col-span-full border-b border-slate-100 pb-2 mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Physical Properties</span>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-500">Viscosity @ 40°C (cSt)</label>
                <input type="number" step="0.1" name="viscosity40" value={results.viscosity40 || ''} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-500">Viscosity @ 100°C (cSt)</label>
                <input type="number" step="0.1" name="viscosity100" value={results.viscosity100 || ''} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" />
              </div>
              <div className="space-y-1">
                 <label className="block text-xs font-medium text-slate-500">TBN (mg KOH/g)</label>
                 <input type="number" step="0.1" name="tbn" value={results.tbn || ''} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" />
              </div>
               <div className="space-y-1">
                 <label className="block text-xs font-medium text-slate-500">Water Content (ppm)</label>
                 <input type="number" name="waterContent" value={results.waterContent || ''} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" />
              </div>

              {/* Wear Metals */}
              <div className="col-span-full border-b border-slate-100 pb-2 mb-2 mt-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Wear Metals (ppm)</span>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-500">Iron (Fe)</label>
                <input type="number" name="iron" value={results.iron || ''} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-500">Copper (Cu)</label>
                <input type="number" name="copper" value={results.copper || ''} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-500">Lead (Pb)</label>
                <input type="number" name="lead" value={results.lead || ''} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-500">Aluminum (Al)</label>
                <input type="number" name="aluminum" value={results.aluminum || ''} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-500">Silicon (Si)</label>
                <input type="number" name="silicon" value={results.silicon || ''} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-indigo-500 outline-none" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-800 mb-4">Historical Trend (Fe & Cu)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="iron" stroke="#6366f1" strokeWidth={2} name="Iron" />
                  <Line type="monotone" dataKey="copper" stroke="#ef4444" strokeWidth={2} name="Copper" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI Analysis Panel */}
        <div className="space-y-6">
           <div className={`rounded-xl shadow-lg border p-6 transition-all ${
             aiAnalysis?.status === 'Critical' ? 'bg-red-50 border-red-200' :
             aiAnalysis?.status === 'Caution' ? 'bg-amber-50 border-amber-200' :
             'bg-indigo-600 text-white border-indigo-500'
           }`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <BrainCircuit size={24} className={aiAnalysis ? "" : "animate-pulse"} />
                  <h3 className="font-bold text-lg">AI Diagnosis</h3>
                </div>
                {aiAnalysis && (
                  <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                    aiAnalysis.status === 'Critical' ? 'bg-red-200 text-red-900' :
                    aiAnalysis.status === 'Caution' ? 'bg-amber-200 text-amber-900' :
                    'bg-white/20 text-white'
                  }`}>
                    {aiAnalysis.status}
                  </span>
                )}
              </div>
              
              {!aiAnalysis ? (
                 <div className="text-center py-6">
                    <p className="text-indigo-100 mb-4">Enter results and run analysis to get instant diagnostics.</p>
                    <button 
                      onClick={handleAIAnalysis}
                      disabled={isAnalyzing}
                      className="w-full py-2 bg-white text-indigo-600 rounded-lg font-bold hover:bg-indigo-50 disabled:opacity-50 flex justify-center items-center"
                    >
                      {isAnalyzing ? <Loader2 className="animate-spin mr-2" size={18}/> : null}
                      {isAnalyzing ? 'Analyzing...' : 'Run Gemini Analysis'}
                    </button>
                 </div>
              ) : (
                <div className={aiAnalysis.status === 'Normal' ? 'text-indigo-50' : 'text-slate-800'}>
                  <p className="text-sm leading-relaxed mb-4">
                    {aiAnalysis.analysis}
                  </p>
                  
                  {aiAnalysis.recommendations && (
                    <div className="mt-4 pt-4 border-t border-black/10">
                      <h4 className="font-semibold text-sm mb-2 uppercase opacity-80">Recommendations</h4>
                      <ul className="list-disc list-inside text-sm space-y-1">
                        {aiAnalysis.recommendations.map((rec, idx) => (
                          <li key={idx}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <button 
                    onClick={handleAIAnalysis}
                    disabled={isAnalyzing}
                    className="mt-6 w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg font-semibold text-sm transition-colors"
                  >
                     Re-run Analysis
                  </button>
                </div>
              )}
           </div>

           {/* Actions */}
           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="font-semibold text-slate-800 mb-4">Workflow Actions</h3>
              <div className="space-y-3">
                <button onClick={handleComplete} className="w-full py-2 border border-green-600 text-green-700 rounded-lg hover:bg-green-50 font-medium flex items-center justify-center">
                  <CheckCircle size={18} className="mr-2" />
                  Approve & Finalize
                </button>
                <button className="w-full py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 font-medium flex items-center justify-center">
                  <XCircle size={18} className="mr-2" />
                  Reject Sample
                </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};