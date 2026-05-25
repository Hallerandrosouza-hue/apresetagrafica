export interface Project {
  id: string;
  userId: string;
  name: string;
  vehicle: string;
  vehicleType: "Utility" | "Pickup" | "Sports Coupe" | "Van XL" | "Sedan";
  year: number;
  material: string;
  status: "draft" | "approved" | "exported";
  imageUrl: string;
  scale: number;
  opacity: number;
  rotation: number;
  artworkUrl: string | null;
  artworkName: string | null;
  updatedAt: number;
  createdAt: number;
}

export interface Material {
  id: string;
  name: string;
  type: string;
  colorHex: string;
  active: boolean;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
}
