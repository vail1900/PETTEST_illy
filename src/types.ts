export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: 'male' | 'female';
  weight?: string;
  vaccinated?: boolean;
  location: string;
  distance: string;
  image: string;
  description?: string;
  personality?: string;
  health?: string;
  status: 'waiting' | 'new' | 'adopted';
}

export interface Rescuer {
  name: string;
  role: string;
  distance: string;
  avatar: string;
}

export type Screen = 'home' | 'detail' | 'progress';
