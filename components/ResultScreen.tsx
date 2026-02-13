
import React from 'react';
import { CaptureData } from '../types';

interface ResultScreenProps {
  data: CaptureData;
  onReset: () => void;
  onDownload: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ data, onReset, onDownload }) => {
  const { analysis, latitude, longitude, imageUri } = data;

  return (
    <div className="min-h-screen bg-white flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Image */}
      <div className="relative h-[45vh] w-full bg-gray-100">
        <img src={imageUri} alt="Captured specimen" className="w-full h-full object-cover" />
        <button 
          onClick={onReset}
          className="absolute top-6 left-6 w-10 h-10 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 -mt-8 bg-white rounded-t-[32px] p-8 shadow-2xl overflow-y-auto">
        <div className="flex items-start justify-between mb-2">
          <div>
            <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase tracking-wider mb-2">
              {analysis?.category || 'Identification'}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 leading-tight">
              {analysis?.name || 'Unknown Specimen'}
            </h1>
            <p className="text-lg italic text-gray-500 font-medium">
              {analysis?.scientificName}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-6">
          <section>
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Description</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              {analysis?.description || 'No description available for this specimen.'}
            </p>
          </section>

          {analysis?.uses && analysis.uses.length > 0 && (
            <section>
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Key Properties</h2>
              <div className="flex flex-wrap gap-2">
                {analysis.uses.map((use, idx) => (
                  <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                    {use}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section className="bg-gray-50 p-4 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Captured Location</h3>
              <p className="text-xs text-gray-500 font-mono">
                {latitude ? `${latitude.toFixed(5)}, ${longitude?.toFixed(5)}` : 'Location not available'}
              </p>
            </div>
          </section>
        </div>

        <div className="mt-12 pb-8 flex flex-col gap-4">
          <button 
            onClick={onDownload}
            className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-2xl font-bold text-lg transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Save to Gallery
          </button>
          
          <button 
            onClick={onReset}
            className="w-full py-4 text-gray-500 font-semibold text-center hover:text-gray-900 transition-colors"
          >
            Scan another
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
