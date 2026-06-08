/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { 
  Bot, 
  Send, 
  Sparkles, 
  HelpCircle, 
  ChevronRight, 
  RefreshCw, 
  Maximize2,
  Trash2,
  CheckCircle2,
  ListRestart,
  Loader2
} from "lucide-react";
import { ChatMessage } from "../types";

interface AssistantChatProps {
  chatHistory: ChatMessage[];
  onAddChatMessage: (msg: ChatMessage) => void;
  onClearChat: () => void;
}

const QUICK_PROMPTS = [
  "How can I reduce injection molding micro-defects?",
  "Recommend smart energy sensors for DEWA tariff shifting",
  "Design a step-by-step monthly production plan",
  "How does MoIAT Support local SME factories?"
];

// Helper to sanitize and cleanse any incoming or fallback text of raw markdown, LaTeX symbols, and raw headers
function sanitizeMessageText(text: string): string {
  if (!text) return "";
  let clean = text;

  // 1. Remove raw markdown headers, converting them into clean plain uppercase section titles
  clean = clean.split("\n").map(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith("#")) {
      return trimmed.replace(/^#+\s*/, "").toUpperCase();
    }
    return line;
  }).join("\n");

  // 2. Remove double asterisks (bolds), underscores (italics) and ticks
  clean = clean.replace(/\*\*/g, "");
  clean = clean.replace(/__/g, "");
  clean = clean.replace(/`/g, "");

  // 3. Replace LaTeX symbols & math indicators with clean, professional spelled-out words
  clean = clean.replace(/\\pm/g, "plus or minus");
  clean = clean.replace(/\+-\s*/g, "plus or minus ");
  clean = clean.replace(/\+-\s*/g, "plus or minus ");
  clean = clean.replace(/\\\pm/g, "plus or minus");
  clean = clean.replace(/\^\s*\\circ/g, " degrees");
  clean = clean.replace(/\^\\circ\s*C/g, " degrees Celsius");
  clean = clean.replace(/\\text\{([^}]+)\}/g, "$1");
  clean = clean.replace(/\\text\s*([^ ]+)/g, "$1");
  clean = clean.replace(/\$([^$]+)\$/g, "$1"); // remove inline math single $ delimiters
  clean = clean.replace(/\$\$/g, ""); // remove double math $$ delimiters
  
  // Clean up any remaining backslash-escapes
  clean = clean.replace(/\\%/g, "%");
  clean = clean.replace(/\\</g, "<");
  clean = clean.replace(/\\>/g, ">");

  // 4. Remove raw tables or pipes
  clean = clean.replace(/\|/g, " ");

  return clean;
}

// Offline fallback responses for immediate simulation & error bypass
const fallbackAssistantReply = (text: string): string => {
  const norm = text.toLowerCase();
  
  if (
    norm.includes("emirates") || 
    norm.includes("vision") || 
    norm.includes("strategy") || 
    norm.includes("entrepreneur") || 
    norm.includes("moiat")
  ) {
    return `ENTREPRENEURIAL ALIGNMENT

SmartFactory UAE AI bridges the gap between raw early-stage entrepreneurial ambition and structured industrial execution. For manufacturing startups and SMEs, the platform serves as an automated advisory node. It translates strategic national directives into practical floor-level tasks—such as calibrating thermal tolerances and optimizing raw feedstock. This enables founders to navigate regulatory compliance and secure MoIAT technology-readiness incentives without prohibitive consulting overheads.

MAKE IT IN THE EMIRATES 2026 ALIGNMENT

The system aligns directly with the Ministry of Industry and Advanced Technology (MoIAT) "Make it in the Emirates" initiative for 2026. By supporting local manufacturing of high-value commodities, the platform promotes self-reliance and domestic value addition inside UAE free zones. SmartFactory UAE AI streamlines localized supply-chain integrations, helps startups optimize local procurement parameters, and validates that manufactured outputs conform to strict regional quality benchmarks.

UAE AI-DRIVEN FUTURE VISION

Under the National Strategy for Artificial Intelligence 2031, SmartFactory UAE AI acts as a practical deployment vehicle on the shop floor. Rather than theoretical modeling, it encourages direct AI adoption through predictive quality analysis and real-time anomaly detection. This transition from retrospective metrics to prescriptive, live operations represents the core of the UAE's digital industrial transformation.

BUSINESS VALUE FOR MANUFACTURING STARTUPS

Startups face critical operational bottlenecks: capital constraints, high prototyping scrap rates, and volatile overheads. The platform delivers immediate business value by providing tools that actively reduce defective outputs and automate shift handovers. By replacing manual logging logs with predictive, automated advisory insights, startups reduce the time-to-market for new product lines and establish a data-driven culture from inception.

SUSTAINABILITY AND PRODUCTIVITY IMPACT

Industrial sustainability is achieved through resource optimization. SmartFactory UAE AI identifies energy anomalies and enables precise DEWA/ADDC tariff shifting, scheduling peak thermal operations during off-peak night cycles. This mitigates electrical demand spikes while simultaneously reducing overall energy costs and carbon intensity. Decreasing the defect scrap rate directly curbs raw material waste, proving that environmental sustainability and increased factory productivity can be achieved concurrently.`;
  }

  if (norm.includes("defect") || norm.includes("molding") || norm.includes("micro-defect")) {
    return `PRECISION INJECTION MOLDING DEFECT CONTROL

I have analyzed your objective to reduce micro-defects. To tailor the diagnostic model to your production floor, let us address the primary operational pillars:

DIAGNOSTIC QUESTIONNAIRE:
1. Product and materials: What polymer resins or structural raw inputs are in use, and what is your dryer specification?
2. Machinery and automation level: Is your heating manifold digitally integrated, or manually set per shift?
3. Current defect rate: What is the current volume of micro-defects and structural shrinkage rejects?
4. Workforce and shop-floor process: Are machine operators conducting quality inspections manually or using line triggers?
5. Energy and cost concerns: Does mold heating demand conflict with peak DEWA or ADDC tariff times?
6. Business target and timeline: What is the target timeline to lower your absolute reject rate?

RECOMMENDED ADVISORY ACTIONS:
- Transition moisture controls by retrofitting desiccant dryers with modern dew point sensors.
- Install closed-loop thermal heaters to lock mold temperature consistency.
- Integrate automated computerized scanners at the ejection port for continuous quality classification.

CRITICAL METRICS TO MONITOR:
- Primary Defect Yield: Target less than 1.4 percent (Baseline: 3.2 percent)
- Thermal Differential Rate: Target deviation within plus-minus 1.5 degrees Celsius across core molds
- Scrap Polymer Recovery Rate: Target recycling efficiency above 90 percent

IMMEDIATE NEXT STEPS:
1. Conduct an audit of thermodynamic registers across mold line number 2.
2. Cross-reference diurnal ambient temperature changes during noon heat surges next Wednesday.`;
  } else if (norm.includes("energy") || norm.includes("sensor") || norm.includes("dewa") || norm.includes("tariff")) {
    return `SMART INDUSTRIAL ENERGY OPTIMIZATION (DEWA/ADDC TARIFF OFFSET)

I have evaluated your target to contain electric utility parameters. To prepare a precise smart utility model, let us outline the core enterprise framework:

DIAGNOSTIC QUESTIONNAIRE:
1. Product and materials: What product lines require thermal, melting, or high-draw pneumatic operations?
2. Machinery and automation level: Do your heavy compressors and induction furnaces support remote telemetry or smart inverters?
3. Current defect rate: What is the current manufacturing scrape yield associated with thermal fluctuations during speed shifts?
4. Workforce and shop-floor process: How are machine operators scheduled for heavy off-peak smelting cycles?
5. Energy and cost concerns: What percentage of monthly expenses is attributed to DEWA or ADDC peak-demand demand surcharges?
6. Business target and timeline: What is your targeted budget reduction window for electricity overheads?

RECOMMENDED ADVISORY ACTIONS:
- Schedule heavy smelting activities during night hours (22:00 to 06:00) to bypass noon peaks.
- Retrofit pneumatic air lines with digital automatic load unloading valves.
- Secure clip-on smart power meters on primary circuit breakers to feed real-time usage data to the dashboard.

CRITICAL METRICS TO MONITOR:
- Peak Demand Load Ratio: Target peak load containment below 40 percent of overall baseline
- Specific Energy Consumption: Track Kilowatt-Hours consumed per ton of finished material
- Power Factor Coefficient: Optimize reactive power targets above 0.96 to avert local utility surcharges

IMMEDIATE NEXT STEPS:
1. Configure thermal pre-heating sequences to finalize 2 hours before the midday peak cycles.
2. Conduct scanning audits of low-floor tubes to isolate pressure leaks.`;
  } else if (norm.includes("monthly") || norm.includes("production") || norm.includes("plan") || norm.includes("schedule")) {
    return `AUTOMATED MONTHLY PRODUCTION SCHEDULING SYSTEM

I have formulated a monthly scheduling framework designed to stabilize production sequences. To optimize these structures, let us review the manufacturing baseline:

DIAGNOSTIC QUESTIONNAIRE:
1. Product and materials: What grades of raw aluminum or polymer pellets are currently routed through the assembly lines?
2. Machinery and automation level: Are your line changeovers fully automated or manually configured by operators?
3. Current defect rate: What is the average scrap rate generated during tool changes and color transitions?
4. Workforce and shop-floor process: How is the physical shift handover structured on the main floor?
5. Energy and cost concerns: Are production lines run in continuous patterns, or paused to avoid peak utility rates?
6. Business target and timeline: What is the desired operational throughput target for the upcoming quarter?

RECOMMENDED ADVISORY ACTIONS:
- Group production sequences by material size and color to suppress chemical flush waste.
- Build safe aggregate buffer stocks of up to 7 production days to counteract regional transport variations.
- Modernize shift transition sheets to ensure mechanical operations persist over team changeovers.

CRITICAL METRICS TO MONITOR:
- Overall Equipment Effectiveness: Target above 85 percent (Current baseline: 74 percent)
- Machine Setup Downtime: Target changeover durations under 90 minutes
- Supplier Handover Variance: Measure delivery deviation to protect schedule margins

IMMEDIATE NEXT STEPS:
1. Consolidate outstanding manufacturing directives based on physical raw stock thicknesses.
2. Convene a daily 10-minute floor-side visual KPI coordination meeting every Monday.`;
  } else {
    return `SMARTFACTORY UAE INDUSTRIAL OPERATIONS ADVISORY

I have reviewed your custom operational enquiry. To provide a thorough Master-level business analytics assessment, let us map your shop-floor parameters:

DIAGNOSTIC QUESTIONNAIRE:
1. Product and materials: What raw material elements are routed through your main machinery feed lines?
2. Machinery and automation level: To what level are your CNC, molding, or assembly processes computerized?
3. Current defect rate: What are the current baseline scrap rates or product reject percentages?
4. Workforce and shop-floor process: How are your teams distributed across shifts on the floor?
5. Energy and cost concerns: What are your monthly utility costs, and do you experience peak power surcharges?
6. Business target and timeline: What is your target timeline for achieving these operational goals?

RECOMMENDED ADVISORY ACTIONS:
- Formulate concrete production targets and log performance levels on a central grid.
- Install smart IoT telemetry sensors near high-energy heavy machinery to track power spikes.
- Establish strict safety procedures before introducing automated machinery routines.

CRITICAL METRICS TO MONITOR:
- Productive Yield Gain: Percent improvement in sellable output
- Operating Expense Reduction: Measured in UAE Dirhams (AED) saving metrics

Please share more details on your product parameters, active machinery, or current scrap rates to initiate a detailed advisory report.`;
  }
};

export default function AssistantChat({ chatHistory, onAddChatMessage, onClearChat }: AssistantChatProps) {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleSendMessage = async (e: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString("en-AE", { hour: '2-digit', minute: '2-digit' })
    };

    onAddChatMessage(userMessage);
    if (!customText) setInputText("");
    setIsLoading(true);

    try {
      // Build brief structural history payload
      const historyPayload = chatHistory.slice(-6).map(h => ({
        sender: h.sender,
        text: h.text
      }));

      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, history: historyPayload }),
      });

      if (!response.ok) {
        throw new Error("Local API gateway reported an issue.");
      }

      const result = await response.json();
      
      const aiReply: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: "ai",
        text: result.reply,
        timestamp: new Date().toLocaleTimeString("en-AE", { hour: '2-digit', minute: '2-digit' })
      };
      
      onAddChatMessage(aiReply);
      setIsDemoMode(false);
    } catch (err) {
      console.warn("API Error, using fallback SmartFactory local agent chatbot:", err);
      setIsDemoMode(true);
      
      // Artificial delay for organic agentic feel
      setTimeout(() => {
        const smartReply = fallbackAssistantReply(textToSend);
        const aiReply: ChatMessage = {
          id: `msg-ai-fallback-${Date.now()}`,
          sender: "ai",
          text: smartReply,
          timestamp: new Date().toLocaleTimeString("en-AE", { hour: '2-digit', minute: '2-digit' })
        };
        onAddChatMessage(aiReply);
        setIsLoading(false);
      }, 1000);
      return;
    }

    setIsLoading(false);
  };

  const handleQuickPromptClick = (p: string) => {
    handleSendMessage(null as any, p);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col h-[650px]" id="assistant-chat-container">
      
      {/* Chat header panel */}
      <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-xs">
            <Bot className="w-5.5 h-5.5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">SmartFactory UAE Operations Assistant</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-slate-500 font-mono">Operations Agent • Aligned with Ministry Strategy</span>
            </div>
          </div>
        </div>
        
        {/* Actions bar top-right */}
        <div className="flex items-center gap-2">
          {chatHistory.length > 1 && (
            <button
              onClick={onClearChat}
              className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors hover:bg-slate-100"
              title="Reset Chat History"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-slate-200 text-slate-600 font-medium">
            gemini-3.5-flash
          </span>
        </div>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6" id="chat-messages-scroll">
        {chatHistory.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-4 max-w-[85%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
          >
            {/* Sender Icon */}
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-2xs ${
              msg.sender === "user" ? "bg-indigo-650 bg-indigo-600 text-white font-semibold text-xs" : "bg-emerald-50 text-emerald-800"
            }`}>
              {msg.sender === "user" ? "U" : <Bot className="w-4.5 h-4.5" />}
            </div>

            {/* Bubble wrapper */}
            <div className="space-y-1">
              <div className={`p-4 rounded-2xl ${
                msg.sender === "user" 
                  ? "bg-indigo-650 bg-indigo-600 text-white shadow-xs rounded-tr-none" 
                  : "bg-slate-50/80 border border-slate-150 border-slate-100 text-slate-800 rounded-tl-none font-sans"
              }`}>
                {/* Formatted body */}
                {msg.sender === "ai" ? (
                  <div className="prose prose-slate prose-xs max-w-none text-xs leading-relaxed space-y-3 prose-headings:font-bold prose-headings:text-slate-900 prose-headings:my-2 prose-ol:list-decimal prose-ol:pl-4 prose-ul:list-disc prose-ul:pl-4">
                    {sanitizeMessageText(msg.text).split("\n\n").map((para, pIdx) => {
                      const trimmedPara = para.trim();
                      if (!trimmedPara) return null;

                      // Check if it's a bullet list block
                      if (trimmedPara.startsWith("* ") || trimmedPara.startsWith("- ")) {
                        return (
                          <ul key={pIdx} className="list-disc pl-4 space-y-1.5 my-1.5 text-slate-700">
                            {para.split("\n").map((li, lIdx) => {
                              const cleanedLi = li.replace(/^[\s*-]+/, "").trim();
                              return cleanedLi ? <li key={lIdx}>{cleanedLi}</li> : null;
                            })}
                          </ul>
                        );
                      }

                      // Check if it's a numbered list block
                      if (/^\d+\./.test(trimmedPara)) {
                        return (
                          <ol key={pIdx} className="list-decimal pl-5 space-y-1.5 my-1.5 text-slate-700">
                            {para.split("\n").map((li, lIdx) => {
                              const cleanedLi = li.replace(/^\d+[\s.]*/, "").trim();
                              return cleanedLi ? <li key={lIdx}>{cleanedLi}</li> : null;
                            })}
                          </ol>
                        );
                      }

                      // Capitalized Title Header mapping (e.g., from sanitized '#' headers)
                      const isHeader = trimmedPara === trimmedPara.toUpperCase() && trimmedPara.length > 3 && !/^\d/.test(trimmedPara) && trimmedPara.length < 100;
                      if (isHeader) {
                        return (
                          <h3 key={pIdx} className="text-[12px] font-extrabold text-emerald-800 tracking-wider pt-3 pb-1 border-b border-emerald-100 uppercase font-sans">
                            {trimmedPara}
                          </h3>
                        );
                      }

                      return <p key={pIdx} className="leading-relaxed text-slate-700">{trimmedPara}</p>;
                    })}
                  </div>
                ) : (
                  <p className="text-xs">{msg.text}</p>
                )}
              </div>
              <div className={`text-[9px] text-slate-400 font-mono px-1 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
                {msg.timestamp}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 max-w-[80%] mr-auto">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0 animate-pulse">
              <Bot className="w-4.5 h-4.5" />
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-3 text-xs text-slate-500 rounded-tl-none">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              <span>SmartFactory AI Assistant is processing targets...</span>
            </div>
          </div>
        )}
        <div ref={messageEndRef} />
      </div>

      {/* Suggested Quick prompts panel */}
      <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50/20" id="chat-quick-prompts">
        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mb-2">
          Suggested Action Topics
        </span>
        <div className="flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((p, idx) => (
            <button
              key={idx}
              type="button"
              disabled={isLoading}
              onClick={() => handleQuickPromptClick(p)}
              className="text-[11px] px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-700 transition-all duration-150 text-left cursor-pointer flex items-center gap-1 hover:shadow-2xs active:scale-98"
            >
              <ChevronRight className="w-3 h-3 text-emerald-600 shrink-0" />
              <span>{p}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Message Ingestion Footer */}
      <div className="p-4 border-t border-slate-100">
        <form onSubmit={(e) => handleSendMessage(e)} className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
            placeholder="Type your industrial goal (e.g. Reduce cement kiln energy waste by 15%)..."
            className="flex-1 text-xs px-3.5 py-3 border border-slate-200 rounded-xl focus:outline-hidden focus:border-emerald-600 bg-slate-50 focus:bg-white transition-all text-slate-800"
          />
          <button
            type="submit"
            disabled={isLoading || !inputText.trim()}
            className={`p-3 rounded-xl text-white shadow-xs transition-all duration-150 flex items-center justify-center ${
              !inputText.trim() 
                ? "bg-slate-300 text-slate-500 cursor-not-allowed" 
                : "bg-emerald-700 hover:bg-emerald-800 hover:-translate-y-0.5 active:translate-y-0"
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        
        {isDemoMode && (
          <div className="flex items-center gap-1.5 mt-2.5 text-[10px] text-indigo-700 font-mono italic">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Simulated with high success probability. Configure secrets to run actual live Gemini servers!</span>
          </div>
        )}
      </div>

    </div>
  );
}
