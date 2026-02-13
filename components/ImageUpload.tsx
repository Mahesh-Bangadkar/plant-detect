import React, { useRef, useState } from 'react';

interface ImageUploadProps {
  onImageSelected: (imageUri: string, latitude: number | null, longitude: number | null) => void;
  onCancel: () => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected, onCancel }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);

    try {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        throw new Error('Please select a valid image file');
      }

      // Read image as data URL
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const imageUri = e.target?.result as string;

          // Extract EXIF data
          let latitude: number | null = null;
          let longitude: number | null = null;

          try {
            const { getGPSFromFile } = await import('../utils/exifExtractor');
            const gpsData = await getGPSFromFile(file);
            latitude = gpsData.latitude;
            longitude = gpsData.longitude;

            if (latitude && longitude) {
              console.log(`GPS coordinates found: ${latitude}, ${longitude}`);
            } else {
              console.log('No GPS data in image. Will use browser geolocation.');
            }
          } catch (exifError) {
            console.warn('Could not extract EXIF:', exifError);
          }

          onImageSelected(imageUri, latitude, longitude);
        } catch (error) {
          setError('Failed to process image');
          console.error(error);
        }
      };

      reader.onerror = () => {
        setError('Failed to read image file');
      };

      reader.readAsDataURL(file);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload Plant Image</h2>
        <p className="text-gray-500 text-sm mb-6">
          Select an image from your device. Images with location data (EXIF) will automatically include GPS coordinates.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          disabled={isLoading}
          className="hidden"
        />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleUploadClick}
          disabled={isLoading}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 mb-3"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Processing...
            </>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Choose Image
            </>
          )}
        </button>

        <button
          onClick={onCancel}
          disabled={isLoading}
          className="w-full py-3 text-gray-500 font-semibold hover:text-gray-900 disabled:text-gray-300 transition-colors"
        >
          Cancel
        </button>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 mb-3">💡 Tip:</p>
          <ul className="text-xs text-gray-600 space-y-2">
            <li>• Clear, well-lit photos work best</li>
            <li>• Enable location in photo settings for GPS data</li>
            <li>• Supported formats: JPG, PNG, WebP</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;
