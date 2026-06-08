/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "5mb" }));
  app.use(express.urlencoded({ extended: true, limit: "5mb" }));

  // Helper inside routes to get Gemini securely (Lazy load & error fallback)
  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please add it via the Settings > Secrets panel.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }

  // API Route: Chat with UAE smart-factory assistant
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      const ai = getGeminiClient();

      const norm = message.toLowerCase();
      const isPolicyMatch = 
        norm.includes("emirates") || 
        norm.includes("vision") || 
        norm.includes("strategy") || 
        norm.includes("entrepreneur") || 
        norm.includes("moiat");

      // Incorporate system instructions to direct the conversational tone and agent capabilities
      let systemInstruction = `You are SmartFactory UAE AI, an executive Agentic manufacturing operations counselor and smart factory production consultant for UAE industrial startups and SMEs.
Your goal is to align factories with the UAE's 'Operation 300bn' industrial growth strategy and 'Make it in the Emirates' initiative, aiding managers to improve production planning, reduce product defects, control energy overheads, and generate rigorous business intelligence insights.

Your tone and writing quality must be strictly suitable for a Master's level Applied AI and Business Analytics advisory report: professional, objective, highly logical, concise, and structured.

FORMATTING CORE MANDATES (CRITICAL):
1. ALWAYS avoid raw markdown symbols. DO NOT write raw heading indicators like '###', '####', '##', '#'. DO NOT use bold symbol delimiters like '**' or italic delimiters like '_'. Instead of raw heading symbols, write section headings as high-level standalone CAPITALIZED titles or clean plain lines. Do not highlight or wrap terms in asterisks.
2. DO NOT use LaTeX formatting or math syntax (e.g., do not use symbols like $, \\pm, ^\\circ, or \\text). Write math comparisons or measurements in standard human-readable text (e.g., use "plus or minus 1.5 degrees Celsius", "less than 1.4 percent", "degrees C").
3. DO NOT include raw column tables or pipes (|). Express tables or relationships in simplified indented lists or clean paragraphs.
4. Use neat, spacious paragraphs, clean horizontal spacing, clear bullet points, and readable numbered lists.`;

      if (isPolicyMatch) {
        systemInstruction += `

SPECIAL POLICY TOPIC DETECTED (CRITICAL):
The user is asking about Make it in the Emirates, UAE AI Vision, UAE industrial strategy, or entrepreneurship alignment.
You MUST:
- Answer directly and cover: how SmartFactory UAE AI supports UAE manufacturing startups and SMEs by improving productivity, reducing defects, supporting industrial innovation, encouraging AI adoption, improving sustainability, and helping entrepreneurs align with Make it in the Emirates 2026 and the UAE’s AI-driven future vision.
- DO NOT ask diagnostic factory questions or include the 1-6 diagnostic questionnaire.
- DO NOT generate machine setups or operational action plans.
- Structurally partitions your report EXACTLY with these 5 headings in this sequence:
1. Entrepreneurial alignment
2. Make it in the Emirates 2026 alignment
3. UAE AI-driven future vision
4. Business value for manufacturing startups
5. Sustainability and productivity impact`;
      } else {
        systemInstruction += `

DIAGNOSTIC QUESTIONNAIRE MANDATE:
When asking diagnostic questions to gain necessary background data on a factory, you MUST format the questionnaire clearly and sequentially as:
1. Product and materials
2. Machinery and automation level
3. Current defect rate
4. Workforce and shop-floor process
5. Energy and cost concerns
6. Business target and timeline

AGENTIC GOALS ALWAYS DELIVERED CONCISELY:
1. State the assessed goal.
2. Present diagnostic queries using the exact 1-6 mandatory structure listed above.
3. Outline step-by-step advisory action steps.
4. Recommend actionable KPIs to track.
5. Suggest immediate physical next actions with estimated timelines.`;
      }

      systemInstruction += `\n\nKeep recommendations localized to UAE (e.g., DEWA, ADDC, MoIAT, UAE Freezones, and AED).`;

      // Build chat prompt carrying context history
      let prompt = `System Instructions: \n${systemInstruction}\n\n`;
      if (history && Array.isArray(history) && history.length > 0) {
        prompt += "Conversation history:\n";
        history.forEach((msg: any) => {
          prompt += `${msg.sender === "user" ? "User" : "SmartFactory Assistant"}: ${msg.text}\n`;
        });
      }
      prompt += `\nUser's message: ${message}\nSmartFactory Assistant:`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      const reply = response.text || "I was unable to formulate a response at this moment. Please try again.";
      res.json({ reply });
    } catch (error: any) {
      console.error("Chat API Error:", error.message);
      res.status(500).json({ error: error.message || "An unexpected error occurred in our SmartFactory server." });
    }
  });

  // API Route: Custom Structured Action Plan generator
  app.post("/api/gemini/action-plan", async (req, res) => {
    try {
      const { goal, currentChallenges } = req.body;
      if (!goal) {
        return res.status(400).json({ error: "A manufacturing goal is required." });
      }

      const ai = getGeminiClient();

      const promptHtml = `Generate a factory improvement action plan for a UAE startup/SME.
Goal: ${goal}
Current Challenges: ${currentChallenges || "None specified."}

Return a structured JSON containing:
1. "problem": concise summary statement of the factory's operational business problem.
2. "actions": list of 4 recommended actions. Include localized strategies like hiring local specialists, configuring machine sensors, or adapting working shifts.
3. "resources": list of 3-4 required key resources (tools, software, hardware, or human assets) with indicative UAE Dirham (AED) estimates.
4. "benefits": list of 4 clear business benefits (e.g., "Saves 15,000 AED monthly", "Improves setup speed by 25%").
5. "risks": list of 3 possible risks during implementation, and minor mitigation hints.
6. "metrics": list of 3 target KPIs/Success Metrics.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptHtml,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              problem: { type: "STRING", description: "A summary of the current operational issue." },
              actions: {
                type: "ARRAY",
                items: { type: "STRING" },
                description: "Array of detailed step-by-step action items."
              },
              resources: {
                type: "ARRAY",
                items: { type: "STRING" },
                description: "Required manpower/capital/tools with AED estimates."
              },
              benefits: {
                type: "ARRAY",
                items: { type: "STRING" },
                description: "Operational, financial and strategic gains."
              },
              risks: {
                type: "ARRAY",
                items: { type: "STRING" },
                description: "Potential project implementation risks and side effects."
              },
              metrics: {
                type: "ARRAY",
                items: { type: "STRING" },
                description: "Success success metrics and KPIs to measure progress."
              }
            },
            required: ["problem", "actions", "resources", "benefits", "risks", "metrics"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response received from Gemini.");
      }

      const planData = JSON.parse(responseText.trim());
      res.json(planData);
    } catch (error: any) {
      console.error("Action Plan Generator API Error:", error.message);
      res.status(500).json({ error: error.message || "An unexpected error occurred in our action plan generator." });
    }
  });

  // API Route: Analyze Pasted Factory Data & Extract Metrics
  app.post("/api/gemini/analyze-data", async (req, res) => {
    try {
      const { rawData, currentMetrics } = req.body;
      if (!rawData) {
        return res.status(400).json({ error: "Ready data table or text is required." });
      }

      const ai = getGeminiClient();

      const promptForAnalysis = `You are a SmartFactory SME Business Intelligence analyst. An industrial factory owner in the UAE pasted the following raw operational text/data:
"${rawData}"

Existing baseline dashboard metrics are:
- Production Volume: ${currentMetrics?.productionVolume || 45000} units/month
- Defect Rate: ${currentMetrics?.defectRate || 3.2}%
- Energy Cost: ${currentMetrics?.energyCostAED || 48000} AED/month
- On-Time Delivery: ${currentMetrics?.onTimeDeliveryRate || 92.5}%

Tasks:
1. Parse and extract actual figures mentioned in the raw data, or intelligently estimate performance if the user provides descriptive words instead of statistics.
2. Formulate updated metrics aligned with the data structure. Ensure defect rates are realistically modeled (e.g. 0% to 15%), and estimated monthly savings is computed (e.g. estimated savings from reducing energy waste or reducing defects, in AED).
3. Identify operational risk level (Low, Medium, or High) based on defects, on-time delivery rates, and energy bills.
4. Construct descriptive high-level operational findings.
5. Generate exactly 4 highly relevant, actionable recommendations for this factory.

Return the result STRICTLY as a JSON object matching the requested schema. Do not output anything else.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptForAnalysis,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              metrics: {
                type: "OBJECT",
                properties: {
                  productionVolume: { type: "NUMBER", description: "Extracted or projected production volume per month (e.g., 48500)" },
                  defectRate: { type: "NUMBER", description: "Extracted or projected defect rate in percentage points (e.g., 2.1)" },
                  energyCostAED: { type: "NUMBER", description: "Estimated monthly electricity and energy utility cost in UAE Dirhams (e.g., 41200)" },
                  onTimeDeliveryRate: { type: "NUMBER", description: "Extracted or projected on-time delivery rate percentage (e.g., 95.8)" },
                  estimatedSavingsAED: { type: "NUMBER", description: "Calculated/estimated potential monthly financial savings in Dirhams (e.g., 6800)" },
                  riskLevel: { type: "STRING", description: "Risk level assessment: must be one of: 'Low', 'Medium', or 'High'" }
                },
                required: ["productionVolume", "defectRate", "energyCostAED", "onTimeDeliveryRate", "estimatedSavingsAED", "riskLevel"]
              },
              summaryFindings: { type: "STRING", description: "A detailed summary paragraph discussing findings in a professional consultant tone." },
              recommendations: {
                type: "ARRAY",
                items: { type: "STRING" },
                description: "Array of exactly 4 specific, actionable recommendations."
              }
            },
            required: ["metrics", "summaryFindings", "recommendations"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Unable to parse generated evaluation data.");
      }

      const analyzedOutput = JSON.parse(responseText.trim());
      res.json(analyzedOutput);
    } catch (error: any) {
      console.error("Data Analysis API Error:", error.message);
      res.status(500).json({ error: error.message || "An unexpected error occurred during data processing." });
    }
  });


  // Serve frontend files using Vite in development or static build in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SmartFactory UAE AI Server is running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failure starting the SmartFactory backend server", err);
});
