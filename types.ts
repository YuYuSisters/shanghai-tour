
export interface TripDay {
  id: number;
  title: string;
  theme: string;
  description: string;
  imageUrl: string;
  activities: TripActivity[];
  stats?: {
    distance: string;
    steps: string;
    budget: string;
  };
}

export interface TripActivity {
  time: string;
  title: string;
  location?: string;
  description: string;
  duration: string;
  category: 'Transport' | 'Culture' | 'Shopping' | 'Food' | 'Stay' | 'Hotel' | 'Museum';
  imageUrl?: string;
  highlight?: boolean;
}

export interface ChecklistItem {
  id: string;
  category: string;
  title: string;
  description: string;
  completed: boolean;
  isEssential?: boolean;
  link?: string;
}
