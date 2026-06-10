export interface CollegeStats {
  studentCount: number;
  graduationRate: number; // percentage
  medianSalary: number; // USD
  studentToFacultyRatio: string; // e.g. "11:1"
}

export interface College {
  id: string;
  name: string;
  location: string;
  type: 'Public' | 'Private';
  ranking: number;
  acceptanceRate: number; // percentage
  tuition: number; // USD per year
  rating: number; // out of 5
  imageUrl: string;
  description: string;
  featured: boolean;
  stats: CollegeStats;
  tags: string[];
}

export interface FilterOptions {
  searchQuery: string;
  maxTuition: number;
  minRating: number;
  location: string;
  type: 'All' | 'Public' | 'Private';
}
