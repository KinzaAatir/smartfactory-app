/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShieldCheck, Eye, HelpCircle, Users, Scale, HeartHandshake } from "lucide-react";

export default function ResponsibleAI() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8" id="responsible-ai-container">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-emerald-800 bg-emerald-50 rounded-full border border-emerald-100 mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            UAE AI Ethics Alignment
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900" id="responsible-ai-title">
            Responsible AI & Manufacturing Governance
          </h2>
          <p className="text-slate-500 mt-1 max-w-2xl text-sm">
            Ethical guidelines and regulatory safety compliance aligned with the UAE Artificial Intelligence Strategy 2031, ensuring secure and trusted factory operations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-mono font-medium text-slate-500">AI Safety System: Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="rai-grid">
        {/* Core Reminder 1 */}
        <div className="relative p-6 bg-slate-50 rounded-xl border border-slate-100 flex flex-col justify-between hover:border-emerald-200 transition-colors duration-200">
          <div>
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
              <Users className="w-5.5 h-5.5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base mb-2">
              Human-in-the-Loop Review
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Industrial managers and qualified safety engineers must fully inspect, validate, and verify all AI-generated production steps, machine setups, or scheduling outputs prior to running code or changing active equipment routines.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1 text-xs font-semibold text-emerald-700">
            <span className="uppercase tracking-wider">Operational Rule #1</span>
          </div>
        </div>

        {/* Core Reminder 2 */}
        <div className="relative p-6 bg-slate-50 rounded-xl border border-slate-100 flex flex-col justify-between hover:border-emerald-200 transition-colors duration-200">
          <div>
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
              <Eye className="w-5.5 h-5.5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base mb-2">
              Information Privacy First
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              To comply with Federal Decree-Law No. 45 of 2021 on Personal Data Protection, please DO NOT upload real confidential employee schedules, payrolls, supplier contact registries, or customer-specific trade secrets. Use aggregated metrics and sanitized logs.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1 text-xs font-semibold text-amber-700">
            <span className="uppercase tracking-wider">Data Protection</span>
          </div>
        </div>

        {/* Core Reminder 3 */}
        <div className="relative p-6 bg-slate-50 rounded-xl border border-slate-100 flex flex-col justify-between hover:border-emerald-200 transition-colors duration-200">
          <div>
            <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center mb-4">
              <Scale className="w-5.5 h-5.5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base mb-2">
              Adplanatory Warnings
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              SmartFactory UAE AI outputs represent advisory industrial optimization plans and operational estimates. They are strictly designed for managerial consideration and support, rather than automated final steering executive decisions.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1 text-xs font-semibold text-indigo-700">
            <span className="uppercase tracking-wider">Advisory Limits</span>
          </div>
        </div>

        {/* Core Reminder 4 */}
        <div className="relative p-6 bg-slate-50 rounded-xl border border-slate-100 flex flex-col justify-between hover:border-emerald-200 transition-colors duration-200">
          <div>
            <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center mb-4">
              <HeartHandshake className="w-5.5 h-5.5" />
            </div>
            <h3 className="font-semibold text-slate-900 text-base mb-2">
              Ethics & Transparency
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We champion equitable algorithms, unbiased suggestions, operational safety transparency, and deep accountability. We design our parameters to ensure that automation enriches human job experience, safety and local prosperity.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1 text-xs font-semibold text-purple-700">
            <span className="uppercase tracking-wider">National Framework</span>
          </div>
        </div>
      </div>

      <div className="mt-8 p-5 bg-emerald-50/50 rounded-xl border border-emerald-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-slate-900 text-sm">
              UAE Industrial Regulatory Compliance
            </h4>
            <p className="text-slate-600 text-xs mt-0.5">
              Aligned with regulatory standards established by the UAE Ministry of Industry and Advanced Technology (MoIAT) and the National Association for Digital Economy.
            </p>
          </div>
        </div>
        <div className="text-xs text-slate-400 font-mono text-right shrink-0">
          Version 1.4 SmartFactory Ethics Engine
        </div>
      </div>
    </div>
  );
}
