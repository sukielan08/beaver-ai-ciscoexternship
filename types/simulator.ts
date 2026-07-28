export interface SimulationRequest {
  tempF: number;
  footTraffic: number;
  competitorPrice: number;
  subsidyAmount: number;
  basePrice: number;
}

export interface HourlyData {
  hour: number;
  unitsSold: number;
  budgetSpent: number;
  marginSaved: number;
}

export interface SimulationResponse {
  data: HourlyData[];
  totalROI: number;
  insightText: string;
  stockClearedPercent: number;
}
