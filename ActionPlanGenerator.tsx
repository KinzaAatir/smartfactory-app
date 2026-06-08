/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  FileText, 
  Sparkles, 
  CheckSquare, 
  Wrench, 
  TrendingUp, 
  AlertTriangle, 
  Dumbbell, 
  Download, 
  Layers, 
  CheckCircle2, 
  PlusCircle, 
  Printer, 
  Lightbulb,
  Loader2
} from "lucide-react";
import { ActionPlan } from "../types";

interface ActionPlanGeneratorProps {
  onAddGeneratedPlan: (plan: ActionPlan) => void;
  savedPlans: ActionPlan[];
}

const COMMON_GOALS = [
  {
    goal: "Reduce Injection Defect Rate under 1.5%",
    challenges: "Machine heating nozzles are aging, floor workforce lacks high-precision sensor training, and ambient humidity impacts cooling cycles during afternoon shifts."
  },
  {
    goal: "Reduce Peak Electricity Costs by 25%",
    challenges: "Heavy smelting furnaces operate during high-tariff afternoon cycles. Cooling systems are always running at 100% load without automation."
  },
  {
    goal: "Optimize Monthly Cement Production Speed to 90k Tons",
    challenges: "Conveyor belts experience high frictional failure rates. Supply-chain delivery of raw aggregates from Ras Al Khaimah quarry is occasionally delayed."
  }
];

