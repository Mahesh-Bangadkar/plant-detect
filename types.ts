
export interface PlantInfo {
  name: string;
  scientificName: string;
  category: 'Plant' | 'Tree' | 'Herb' | 'Unknown';
  description: string;
  uses: string[];
}

export interface CaptureData {
  imageUri: string;
  latitude: number | null;
  longitude: number | null;
  analysis: PlantInfo | null;
  timestamp: number;
}

export enum AppState {
  HOME = 'HOME',
  CAMERA = 'CAMERA',
  UPLOAD = 'UPLOAD',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT'
}
