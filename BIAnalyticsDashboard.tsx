/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  BarChart3, 
  Zap, 
  AlertTriangle, 
  TrendingUp, 
  Coins, 
  Clock, 
  FileText, 
  Sparkles, 
  RefreshCw, 
  Upload, 
  CheckCircle2,
  Trash2,
  Loader2
} from "lucide-react";
import { FactoryMetrics } from "../types";

interface BIAnalyticsDashboardProps {
  metrics: FactoryMetrics;
  onUpdateMetrics: (newMetrics: FactoryMetrics) => void;
  onAddRecommendation: (rec: string) => void;
}

// UAE Factory presets for easy discovery
const FACTORY_PRESETS = [
  {
    name: "Al Ain EcoPlastics (Optimized)",
    text: "Operational audit report for Al Ain EcoPlastics: monthly output increased to 64,500 injection units. Defects dropped significantly to 1.1% due to sensor calibration. Monthly energy costs stabilized at 29,800 AED using solar shifting. Dispatch team reported an excellent 98.4% on-time delivery rate. Calculated utility savings of 12,500 AED this cycle.",
    label: "Optimized Performance"
  },
  {
    name: "Mussafah Metal Fabricators (Critical)",
    text: "Mussafah Heavy Forging Plant 4: Production volume slowed down to 32,000 steel girders due to conveyor gear fatigue. Defect rate spiked to 6.8% with weld cracks and dimension anomalies. Monthly gas and electricity bill soared to 74,500 AED. Late raw inputs pushed our on-time delivery down to 76.5%. Current scrap waste is causing zero savings, placing us at critical operational risk.",
    label: "Elevated Risk"
  },
  {
    name: "Jebel Ali Agro Foods (Balanced)",
    text: "Audit of Jebel Ali automated food packaging assembly: consistent production volume of 49,000 boxes. Minor defect rate identified on labeling nozzles at 2.7%. Local air compressor leaks resulted in high energy utilities of 41,200 AED. Logistics successfully loaded and delivered shipments at a standard 91.5% on-time target. Estimates suggest 5,200 AED could be saved through quick compressor tube repair.",
    label: "Moderate State"
  }
];

