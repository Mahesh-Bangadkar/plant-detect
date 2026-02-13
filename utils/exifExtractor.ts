import piexif from 'piexifjs';

export interface GPSCoordinates {
  latitude: number | null;
  longitude: number | null;
}

/**
 * Extracts GPS coordinates from image EXIF data
 */
export const extractGPSFromImage = (arrayBuffer: ArrayBuffer): GPSCoordinates => {
  try {
    const binary = String.fromCharCode.apply(null, Array.from(new Uint8Array(arrayBuffer)));
    const exifData = piexif.load(binary);

    if (!exifData.GPS) {
      console.log('No GPS data found in image');
      return { latitude: null, longitude: null };
    }

    const gp = exifData.GPS;
    
    // Extract latitude
    const latRef = gp[piexif.GPSIFD.GPSLatitudeRef];
    const lat = gp[piexif.GPSIFD.GPSLatitude];
    
    // Extract longitude
    const lonRef = gp[piexif.GPSIFD.GPSLongitudeRef];
    const lon = gp[piexif.GPSIFD.GPSLongitude];

    if (!lat || !lon) {
      return { latitude: null, longitude: null };
    }

    // Convert to decimal degrees
    const latitude = convertDMSToDecimal(lat, latRef as string);
    const longitude = convertDMSToDecimal(lon, lonRef as string);

    return { latitude, longitude };
  } catch (error) {
    console.error('Error extracting EXIF data:', error);
    return { latitude: null, longitude: null };
  }
};

/**
 * Converts degrees, minutes, seconds to decimal degrees
 */
const convertDMSToDecimal = (dms: [number, number, number][], ref: string): number => {
  const degrees = dms[0][0] / dms[0][1];
  const minutes = dms[1][0] / dms[1][1];
  const seconds = dms[2][0] / dms[2][1];

  let decimal = degrees + minutes / 60 + seconds / 3600;

  if (ref === 'S' || ref === 'W') {
    decimal *= -1;
  }

  return decimal;
};

/**
 * Reads image file and extracts EXIF GPS data
 */
export const getGPSFromFile = (file: File): Promise<GPSCoordinates> => {
  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const arrayBuffer = event.target?.result as ArrayBuffer;
      const coordinates = extractGPSFromImage(arrayBuffer);
      resolve(coordinates);
    };

    reader.onerror = () => {
      console.error('Error reading file');
      resolve({ latitude: null, longitude: null });
    };

    reader.readAsArrayBuffer(file);
  });
};
