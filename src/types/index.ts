export type User = {
  id: number;
  fullName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

export type AuthResponse = { user: User; accessToken: string };

export type WasteRequest = {
  id: number;
  wasteType: 'plastic' | 'paper' | 'glass' | 'organic' | 'e-waste' | 'other';
  estimatedWeight: number | string;
  preferredPickupDate: string;
  pickupAddress: string;
  additionalNotes?: string | null;
  createdAt: string;
  updatedAt: string;
};