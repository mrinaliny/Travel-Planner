
export enum TravelMode {
  FLIGHT = 'FLIGHT',
  TRAIN = 'TRAIN',
  BUS = 'BUS',
  CAR = 'CAR',
  ANY = 'ANY'
}

export interface RouteOption {
  mode: TravelMode;
  duration: string;
  estimatedCost: number;
  description: string;
  pros: string[];
  cons: string[];
}

export interface ExpenseItem {
  category: string;
  amount: number;
  details: string;
}

export interface ItineraryItem {
  timeSlot: string;
  activity: string;
  locationName: string;
  description: string;
}

export interface DailyPlan {
  day: number;
  title: string;
  activities: ItineraryItem[];
}

export interface TransitStep {
  instruction: string;
  type: string;
  location: string;
}

export interface TravelPlan {
  origin: string;
  destination: string;
  numberOfPeople: number;
  estimatedTotalBudget: number;
  routes: RouteOption[];
  expenses: ExpenseItem[];
  itinerary: DailyPlan[];
  transitGuide: TransitStep[];
  summary: string;
  groundingLinks?: Array<{
    title: string;
    uri: string;
  }>;
}

export interface PlannerInput {
  origin: string;
  destination: string;
  durationDays: number;
  numberOfPeople: number;
  preferredMode: TravelMode;
  preferences: string;
}