export default function ActionPlanGenerator({ onAddGeneratedPlan, savedPlans }: ActionPlanGeneratorProps) {
  const [goalInput, setGoalInput] = useState("");
  const [challengesInput, setChallengesInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<ActionPlan | null>(null);

  const fallbackActionPlan = (goal: string, challenges: string): ActionPlan => {
    const cleanGoal = goal.toLowerCase();
    
    if (cleanGoal.includes("defect") || cleanGoal.includes("injection") || cleanGoal.includes("precision")) {
      return {
        id: "mock-plan-defect",
        title: "Precision Defect Remediation Blueprint",
        problem: "Thermal variances in aged extrusion nozzles and localized humidity during summer peak hours degrade plastic mold integrity, elevating reject rates above acceptable baselines.",
        actions: [
          "Install computerized closed-loop thermocouple heater bands on Extrusion Line A.",
          "Establish high-precision computer vision cameras right after cooling rings for automated sorting.",
          "Shift critical precision molds to early morning cycles (04:00 - 10:00) to minimize summer ambient thermal expansions.",
          "Deliver micro-credential quality assurance training for floor supervisors in collaboration with MoIAT partners."
        ],
        resources: [
          "Precision Closed-Loop Thermocouples (12 Units) - 18,500 AED",
          "Automated Machine Vision Inspection Modules - 32,000 AED",
          "QA Trainer (Local Consultant Engagement) - 7,500 AED",
          "Cooling Chiller Compressor Valve Upgrades - 12,000 AED"
        ],
        benefits: [
          "Minimizes structural rejects by 55%, preventing scrap material wastage.",
          "Accelerates sorting throughput by 22% via instant vision inspection.",
          "Protects customer trust and secures local SME supplier tier ratings.",
          "Saves approximately 14,000 AED monthly in reclaimed pellet raw materials."
        ],
        risks: [
          "Calibration of machine vision algorithms requires initial downtime of 12 hours.",
          "Staff might overlook visual alerts; mitigated by installing loud physical flashing beacons."
        ],
        metrics: [
          "Target Defect Rate: < 1.3% (Current: 3.2%)",
          "Scrap Pellet Recovery Rate: > 92%",
          "Nozzle Heat Uniformity Index: 99.4%"
        ],
        createdAt: new Date().toLocaleDateString("en-AE")
      };
    } else if (cleanGoal.includes("electricity") || cleanGoal.includes("energy") || cleanGoal.includes("cost") || cleanGoal.includes("peak")) {
      return {
        id: "mock-plan-energy",
        title: "Industrial Utility Scale Efficiency Plan",
        problem: "Operation of inductive metal forge and baking ovens during the peak-tariff window (12:00 - 17:00) generates expensive demand surges and excessive utility overheads.",
        actions: [
          "Refit mechanical cooling fans with automatic variable speed drives (VSD) to trace real-time floor heat loads.",
          "Reschedule heavy kiln pre-heating steps to off-peak night cycles (22:00 - 06:00).",
          "Implement high-resolution localized smart sub-meters near heavy furnaces for granular load tracking.",
          "Integrate rooftop active cooling shade elements to lower ambient factory roof temperatures by 6°C."
        ],
        resources: [
          "Heavy Variable Speed Drives (4 Units) - 24,000 AED",
          "Granular Smart Utility Sub-meters - 11,500 AED",
          "Thermal Solar Roof Coating Material - 16,000 AED",
          "Smart PLC Scheduling Relays - 6,000 AED"
        ],
        benefits: [
          "Immediately avoids high-demand surcharge tier penalties (peak peak-pricing offset).",
          "Reduces direct factory kilowatt-hour (kWh) drain by an estimated 18.5%.",
          "Prepares facility for the UAE Green Industrialist tax waiver rating.",
          "Expected financial savings of 19,000 AED per month."
        ],
        risks: [
          "Night-shift rescheduled tasks require introducing a localized 10% shift premium allowance.",
          "VSD installations require a brief 6-hour power shutdown of the auxiliary line."
        ],
        metrics: [
          "Peak Load Offset Rate: > 35%",
          "Monthly Electricity Cost Reduction: 22%",
          "Overhead Power Efficiency Index: 94.2%"
        ],
        createdAt: new Date().toLocaleDateString("en-AE")
      };
    } else {
      // Default general plan
      return {
        id: "mock-plan-general",
        title: `Smart Factory Optimization: ${goal}`,
        problem: challenges || "Sub-optimal layout structures, mechanical conveyor friction, and unstructured manual scheduling limit local factory scalability and throughput.",
        actions: [
          "Perform automated pneumatic pipe and valve leak inspections to secure constant air compressor pressure metrics.",
          "Deploy smart IoT vibration beacons to conveyor motor bearings to introduce predictive maintenance steps.",
          "Transition production floor scheduling from analog dry-erase boards to localized digital tracking monitors.",
          "Partner with regional suppliers to pool raw material freight schedules, reducing shipping lead times."
        ],
        resources: [
          "Ultrasonic Leak Scanner Rental - 3,500 AED",
          "Smart IoT Vibration Accelerometers (8 Units) - 9,800 AED",
          "Industrial Grade Display Touchscreen - 5,200 AED",
          "Freight Cooperative Alignment Fees - 4,000 AED"
        ],
        benefits: [
          "Improves total monthly manufacturing throughput rate by 14.5%.",
          "Reduces unexpected conveyor belt motor failures by an estimated 80%.",
          "Decreases material storage inventory warehouse fees.",
          "Produces direct monthly operational cost relief of ~8,500 AED."
        ],
        risks: [
          "Vibration sensors require reliable WiFi signal on the production floor; mitigated by installing simple signal extenders.",
          "Staff learning curve with digital tablets; resolved using step-by-step physical visual posters."
        ],
        metrics: [
          "Total Production Output Variance: +12%",
          "Predictive Motor Alarm Accuracy: 95.0%",
          "Supplier Materials Lead Time Reduction: 2 days"
        ],
        createdAt: new Date().toLocaleDateString("en-AE")
      };
    }
  };

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalInput.trim()) return;

    setIsLoading(true);
    setIsDemoMode(false);

    try {
      const response = await fetch("/api/gemini/action-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal: goalInput, currentChallenges: challengesInput }),
      });

      if (!response.ok) {
        throw new Error("Local server was unable to retrieve schema response.");
      }

      const rawPlan = await response.json();
      
      const generatedPlan: ActionPlan = {
        id: `plan-${Date.now()}`,
        title: `MoIAT Optimized Plan: ${goalInput}`,
        problem: rawPlan.problem,
        actions: rawPlan.actions,
        resources: rawPlan.resources,
        benefits: rawPlan.benefits,
        risks: rawPlan.risks,
        metrics: rawPlan.metrics,
        createdAt: new Date().toLocaleDateString("en-AE")
      };

      setCurrentPlan(generatedPlan);
      onAddGeneratedPlan(generatedPlan);
    } catch (err) {
      console.warn("API Error, using fallback SmartFactory action plan logic:", err);
      // Run fallback
      setIsDemoMode(true);
      const fallbackPlan = fallbackActionPlan(goalInput, challengesInput);
      generatedGoalTracker(fallbackPlan);
    } finally {
      setIsLoading(false);
    }
  };

  const generatedGoalTracker = (fallbackPlan: ActionPlan) => {
    const freshPlan = {
      ...fallbackPlan,
      id: `plan-${Date.now()}`,
      title: `${goalInput.slice(0, 30)}... Optimization`
    };
    setCurrentPlan(freshPlan);
    onAddGeneratedPlan(freshPlan);
  };

  const handleApplyPreset = (goal: string, challenges: string) => {
    setGoalInput(goal);
    setChallengesInput(challenges);
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="action-plan-generator">
      
      {/* Input panel left column */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Plan Generator</h3>
              <p className="text-slate-500 text-xs">Formulate customized operational goals</p>
            </div>
          </div>

          {/* Quick presets */}
          <div className="space-y-2 mb-6" id="presets-container">
            <label className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block">
              UAE Industrial Goal Presets
            </label>
            <div className="grid grid-cols-1 gap-2">
              {COMMON_GOALS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(preset.goal, preset.challenges)}
                  className="text-left p-3 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-slate-100 hover:border-slate-200 text-slate-700 text-xs transition-colors"
                >
                  <span className="font-semibold text-emerald-800 block mb-1">Goal {idx + 1}</span>
                  <span className="line-clamp-2 leading-relaxed text-slate-600 font-normal">{preset.goal}</span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleGeneratePlan} className="space-y-4">
            <div className="space-y-1">
              <label className="text-slate-700 text-xs font-semibold block">
                What is your specific manufacturing goal?
              </label>
              <input
                type="text"
                required
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                placeholder="e.g., Reduce aluminum alloy rejects/defects below 2%"
                className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 focus:outline-hidden focus:border-emerald-600 transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-700 text-xs font-semibold block">
                Describe current floor challenges / constraints:
              </label>
              <textarea
                value={challengesInput}
                onChange={(e) => setChallengesInput(e.target.value)}
                placeholder="e.g., Aged heating nozzles, high peak-pricing billing cycles, conveyor speed variance, limited real-time monitoring devices..."
                className="w-full text-xs border border-slate-200 rounded-xl p-3 bg-slate-50 focus:outline-hidden focus:border-emerald-600 transition-colors min-h-[90px]"
              />
            </div>

            {isDemoMode && (
              <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100 text-[11px] text-indigo-800 flex gap-2">
                <Lightbulb className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span>Simulating offline blueprint logic. Generates direct step-by-step industrial structures without web delays.</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || !goalInput.trim()}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-white shadow-xs transition-all duration-200 flex items-center justify-center gap-2 ${
                !goalInput.trim() 
                  ? "bg-slate-300 text-slate-500 cursor-not-allowed" 
                  : "bg-emerald-700 hover:bg-emerald-800 hover:-translate-y-0.5 active:translate-y-0"
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Generating Industrial Blueprint...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  Generate Action Plan
                </>
              )}
            </button>
          </form>
        </div>

        {/* Saved plans mini registry */}
        {savedPlans.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 text-xs">
            <h4 className="font-bold text-slate-900 mb-3 block">Saved Blueprints Archive</h4>
            <div className="space-y-2 max-h-[170px] overflow-y-auto pr-1">
              {savedPlans.map((plan, index) => (
                <button
                  key={plan.id}
                  onClick={() => setCurrentPlan(plan)}
                  className={`w-full text-left p-2.5 rounded-lg border transition-colors flex items-center justify-between text-xs ${
                    currentPlan?.id === plan.id 
                      ? "bg-emerald-51/60 border-emerald-300 text-emerald-900 font-medium" 
                      : "bg-slate-50/70 border-slate-100 hover:bg-slate-50 hover:border-slate-200 text-slate-700"
                  }`}
                >
                  <span className="truncate pr-2 block">{plan.title}</span>
                  <span className="text-[10px] font-mono text-slate-400 shrink-0">{plan.createdAt}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Generated Blueprint output right panel */}
      <div className="lg:col-span-2 space-y-6">
        {currentPlan ? (
          <div className="bg-white rounded-2xl border border-slate-150 border-slate-200 shadow-sm p-8 space-y-8 print:border-none print:shadow-none" id="blueprint-paper">
            
            {/* Blueprint Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="space-y-1.5ClassName">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-emerald-800 bg-emerald-50 rounded-full border border-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  SmartFactory Advisory Board Approved
                </span>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-905 text-slate-900">
                  {currentPlan.title}
                </h2>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-430 text-slate-400 font-mono">
                  <span>ID: {currentPlan.id}</span>
                  <span>•</span>
                  <span>UAE Date: {currentPlan.createdAt}</span>
                  <span>•</span>
                  <span>Scope: Operational Startups</span>
                </div>
              </div>

              {/* Print Action */}
              <button
                type="button"
                onClick={triggerPrint}
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-slate-200 hover:border-slate-350 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 rounded-xl text-slate-700 text-xs font-medium transition-all duration-150 shrink-0 hover:shadow-2xs active:scale-98"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / Export
              </button>
            </div>

            {/* Problem Statement Card */}
            <div className="p-5 bg-slate-50/50 border border-slate-100 rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-slate-450 uppercase tracking-wider text-slate-400">
                1. Industrial Business Problem
              </h4>
              <p className="text-slate-800 text-sm leading-relaxed font-sans mt-1">
                {currentPlan.problem}
              </p>
            </div>

            {/* Dynamic Grid: Actions & Resources */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Actions List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-450 uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <CheckSquare className="w-4 h-4 text-emerald-600" />
                  2. Recommended Action Steps
                </h4>
                <div className="space-y-2.5">
                  {currentPlan.actions.map((act, idx) => (
                    <div key={idx} className="flex gap-2.5 text-xs text-slate-700 leading-relaxed font-sans">
                      <span className="w-5 h-5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resource Requirements & Costs */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-450 uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-indigo-600" />
                  3. Resources & AED Projections
                </h4>
                <div className="space-y-2.5">
                  {currentPlan.resources.map((res, idx) => (
                    <div key={idx} className="flex gap-2.5 text-xs text-slate-700 leading-relaxed font-sans">
                      <span className="text-emerald-600 font-bold shrink-0 mt-0.5">•</span>
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Dynamic Grid: Benefits & Risks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              
              {/* Strategic Benefits */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-450 uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  4. Expected Business Benefits
                </h4>
                <div className="space-y-2.5">
                  {currentPlan.benefits.map((ben, idx) => (
                    <div key={idx} className="flex gap-2.5 text-xs text-slate-700 leading-relaxed font-sans">
                      <span className="text-emerald-500 font-bold font-mono">✓</span>
                      <span>{ben}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Implementation Risks */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-450 uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  5. Project Implementation Risks
                </h4>
                <div className="space-y-2.5">
                  {currentPlan.risks.map((risk, idx) => (
                    <div key={idx} className="flex gap-2.5 text-xs text-slate-700 leading-relaxed font-sans">
                      <span className="text-amber-500 font-bold shrink-0 mt-0.5">⚠</span>
                      <span>{risk}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Success Metrics / KPIs banner */}
            <div className="p-5 bg-emerald-50/40 border border-emerald-100 rounded-xl space-y-3 pt-4 border-t border-emerald-100">
              <h4 className="text-xs font-bold text-slate-450 uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                6. Success Metrics & Performance Targets
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {currentPlan.metrics.map((m, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-lg border border-emerald-100 text-xs text-slate-700 text-center shadow-2xs font-medium">
                    {m}
                  </div>
                ))}
              </div>
            </div>

          </div>
        ) : (
          <div className="bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-16 text-center space-y-3">
            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 mx-auto">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-base">Industrial Action Blueprint Chamber</h3>
            <p className="text-slate-400 text-xs max-w-sm mx-auto leading-relaxed">
              Formulate a target goal in the generator panel or select one of our UAE regional templates to output structural, AED-backed optimization pathways.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
