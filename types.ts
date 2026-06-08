/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface ActionPlan {
  id: string;
  title: string;
  problem: string;
  actions: string[];
  resources: string[];
  benefits: string[];
  risks: string[];
  metrics: string[];
  createdAt: string;
}

export interface FactoryMetrics {
  productionVolume: number;
  defectRate: number; // in %
  energyCostAED: number; // in AED
  onTimeDeliveryRate: number; // in %
  estimatedSavingsAED: number; // in AED
  riskLevel: "Low" | "Medium" | "High";
  topRecommendations: string[];
}
