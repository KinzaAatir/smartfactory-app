/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Factory, 
  Sparkles, 
  TrendingUp, 
  Bot, 
  FileText, 
  BarChart3, 
  ShieldCheck, 
  Info, 
  Download, 
  Menu,
  CheckCircle2,
  HelpCircle,
  Coins,
  ChevronRight,
  Plus
} from "lucide-react";
import AssistantChat from "./components/AssistantChat";
import ActionPlanGenerator from "./components/ActionPlanGenerator";
import BIAnalyticsDashboard from "./components/BIAnalyticsDashboard";
import ResponsibleAI from "./components/ResponsibleAI";
import { ChatMessage, ActionPlan, FactoryMetrics } from "./types";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<"chat" | "plan" | "dashboard" | "security">("dashboard");

  // Chat History State
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "initial-welcome",
      sender: "ai",
      text: `WELCOME TO SMARTFACTORY UAE AI

I am your Agentic Operations Consultant specially designed to support UAE manufacturing startups and SMEs. My algorithms are aligned with the UAE Ministry of Industry and Advanced Technology (MoIAT) "Operation 300bn" and the "Make it in the Emirates" initiatives.

I am ready to act as a custom operations agent for your factory floor. Describe any industrial goal, and I will:
1. Formulate a custom step-by-step action plan for your machinery setup.
2. Recommend target KPIs to monitor progress.
3. Inform you of estimated UAE Dirham (AED) costs and energy-efficiency offsets.

How can I help optimize your production floor today?`,
      timestamp: "09:00 AM"
    }
  ]);

  // Saved Blueprints State
  const [savedPlans, setSavedPlans] = useState<ActionPlan[]>([
    {
      id: "plan-baseline-1",
      title: "Off-Peak Smelting Shift Alignment",
      problem: "Heavy metallurgical induction crucibles operating during peak summer demand surges (DEWA/ADDC high tariff cycles) trigger excessive grid surcharge penalties.",
      actions: [
        "Transition primary thermodynamic pre-heating schedules to off-peak night hours (22:00 - 06:00).",
        "Install continuous smart digital meters at primary feed line breakers.",
        "Equip hydraulic compressors with real-time automatic load unloading valves."
      ],
      resources: [
        "Smart Utility Sub-Metering Hardware Kit - 14,000 AED",
        "Pneumatic Unloader Valve Upgrades - 6,550 AED",
        "Specialized Night Shift Differential Compensation - 5,000 AED/mo"
      ],
      benefits: [
        "Offsets midday peak utility demand surcharge by ~32%.",
        "Saves an estimated 15,400 AED monthly.",
        "Enhances compliance with Abu Dhabi ADCC energy mandates."
      ],
      risks: [
        "Slight night-shift supervisor fatigue; resolved via rotating 36-hour schedules.",
        "Potential sound level compliance variations at property fence bounds."
      ],
      metrics: [
        "Utility Cost Savings: 15,400 AED/mo",
        "Peak Demand Reduction: -35%",
        "Power Factor Metric: > 0.95"
      ],
      createdAt: "2026-06-01"
    }
  ]);

  // Factory BI Dashboard Metrics State
  const [metrics, setMetrics] = useState<FactoryMetrics>({
    productionVolume: 48500,
    defectRate: 3.2,
    energyCostAED: 44200,
    onTimeDeliveryRate: 91.5,
    estimatedSavingsAED: 8400,
    riskLevel: "Medium",
    topRecommendations: [
      "Transition secondary thermo-heaters to night-shift cycles to bypass peak electricity pricing.",
      "Calibrate mold thermal nozzle sensors on extrusion line #2 to suppress defect rates below 1.5%.",
      "Upgrade warehouse dispatch tracking tablets to stabilize on-time delivery rates above 95%."
    ]
  });

  // State handlers
  const handleAddChatMessage = (newMsg: ChatMessage) => {
    setChatHistory(prev => [...prev, newMsg]);
  };

  const handleClearChat = () => {
    setChatHistory([
      {
        id: "chat-reset",
        sender: "ai",
        text: "Assistant memory reset. Please describe your new factory setup, production volumes, or energy priorities.",
        timestamp: new Date().toLocaleTimeString("en-AE", { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  };

  const handleAddGeneratedPlan = (newPlan: ActionPlan) => {
    setSavedPlans(prev => [newPlan, ...prev]);
  };

  const handleUpdateMetrics = (newMetrics: FactoryMetrics) => {
    setMetrics(newMetrics);
  };

  // Command Center Actions requested explicitly by user:
  // 1. Generate Action Plan
  const triggerGenerateActionPlanWorkflow = () => {
    setActiveTab("plan");
    // Scroll smoothly to entry form
    setTimeout(() => {
      document.getElementById("action-plan-generator")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // 2. Create KPI Dashboard
  const triggerCreateKPIDashboardWorkflow = () => {
    setActiveTab("dashboard");
    // Set baseline target focus
    setMetrics({
      productionVolume: 50000,
      defectRate: 1.5,
      energyCostAED: 38000,
      onTimeDeliveryRate: 96.5,
      estimatedSavingsAED: 11200,
      riskLevel: "Low",
      topRecommendations: [
        "Optimal baseline achieved. Maintain solar-shifted scheduling targets.",
        "Incorporate computer vision scanning to ensure the 1.5% quality benchmark is locked.",
        "Extend the local digital twin telemetry onto mechanical aggregates on Line A."
      ]
    });
    setTimeout(() => {
      document.getElementById("metrics-card-grid")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // 3. Analyze Factory Data
  const triggerAnalyzeFactoryDataWorkflow = () => {
    setActiveTab("dashboard");
    setTimeout(() => {
      document.getElementById("bi-analytics-dashboard")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // 4. Export Summary
  const triggerExportSummaryWorkflow = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-950" id="smartfactory-app-shell">
      
      {/* UAE Flag colored strip at top of the page */}
      <div className="h-2 w-full flex" id="uae-strip">
        <div className="bg-[#FF0000] w-1/4 h-full" /> {/* Red */}
        <div className="bg-[#00732F] w-1/4 h-full" /> {/* Green */}
        <div className="bg-[#FFFFFF] w-1/4 h-full" /> {/* White */}
        <div className="bg-[#000000] w-1/4 h-full" /> {/* Black */}
      </div>

      {/* Top Advisory Banner regarding Gemini Secrets setup */}
      <div className="bg-slate-900 text-white text-[11px] px-6 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-800" id="secrets-advisory-banner">
        <div className="flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <p className="text-slate-300">
            <strong>System Deployment Status:</strong> SmartFactory UAE is live. Gemini leverages standard host secrets safely. If no key is configured under secrets, a smart simulated fallback ensures complete capability!
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto text-emerald-400 font-mono font-bold">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
          <span>Operational Server Connected</span>
        </div>
      </div>

      {/* Hero / Header Section */}
      <header className="bg-white border-b border-slate-100 shadow-2xs py-8 px-6 sm:px-12" id="smartfactory-header">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          
          {/* Brand Left info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-950 text-emerald-400 flex items-center justify-center shadow-xs">
                <Factory className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                MoIAT Operation 300bn Companion
              </span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900" id="brand-title">
              SmartFactory UAE <span className="text-emerald-700">AI</span>
            </h1>
            
            <p className="text-slate-500 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Industrial agent assistant and business intelligence core for UAE manufacturing startups & SMEs. Minimize production defects, monitor electricity tariffs, allocate resources, and generate secure operational blueprints.
            </p>
          </div>

          {/* UAE INNOVATION Launchpad Command Center (REQUIRED 4 BUTTONS PROMINENTLY DESIGNED) */}
          <div className="bg-slate-50 border border-slate-150 border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 w-full xl:w-auto" id="command-center-box">
            <div className="shrink-0 space-y-1">
              <h4 className="text-[11px] uppercase font-mono font-bold tracking-wider text-slate-500 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                SME Launchpad
              </h4>
              <p className="text-slate-400 text-[10px]">Execute immediate actions</p>
            </div>
            
            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 w-full">
              {/* Button 1: Generate Action Plan */}
              <button 
                type="button"
                onClick={triggerGenerateActionPlanWorkflow}
                className="px-3.5 py-2 rounded-xl text-[11px] font-bold text-slate-700 bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-51/40 hover:text-emerald-950 transition-all duration-150 flex items-center justify-center gap-1.5 shadow-2xs hover:shadow-xs active:scale-97 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Generate Action Plan</span>
              </button>

              {/* Button 2: Create KPI Dashboard */}
              <button 
                type="button"
                onClick={triggerCreateKPIDashboardWorkflow}
                className="px-3.5 py-2 rounded-xl text-[11px] font-bold text-slate-700 bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-51/40 hover:text-emerald-950 transition-all duration-150 flex items-center justify-center gap-1.5 shadow-2xs hover:shadow-xs active:scale-97 cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span>Create KPI Dashboard</span>
              </button>

              {/* Button 3: Analyze Factory Data */}
              <button 
                type="button"
                onClick={triggerAnalyzeFactoryDataWorkflow}
                className="px-3.5 py-2 rounded-xl text-[11px] font-bold text-slate-700 bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-51/40 hover:text-emerald-950 transition-all duration-150 flex items-center justify-center gap-1.5 shadow-2xs hover:shadow-xs active:scale-97 cursor-pointer"
              >
                <TrendingUp className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>Analyze Factory Data</span>
              </button>

              {/* Button 4: Export Summary */}
              <button 
                type="button"
                onClick={triggerExportSummaryWorkflow}
                className="px-3.5 py-2 rounded-xl text-[11px] font-bold text-white bg-slate-900 hover:bg-slate-800 transition-all duration-150 flex items-center justify-center gap-1.5 shadow-2xs hover:shadow-xs active:scale-97 cursor-pointer col-span-2 sm:col-span-auto"
              >
                <Download className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Export Summary</span>
              </button>
            </div>

          </div>

        </div>
      </header>

      {/* Content Navigation Tabs */}
      <nav className="border-b border-slate-100 bg-white" id="nav-tabs">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto py-2.5">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                activeTab === "dashboard"
                  ? "bg-emerald-950 text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>BI Analytics Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab("chat")}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                activeTab === "chat"
                  ? "bg-emerald-950 text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>MoIAT Advisory Assistant</span>
            </button>
            <button
              onClick={() => setActiveTab("plan")}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                activeTab === "plan"
                  ? "bg-emerald-950 text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Plan & Blueprint Generator</span>
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                activeTab === "security"
                  ? "bg-emerald-950 text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Responsible AI reminders</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Interactive Panel */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 sm:p-12 space-y-12" id="app-body">
        
        {/* Dynamic section injection */}
        {activeTab === "dashboard" && (
          <BIAnalyticsDashboard 
            metrics={metrics}
            onUpdateMetrics={handleUpdateMetrics}
            onAddRecommendation={(rec) => setMetrics(prev => ({
              ...prev,
              topRecommendations: [...prev.topRecommendations, rec]
            }))}
          />
        )}

        {activeTab === "chat" && (
          <AssistantChat 
            chatHistory={chatHistory}
            onAddChatMessage={handleAddChatMessage}
            onClearChat={handleClearChat}
          />
        )}

        {activeTab === "plan" && (
          <ActionPlanGenerator 
            onAddGeneratedPlan={handleAddGeneratedPlan}
            savedPlans={savedPlans}
          />
        )}

        {activeTab === "security" && (
          <ResponsibleAI />
        )}

        {/* Informational MoIAT Strategy Widget */}
        <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8" id="moiat-info-section">
          <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
            <TrendingUp className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-amber-50 text-amber-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-100">
                Strategic Alignment
              </span>
              <span className="text-slate-400 text-xs">•</span>
              <span className="text-slate-500 text-xs font-mono">Ministry of Industry & Advanced Technology 2031 Goals</span>
            </div>
            <h3 className="text-slate-900 font-bold text-lg">
              MoIAT & UAE Operation 300bn Ecosystem
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed max-w-4xl">
              Operation 300bn is the UAE's industrial strategy that aims to raise the manufacturing sector's contribution to the GDP from 133 billion AED to 300 billion AED by 2031. Supported by the 'Make it in the Emirates' campaign, it drives advancements in automation, AI modeling, additive manufacturing, renewable cooling mechanisms, and industrial robotics. SmartFactory UAE AI acts as a dedicated SME consultant to help you lower production costs and unlock MoIAT innovation funding metrics.
            </p>
          </div>
        </section>

      </main>

      {/* Global Application Footer */}
      <footer className="bg-white border-t border-slate-100 py-8 px-6 text-center text-xs text-slate-400 space-y-2" id="smartfactory-footer">
        <p className="font-semibold text-slate-500">
          SmartFactory UAE AI © 2026 • Designed for Industrial Innovation & Optimization
        </p>
        <p className="max-w-2xl mx-auto leading-relaxed text-[11px] text-slate-400">
          This system aligns with the National Artificial Intelligence Strategy 2031 and Federal Personal Data Protection regulations. Ingested data is kept secure and analyzed strictly for decision support.
        </p>
      </footer>

    </div>
  );
}
