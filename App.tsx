
import React, { useState, useCallback } from 'react';
import { AppState, CaptureData, PlantInfo } from './types';
import CameraView from './components/CameraView';
import ImageUpload from './components/ImageUpload';
import ResultScreen from './components/ResultScreen';
import { analyzePlantImage } from './services/geminiService';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppState>(AppState.HOME);
  const [captureData, setCaptureData] = useState<CaptureData | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>('Initializing lens...');

  const startLens = () => {
    setCurrentStep(AppState.CAMERA);
  };

  const startUpload = () => {
    setCurrentStep(AppState.UPLOAD);
  };

  const processImage = useCallback(async (imageUri: string, exifLat?: number | null, exifLng?: number | null) => {
    setCurrentStep(AppState.ANALYZING);
    setLoadingMessage('Identifying species...');

    let lat = exifLat ?? null;
    let lng = exifLng ?? null;

    try {
      // If no EXIF location, try browser geolocation
      if (lat === null || lng === null) {
        const position = await new Promise<GeolocationPosition | null>((resolve) => {
          navigator.geolocation.getCurrentPosition(
            (pos) => resolve(pos),
            () => resolve(null),
            { timeout: 5000 }
          );
        });

        if (position) {
          lat = position.coords.latitude;
          lng = position.coords.longitude;
        }
      }

      setLoadingMessage('Analyzing biological features...');
      const analysis = await analyzePlantImage(imageUri, lat, lng);

      const data: CaptureData = {
        imageUri,
        latitude: lat,
        longitude: lng,
        analysis,
        timestamp: Date.now()
      };

      setCaptureData(data);
      setCurrentStep(AppState.RESULT);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Failed to analyze the image. Please try again with a clearer photo.");
      setCurrentStep(AppState.HOME);
    }
  }, []);

  const handleCapture = useCallback((imageUri: string) => {
    processImage(imageUri);
  }, [processImage]);

  const handleImageUpload = useCallback((imageUri: string, latitude: number | null, longitude: number | null) => {
    processImage(imageUri, latitude, longitude);
  }, [processImage]);

  const handleDownload = () => {
    if (!captureData) return;
    const link = document.createElement('a');
    link.href = captureData.imageUri;
    link.download = `flora-scan-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const reset = () => {
    setCaptureData(null);
    setCurrentStep(AppState.HOME);
  };

  if (currentStep === AppState.CAMERA) {
    return <CameraView onCapture={handleCapture} onCancel={reset} />;
  }

  if (currentStep === AppState.UPLOAD) {
    return <ImageUpload onImageSelected={handleImageUpload} onCancel={reset} />;
  }

  if (currentStep === AppState.RESULT && captureData) {
    return (
      <ResultScreen 
        data={captureData} 
        onReset={reset} 
        onDownload={handleDownload} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] flex flex-col items-center justify-center p-6">
      {currentStep === AppState.HOME ? (
        <div className="flex flex-col items-center max-w-sm text-center">
          <div className="mb-8 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <button 
              onClick={startLens}
              className="relative w-32 h-32 bg-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-90"
            >
              <span className="text-6xl font-black text-emerald-600 select-none">X</span>
            </button>
          </div>
          
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">FloraLens</h1>
          <p className="text-gray-500 text-lg mb-12 font-medium">
            Identify plants, trees, and herbs with GPS location data.
          </p>
          
          <div className="grid grid-cols-2 gap-4 w-full mb-8">
            <div className="bg-white p-4 rounded-3xl shadow-sm border border-emerald-50">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-3 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-gray-900">AI Vision</h3>
            </div>
            <div className="bg-white p-4 rounded-3xl shadow-sm border border-emerald-50">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-3 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-sm font-bold text-gray-900">Geo Tags</h3>
            </div>
          </div>

          <div className="flex gap-3 w-full">
            <button
              onClick={startLens}
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Camera
            </button>
            <button
              onClick={startUpload}
              className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3v-6" />
              </svg>
              Upload
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <div className="relative w-24 h-24 mb-6">
            <div className="absolute inset-0 border-4 border-emerald-100 rounded-full animate-ping"></div>
            <div className="absolute inset-0 border-4 border-emerald-600 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p className="text-xl font-bold text-gray-900">{loadingMessage}</p>
          <p className="text-gray-500 mt-2">Connecting to Gemini Vision...</p>
        </div>
      )}
      
      {/* Background Decor */}
      <div className="fixed -bottom-32 -left-32 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
      <div className="fixed -top-32 -right-32 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
    </div>
  );
};

export default App;
