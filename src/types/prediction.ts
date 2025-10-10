export interface ChurnInput {
  CreditScore: number;
  Geography: string;
  Gender: string;
  Age: number;
  Tenure: number;
  Balance: number;
  NumOfProducts: number;
  HasCrCard: boolean;
  IsActiveMember: boolean;
  EstimatedSalary: number;
}

export interface ChurnPrediction {
  probability: number;
  prediction: number;
  inputs: ChurnInput;
}