export default function BIAnalyticsDashboard({ 
  metrics, 
  onUpdateMetrics,
  onAddRecommendation 
}: BIAnalyticsDashboardProps) {
  const [dataInput, setDataInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [lastAnalysisSummary, setLastAnalysisSummary] = useState<string>(
    "Factory intelligence dashboard initialized. Paste manufacturing logs or select a UAE factory preset above to view real-time operations, energy breakdowns, and agent-driven recommendations."
  );

  // Fallback simulator if the Gemini key is not configured yet
  const runFallbackSimulation = (text: string) => {
    setIsLoading(true);
    setTimeout(() => {
      let simulatedMetrics: FactoryMetrics = { ...metrics };
      let summary = "";
      let recs: string[] = [];

      if (text.includes("Al Ain") || text.toLowerCase().includes("optimized") || text.toLowerCase().includes("plastics")) {
        simulatedMetrics = {
          productionVolume: 64500,
          defectRate: 1.1,
          energyCostAED: 29800,
          onTimeDeliveryRate: 98.4,
          estimatedSavingsAED: 12500,
          riskLevel: "Low",
          topRecommendations: []
        };
        summary = "Operational overview for Al Ain EcoPlastics indicates outstanding structural efficiency. Calibrations have pushed quality yields above 98%, and integration of solar energy shifts has successfully mitigated peak grid tariff pricing. Highly supportive of UAE MoIAT Operation 300bn guidelines.";
        recs = [
          "Deploy AI sensor models to secondary lines to duplicate the Al Ain 1.1% defect benchmark.",
          "Expand solar storage batteries to capture Abu Dhabi's lowest off-peak generation rates.",
          "Secure the 'Make it in the Emirates' quality gold certification to unlock capital subsidies.",
          "Automate preventative scheduled maintenance for the primary plastic extruder valves."
        ];
      } else if (text.includes("Mussafah") || text.toLowerCase().includes("critical") || text.toLowerCase().includes("metal")) {
        simulatedMetrics = {
          productionVolume: 32000,
          defectRate: 6.8,
          energyCostAED: 74500,
          onTimeDeliveryRate: 76.5,
          estimatedSavingsAED: 0,
          riskLevel: "High",
          topRecommendations: []
        };
        summary = "Mussafah Heavy Forging Plant 4 presents acute operational strain. Spiked material defects (6.8%) and sub-optimal furnace schedules have caused energy consumption to swell by 55%, risking profitability. Immediate intervention is required to recover supply-chain logistics and avoid supplier penalties.";
        recs = [
          "Urgent scheduling of extruder conveyor thermal realignment to mitigate structural steel stress cracks.",
          "Implement instant power metering on inductive metallurgical furnaces to identify peak voltage spikes.",
          "Initiate root cause analysis with raw steel suppliers regarding carbon composition consistency.",
          "Restructure shift handovers to prioritize localized on-time loading and routing optimization."
        ];
      } else {
        // Standard parse estimations based on keywords or random
        const customVolume = text.match(/(\d{2,3})[,\s]?(\d{3})/g) 
          ? parseInt(text.match(/(\d{2,3})[,\s]?(\d{3})/g)![0].replace(/[\s,]/g, "")) 
          : 51000;
        const customDefect = text.match(/(\d+\.?\d*)\s*%/g)
          ? parseFloat(text.match(/(\d+\.?\d*)\s*%/g)![0].replace("%", ""))
          : 2.3;
        
        simulatedMetrics = {
          productionVolume: customVolume > 100000 ? 51000 : customVolume,
          defectRate: customDefect > 15 ? 2.5 : customDefect,
          energyCostAED: text.toLowerCase().includes("energy") || text.toLowerCase().includes("aed") 
            ? Math.floor(Math.random() * (45000 - 33000) + 33000) 
            : 39500,
          onTimeDeliveryRate: text.toLowerCase().includes("on-time") || text.toLowerCase().includes("delivery")
            ? parseFloat((Math.random() * (97 - 88) + 88).toFixed(1))
            : 93.4,
          estimatedSavingsAED: Math.floor(Math.random() * (9000 - 4000) + 4000),
          riskLevel: customDefect > 4.5 ? "High" : (customDefect > 2.5 ? "Medium" : "Low"),
          topRecommendations: []
        };

        summary = `Extracted user factory logs. The analytics system identifies active monthly output at ${simulatedMetrics.productionVolume} items alongside a stabilized ${simulatedMetrics.defectRate}% quality defect benchmark. System modeling predicts actionable energy cost targets are achievable within local manufacturing bounds.`;
        recs = [
          "Deploy machine vision scanners onto the primary packing lines to identify micro-anomalies early.",
          "Upgrade pneumatic hoses to eliminate ambient industrial compressor pressure leaks.",
          "Introduce a visual digital twin dashboard to provide real-time conveyor speed monitoring.",
          "Collaborate with local technical training hubs in UAE to upskill floor crew on smart-meters."
        ];
      }

      onUpdateMetrics({
        ...simulatedMetrics,
        topRecommendations: recs
      });
      setLastAnalysisSummary(summary);
      setErrorStatus(null);
      setIsLoading(false);
    }, 1200);
  };

  const handleAnalyzeData = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dataInput.trim()) return;

    setIsLoading(true);
    setErrorStatus(null);

    try {
      // Call server backend
      const response = await fetch("/api/gemini/analyze-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawData: dataInput, currentMetrics: metrics }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Server analytical suite returned an error.");
      }

      const result = await response.json();
      
      // Update store
      onUpdateMetrics({
        productionVolume: result.metrics.productionVolume,
        defectRate: result.metrics.defectRate,
        energyCostAED: result.metrics.energyCostAED,
        onTimeDeliveryRate: result.metrics.onTimeDeliveryRate,
        estimatedSavingsAED: result.metrics.estimatedSavingsAED,
        riskLevel: result.metrics.riskLevel,
        topRecommendations: result.recommendations,
      });

      setLastAnalysisSummary(result.summaryFindings);
      setIsDemoMode(false);
    } catch (err: any) {
      console.warn("API Error, launching offline SmartFactory intelligence logic:", err.message);
      // Execute smart simulation automatically to secure a healthy user experience
      setIsDemoMode(true);
      runFallbackSimulation(dataInput);
    }
  };

  const selectPreset = (text: string) => {
    setDataInput(text);
  };

  const clearInput = () => {
    setDataInput("");
    setErrorStatus(null);
  };

  return (
    <div className="space-y-8" id="bi-analytics-dashboard">
      
      {/* UAE Operational Dashboard Top Row Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6" id="metrics-card-grid">
        
        {/* Metric 1: Monthly Production */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between col-span-1 mb-2">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Production Output</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-3">
            <span className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
              {metrics.productionVolume.toLocaleString()}
            </span>
            <span className="text-slate-400 text-xs">units</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5" id="prod-sparkline">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-emerald-600 text-xs font-medium">+4.2% vs baseline</span>
          </div>
          {/* Dashboard Mini Trend */}
          <div className="w-full h-8 mt-3 flex items-end gap-1">
            <div className="h-1/3 w-full bg-slate-100 rounded-xs"></div>
            <div className="h-1/2 w-full bg-slate-100 rounded-xs"></div>
            <div className="h-2/3 w-full bg-indigo-250 bg-indigo-100 rounded-xs"></div>
            <div className="h-4/5 w-full bg-indigo-250 bg-indigo-300 rounded-xs"></div>
            <div className="h-full w-full bg-indigo-600 rounded-xs"></div>
          </div>
        </div>

        {/* Metric 2: Defect Rate */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Defect Rate</span>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${metrics.defectRate > 4.0 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-3">
            <span className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
              {metrics.defectRate}%
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${metrics.defectRate > 4.0 ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}`}>
              {metrics.defectRate > 4.0 ? 'Slightly Elevated' : 'Optimal Zone'}
            </span>
          </div>
          {/* Simple Quality Progress Indicator */}
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-4">
            <div 
              className={`h-1.5 rounded-full transition-all duration-500 ${metrics.defectRate > 4.0 ? 'bg-rose-500' : 'bg-emerald-500'}`}
              style={{ width: `${Math.min(100, (metrics.defectRate / 8) * 100)}%` }}
            />
          </div>
        </div>

        {/* Metric 3: Energy Cost */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Utility Power</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-3">
            <span className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
              {metrics.energyCostAED.toLocaleString()}
            </span>
            <span className="text-slate-500 text-xs font-medium">AED</span>
          </div>
          <div className="mt-2 flex items-center gap-1">
            <span className="text-slate-400 text-xs">Peak optimization rate</span>
          </div>
          {/* Simple utility gauge */}
          <div className="w-full h-8 mt-3 flex items-end gap-1">
            <div className="h-4/5 w-full bg-slate-100 rounded-xs"></div>
            <div className="h-3/4 w-full bg-slate-100 rounded-xs"></div>
            <div className="h-2/3 w-full bg-amber-200 rounded-xs"></div>
            <div className="h-1/2 w-full bg-amber-500 rounded-xs"></div>
            <div className="h-1/3 w-full bg-emerald-500 rounded-xs"></div>
          </div>
        </div>

        {/* Metric 4: On-Time Delivery */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">On-Time Dispatch</span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-3">
            <span className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
              {metrics.onTimeDeliveryRate}%
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${metrics.onTimeDeliveryRate >= 95 ? 'bg-emerald-500' : 'bg-amber-400'}`} />
            <span className="text-slate-500 text-xs">Target baseline: 95.0%</span>
          </div>
          {/* Target marker progress */}
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-4">
            <div 
              className="bg-sky-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${metrics.onTimeDeliveryRate}%` }}
            />
          </div>
        </div>

        {/* Metric 5: Estimated Saving */}
        <div className="bg-emerald-50 text-emerald-950 rounded-2xl border border-emerald-100 shadow-xs p-5 hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-emerald-800 text-xs font-semibold uppercase tracking-wider">Estimated Savings</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-3">
            <span className="text-2xl font-bold text-emerald-900 font-mono tracking-tight">
              +{metrics.estimatedSavingsAED.toLocaleString()}
            </span>
            <span className="text-emerald-800 text-xs font-medium">AED/mo</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="text-emerald-700 text-xs">Derived from AI savings</span>
          </div>
          {/* Standard graphic savings bar */}
          <div className="w-full bg-emerald-200/50 rounded-full h-1.5 mt-4">
            <div className="bg-emerald-600 h-1.5 rounded-full w-3/4" />
          </div>
        </div>

        {/* Metric 6: Operational Risk */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 hover:shadow-md transition-all duration-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Operational Risk</span>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              metrics.riskLevel === "High" ? "bg-rose-50 text-rose-600 animate-pulse" :
              metrics.riskLevel === "Medium" ? "bg-amber-50 text-amber-600" :
              "bg-emerald-50 text-emerald-600"
            }`}>
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className={`text-2xl font-bold uppercase tracking-tight ${
              metrics.riskLevel === "High" ? "text-rose-650 text-rose-600" :
              metrics.riskLevel === "Medium" ? "text-amber-500" :
              "text-emerald-600"
            }`}>
              {metrics.riskLevel}
            </span>
          </div>
          <div className="mt-2">
            <span className="text-slate-400 text-xs">Risk scoring index</span>
          </div>
          {/* Quick status bar */}
          <div className="grid grid-cols-3 gap-1 mt-4">
            <div className={`h-1.5 rounded-xs ${metrics.riskLevel ? "bg-emerald-500" : "bg-slate-100"}`}></div>
            <div className={`h-1.5 rounded-xs ${
              metrics.riskLevel === "Medium" || metrics.riskLevel === "High" ? "bg-amber-400" : "bg-slate-100"
            }`}></div>
            <div className={`h-1.5 rounded-xs ${metrics.riskLevel === "High" ? "bg-rose-500" : "bg-slate-100"}`}></div>
          </div>
        </div>

      </div>

      {/* UAE Data Evaluator Form & Results Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Ingestion & Pasting Panel */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Upload className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">Ingest Factory Reports</h3>
                <p className="text-slate-500 text-xs">Pasted text, status updates, or raw parameters</p>
              </div>
            </div>

            {/* Ready Discovery Presets */}
            <div className="space-y-2">
              <label className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
                Quick Test Templates
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {FACTORY_PRESETS.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectPreset(p.text)}
                    className={`text-left p-2.5 rounded-xl text-xs border transition-all duration-200 ${
                      dataInput === p.text 
                        ? "border-emerald-650 bg-emerald-50/70 border-emerald-500 text-slate-900 font-medium" 
                        : "border-slate-100 bg-slate-50 hover:bg-slate-100 hover:border-slate-200 text-slate-600"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="truncate block font-semibold text-slate-800">{p.name}</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white border border-slate-200 italic scale-90 shrink-0">
                        {p.label}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleAnalyzeData} className="space-y-3 pt-2">
              <div className="relative">
                <textarea
                  value={dataInput}
                  onChange={(e) => setDataInput(e.target.value)}
                  placeholder="Paste mechanical metrics, electricity notes, DEWA statements, or scrap inventory logs here (e.g. 'extruders logged 48,000 yards, defect rate spiked to 4.2% around gas furnaces, power cost was 44,000 AED...')"
                  className="w-full text-xs font-sans text-slate-800 border border-slate-200 rounded-xl p-3 min-h-[140px] focus:outline-hidden focus:border-emerald-600 transition-colors placeholder:text-slate-400"
                />
                {dataInput && (
                  <button
                    type="button"
                    onClick={clearInput}
                    className="absolute right-2.5 bottom-2.5 text-slate-400 hover:text-rose-600 p-1 rounded-md transition-colors"
                    title="Clear area"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {isDemoMode && (
                <div className="p-2.5 bg-amber-50 rounded-lg border border-amber-100 text-[11px] text-amber-800 flex gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Demo Mode active. Simulated factory metrics are processed instantly!</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading || !dataInput.trim()}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-medium text-white shadow-xs transition-all duration-200 flex items-center justify-center gap-2 ${
                  !dataInput.trim() 
                    ? "bg-slate-300 text-slate-500 cursor-not-allowed" 
                    : "bg-emerald-700 hover:bg-emerald-800 active:scale-98"
                }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Analyzing Factory Data...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Analyze Factory Data
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-4">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 italic">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>MoIAT aligned smart evaluations</span>
            </div>
          </div>
        </div>

        {/* Dynamic Evaluations Summary Findings */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center">
                  <FileText className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Analytical Assessment</h3>
                  <p className="text-slate-500 text-xs">Operational findings and intelligence diagnostics</p>
                </div>
              </div>
              <div className="text-xs font-mono px-2 py-0.5 rounded-sm bg-slate-100 text-slate-600 border border-slate-250 border-slate-200">
                MoIAT Code #AE-300B
              </div>
            </div>

            {/* Findings Text Box */}
            <div className="p-4 bg-slate-50/70 border border-slate-100 rounded-xl leading-relaxed text-slate-700 text-xs">
              {lastAnalysisSummary}
            </div>

            {/* Dynamic Recommendations list parsed */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Industrial Action Recommendations
              </h4>
              {metrics.topRecommendations && metrics.topRecommendations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="dash-recs-grid">
                  {metrics.topRecommendations.map((rec, index) => (
                    <div 
                      key={index} 
                      className="p-3 bg-white border border-slate-100 rounded-xl shadow-2xs hover:border-indigo-100 hover:shadow-2xs transition-all duration-200 flex items-start gap-2.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-slate-700 text-xs font-medium leading-relaxed">{rec}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400 text-xs italic">
                  No custom audit suggestions. Provide raw factory data and click "Analyze Factory Data" to generate.
                </p>
              )}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center text-xs text-slate-400">
            <span>Evaluated via SmartFactory UAE AI</span>
            <span className="font-mono text-[10px]">Reference: MOIAT-DIGITAL-TWIN-v4</span>
          </div>
        </div>

      </div>

    </div>
  );
}
