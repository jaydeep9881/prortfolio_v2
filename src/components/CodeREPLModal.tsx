import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Play,
  RotateCcw,
  Copy,
  Check,
  X,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  FolderGit2,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { playHoverBlip, playNavClick, playActionSuccess } from '../utils/audio';

type SnippetLang = 'java' | 'python' | 'typescript';

interface Snippet {
  id: SnippetLang;
  filename: string;
  title: string;
  badge: string;
  tech: string;
  code: string;
  defaultInputs: Record<string, string | number>;
  execute: (inputs: Record<string, any>) => {
    status: string;
    durationMs: number;
    stdout: string;
    result: Record<string, any>;
  };
}

const SNIPPETS: Record<SnippetLang, Snippet> = {
  java: {
    id: 'java',
    filename: 'EmployeeLeaveService.java',
    title: 'Spring Boot // HRMS Leave Validation & RBAC Engine',
    badge: 'SPRING SECURITY',
    tech: 'Java 17 • Spring Boot 3 • Spring Security',
    defaultInputs: {
      employeeId: 'EMP-9881',
      totalQuota: 24,
      daysRequested: 4,
      leaveType: 'PAID_VACATION',
    },
    code: `package com.jaydeep.hrms.service;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EmployeeLeaveService {

    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN')")
    @Transactional
    public LeaveApprovalResult processLeaveRequest(
            String empId, 
            int currentBalance, 
            int requestedDays, 
            String leaveType) {
            
        if (requestedDays <= 0) {
            throw new IllegalArgumentException("Requested days must exceed zero.");
        }
        if (requestedDays > currentBalance) {
            return LeaveApprovalResult.rejected("Insufficient balance. Remaining: " + currentBalance);
        }

        int newBalance = currentBalance - requestedDays;
        String status = (requestedDays > 5) ? "PENDING_MANAGER_REVIEW" : "APPROVED_AUTOMATIC";

        return LeaveApprovalResult.builder()
                .employeeId(empId)
                .leaveType(leaveType)
                .daysDeducted(requestedDays)
                .remainingBalance(newBalance)
                .approvalStatus(status)
                .statusCode(200)
                .build();
    }
}`,
    execute: (inputs) => {
      const quota = Number(inputs.totalQuota) || 20;
      const requested = Number(inputs.daysRequested) || 1;
      const empId = String(inputs.employeeId || 'EMP-9881');
      const type = String(inputs.leaveType || 'PAID_VACATION');

      if (requested > quota) {
        return {
          status: '400 BAD_REQUEST // INSUFFICIENT_BALANCE',
          durationMs: 14,
          stdout: `[SECURITY AUDIT]: Spring Security evaluated principal: ${empId} -> ROLE_EMPLOYEE [CLEARED]\n[ERROR]: Requested days (${requested}) exceeds available quota (${quota}).`,
          result: {
            approved: false,
            employeeId: empId,
            currentBalance: quota,
            requestedDays: requested,
            reason: 'Quota limit exceeded. Please adjust requested days.',
          },
        };
      }

      const remaining = quota - requested;
      const status = requested > 5 ? 'PENDING_MANAGER_REVIEW' : 'APPROVED_AUTOMATIC';

      return {
        status: '200 OK // TRANSACTION_COMMITTED',
        durationMs: 12,
        stdout: `[SECURITY AUDIT]: Spring Security evaluated principal: ${empId} -> ROLE_EMPLOYEE [CLEARED]\n[JPA REPOSITORY]: Deducting ${requested} days from ${empId}. Transaction isolation: READ_COMMITTED.\n[HIBERNATE]: UPDATE employee_leaves SET balance = ${remaining} WHERE emp_id = '${empId}';`,
        result: {
          approved: true,
          employeeId: empId,
          leaveType: type,
          daysGranted: requested,
          remainingBalance: remaining,
          workflowStatus: status,
          timestamp: new Date().toISOString(),
        },
      };
    },
  },

  python: {
    id: 'python',
    filename: 'diet_macro_optimizer.py',
    title: 'Django // Harris-Benedict BMR & TDEE Macro Engine',
    badge: 'ALGORITHMIC ENGINE',
    tech: 'Python 3.11 • Django REST • Heuristic Optimizer',
    defaultInputs: {
      weightKg: 74,
      heightCm: 178,
      age: 24,
      fitnessGoal: 'LEAN_BULK',
    },
    code: `class NutritionOptimizerEngine:
    """
    Harris-Benedict Basal Metabolic Rate (BMR) & Macro Calculator.
    Applied in Jaydeep's Personalized Diet Planner project.
    """
    def calculate_macro_profile(self, weight_kg: float, height_cm: float, age: int, goal: str):
        # Harris-Benedict BMR Formula
        bmr = 88.362 + (13.397 * weight_kg) + (4.799 * height_cm) - (5.677 * age)
        
        # Activity coefficient (Moderate exercise = 1.55)
        tdee = bmr * 1.55

        if goal == "FAT_LOSS":
            target_calories = tdee - 450
            protein_ratio, carb_ratio, fat_ratio = 0.35, 0.40, 0.25
        elif goal == "LEAN_BULK":
            target_calories = tdee + 350
            protein_ratio, carb_ratio, fat_ratio = 0.30, 0.50, 0.20
        else: # MAINTENANCE
            target_calories = tdee
            protein_ratio, carb_ratio, fat_ratio = 0.25, 0.50, 0.25

        return {
            "bmr_kcal": round(bmr, 1),
            "target_calories_kcal": round(target_calories),
            "protein_g": round((target_calories * protein_ratio) / 4),
            "carbohydrates_g": round((target_calories * carb_ratio) / 4),
            "fats_g": round((target_calories * fat_ratio) / 9),
        }`,
    execute: (inputs) => {
      const weight = Number(inputs.weightKg) || 70;
      const height = Number(inputs.heightCm) || 175;
      const age = Number(inputs.age) || 24;
      const goal = String(inputs.fitnessGoal || 'LEAN_BULK');

      const bmr = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
      const tdee = bmr * 1.55;

      let targetKcal = tdee;
      let pRatio = 0.25;
      let cRatio = 0.5;
      let fRatio = 0.25;

      if (goal === 'FAT_LOSS') {
        targetKcal = tdee - 450;
        pRatio = 0.35;
        cRatio = 0.4;
        fRatio = 0.25;
      } else if (goal === 'LEAN_BULK') {
        targetKcal = tdee + 350;
        pRatio = 0.3;
        cRatio = 0.5;
        fRatio = 0.2;
      }

      const proteinG = Math.round((targetKcal * pRatio) / 4);
      const carbsG = Math.round((targetKcal * cRatio) / 4);
      const fatsG = Math.round((targetKcal * fRatio) / 9);

      return {
        status: '200 OK // CALCULATION_COMPLETE',
        durationMs: 9,
        stdout: `[DJANGO REST ENGINE]: Initializing Harris-Benedict calculation matrix...\n[BMR COMPUTED]: ${Math.round(
          bmr
        )} kcal | TDEE Activity Factor (1.55x): ${Math.round(tdee)} kcal\n[TARGET METABOLIC GOAL]: ${goal} (${Math.round(
          targetKcal
        )} kcal target).`,
        result: {
          bmrKcal: Math.round(bmr),
          dailyTargetKcal: Math.round(targetKcal),
          macronutrients: {
            proteinGrams: proteinG,
            carbohydrateGrams: carbsG,
            fatGrams: fatsG,
          },
          targetGoal: goal,
        },
      };
    },
  },

  typescript: {
    id: 'typescript',
    filename: 'useTacticalTelemetry.ts',
    title: 'React // Real-Time Viewport & Haptic Telemetry Hook',
    badge: 'REACT ARCHITECTURE',
    tech: 'TypeScript • React 18 • Web Audio API',
    defaultInputs: {
      pollingRateMs: 16,
      hapticLevel: 'BALANCED',
    },
    code: `import { useState, useEffect, useCallback } from 'react';

interface TelemetryState {
  fps: number;
  viewportWidth: number;
  viewportHeight: number;
  scrollY: number;
  hapticStatus: string;
}

export function useTacticalTelemetry(hapticLevel: string = 'BALANCED') {
  const [telemetry, setTelemetry] = useState<TelemetryState>({
    fps: 60,
    viewportWidth: typeof window !== 'undefined' ? window.innerWidth : 1920,
    viewportHeight: typeof window !== 'undefined' ? window.innerHeight : 1080,
    scrollY: typeof window !== 'undefined' ? window.scrollY : 0,
    hapticStatus: hapticLevel,
  });

  const triggerHapticFeedback = useCallback(() => {
    if (typeof window === 'undefined' || !window.AudioContext) return;
    // Execute synthesized Web Audio blip
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setTelemetry((prev) => ({ ...prev, scrollY: window.scrollY }));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { telemetry, triggerHapticFeedback };
}`,
    execute: (inputs) => {
      const haptic = String(inputs.hapticLevel || 'BALANCED');
      const rate = Number(inputs.pollingRateMs) || 16;

      return {
        status: '200 OK // HOOK_INITIALIZED',
        durationMs: 7,
        stdout: `[REACT CONTEXT]: Custom hook useTacticalTelemetry registered.\n[HARDWARE TELEMETRY]: Display sync locked at 60 FPS (${rate}ms frametime budget).\n[WEB AUDIO HAPTIC]: Synthesizer channel initialized at 44.1kHz.`,
        result: {
          hookStatus: 'MOUNTED_AND_ACTIVE',
          framerateLock: '60 FPS',
          hapticPreset: haptic,
          refreshIntervalMs: rate,
          memoryFootprintKb: '4.2 KB',
        },
      };
    },
  },
};

export default function CodeREPLModal() {
  const {
    codeReplOpen,
    setCodeReplOpen,
    setHeistPlannerOpen,
    soundEnabled,
    toggleSound,
  } = useTheme();

  const [activeTab, setActiveTab] = useState<SnippetLang>('java');
  const [inputs, setInputs] = useState<Record<string, any>>(SNIPPETS.java.defaultInputs);
  const [copied, setCopied] = useState(false);
  const [output, setOutput] = useState<{
    status: string;
    durationMs: number;
    stdout: string;
    result: Record<string, any>;
  } | null>(() => SNIPPETS.java.execute(SNIPPETS.java.defaultInputs));
  const [isRunning, setIsRunning] = useState(false);

  if (!codeReplOpen) return null;

  const currentSnippet = SNIPPETS[activeTab];

  const handleTabChange = (lang: SnippetLang) => {
    if (soundEnabled) playNavClick(0.04);
    setActiveTab(lang);
    setInputs(SNIPPETS[lang].defaultInputs);
    setOutput(SNIPPETS[lang].execute(SNIPPETS[lang].defaultInputs));
  };

  const handleInputChange = (key: string, value: string | number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleRunCode = () => {
    if (soundEnabled) playActionSuccess(0.05);
    setIsRunning(true);
    setTimeout(() => {
      const res = currentSnippet.execute(inputs);
      setOutput(res);
      setIsRunning(false);
    }, 180);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    if (soundEnabled) playActionSuccess(0.04);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSwitchToPlanner = () => {
    if (soundEnabled) playNavClick(0.04);
    setCodeReplOpen(false);
    setHeistPlannerOpen(true);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="code-repl-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-5xl max-h-[92vh] flex flex-col glass-card border border-white/20 bg-slate-950/95 shadow-2xl rounded-2xl overflow-hidden text-slate-200 font-mono text-xs sm:text-sm"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white/[0.04] border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
                <Terminal className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2
                    id="code-repl-title"
                    className="font-display font-black text-white text-sm sm:text-lg tracking-tight"
                  >
                    INTERACTIVE CODE REPL
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] text-emerald-400 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE SANDBOX
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono hidden sm:block">
                  TEST LIVE ARCHITECTURAL CODE SNIPPETS &amp; CALCULATIONS IN REAL TIME
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? 'Mute audio' : 'Enable audio'}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 transition-colors"
                aria-label={soundEnabled ? 'Mute audio' : 'Enable audio'}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-primary" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setCodeReplOpen(false)}
                title="Close REPL (Esc)"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-red-500/20 hover:text-red-400 border border-white/10 text-slate-300 transition-colors"
                aria-label="Close Code REPL"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Snippet Selection Tabs Bar */}
          <div className="px-4 py-2.5 bg-black/60 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              {[
                { id: 'java' as SnippetLang, label: 'Java / Spring Boot', file: 'EmployeeLeaveService.java' },
                { id: 'python' as SnippetLang, label: 'Python / Django', file: 'diet_macro_optimizer.py' },
                { id: 'typescript' as SnippetLang, label: 'React / TypeScript', file: 'useTacticalTelemetry.ts' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  onMouseEnter={() => {
                    if (soundEnabled) playHoverBlip(0.015);
                  }}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeTab === tab.id
                      ? 'border-primary bg-primary/20 text-white font-bold shadow-md shadow-primary/20'
                      : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyCode}
                className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-primary" />
                )}
                <span>{copied ? 'COPIED' : 'COPY CODE'}</span>
              </button>

              <button
                type="button"
                onClick={handleRunCode}
                className="btn-luxury-primary text-xs px-4 py-1.5 flex items-center gap-1.5 shadow-md"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>RUN REPL</span>
              </button>
            </div>
          </div>

          {/* Interactive Parameters Strip */}
          <div className="px-4 sm:px-6 py-3 bg-white/[0.02] border-b border-white/5 flex flex-wrap items-center gap-4 text-xs font-mono shrink-0">
            <span className="text-[11px] font-bold text-primary uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-primary" />
              INTERACTIVE PARAMETERS:
            </span>

            {activeTab === 'java' && (
              <>
                <div className="flex items-center gap-1.5">
                  <label className="text-slate-400">Total Quota:</label>
                  <input
                    type="number"
                    value={inputs.totalQuota}
                    onChange={(e) => handleInputChange('totalQuota', Number(e.target.value))}
                    className="w-16 px-2 py-0.5 rounded bg-black/60 border border-white/20 text-white focus:border-primary text-xs"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <label className="text-slate-400">Requested Days:</label>
                  <input
                    type="number"
                    value={inputs.daysRequested}
                    onChange={(e) => handleInputChange('daysRequested', Number(e.target.value))}
                    className="w-16 px-2 py-0.5 rounded bg-black/60 border border-white/20 text-white focus:border-primary text-xs"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <label className="text-slate-400">Type:</label>
                  <select
                    value={inputs.leaveType}
                    onChange={(e) => handleInputChange('leaveType', e.target.value)}
                    className="px-2 py-0.5 rounded bg-black/60 border border-white/20 text-white focus:border-primary text-xs"
                  >
                    <option value="PAID_VACATION">PAID_VACATION</option>
                    <option value="MEDICAL_LEAVE">MEDICAL_LEAVE</option>
                    <option value="CASUAL_LEAVE">CASUAL_LEAVE</option>
                  </select>
                </div>
              </>
            )}

            {activeTab === 'python' && (
              <>
                <div className="flex items-center gap-1.5">
                  <label className="text-slate-400">Weight (kg):</label>
                  <input
                    type="number"
                    value={inputs.weightKg}
                    onChange={(e) => handleInputChange('weightKg', Number(e.target.value))}
                    className="w-16 px-2 py-0.5 rounded bg-black/60 border border-white/20 text-white focus:border-primary text-xs"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <label className="text-slate-400">Height (cm):</label>
                  <input
                    type="number"
                    value={inputs.heightCm}
                    onChange={(e) => handleInputChange('heightCm', Number(e.target.value))}
                    className="w-16 px-2 py-0.5 rounded bg-black/60 border border-white/20 text-white focus:border-primary text-xs"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <label className="text-slate-400">Goal:</label>
                  <select
                    value={inputs.fitnessGoal}
                    onChange={(e) => handleInputChange('fitnessGoal', e.target.value)}
                    className="px-2 py-0.5 rounded bg-black/60 border border-white/20 text-white focus:border-primary text-xs"
                  >
                    <option value="LEAN_BULK">LEAN_BULK (+350 kcal)</option>
                    <option value="FAT_LOSS">FAT_LOSS (-450 kcal)</option>
                    <option value="MAINTENANCE">MAINTENANCE</option>
                  </select>
                </div>
              </>
            )}

            {activeTab === 'typescript' && (
              <>
                <div className="flex items-center gap-1.5">
                  <label className="text-slate-400">Haptic Mode:</label>
                  <select
                    value={inputs.hapticLevel}
                    onChange={(e) => handleInputChange('hapticLevel', e.target.value)}
                    className="px-2 py-0.5 rounded bg-black/60 border border-white/20 text-white focus:border-primary text-xs"
                  >
                    <option value="BALANCED">BALANCED</option>
                    <option value="HIGH_INTENSITY">HIGH_INTENSITY</option>
                    <option value="SILENT">SILENT</option>
                  </select>
                </div>
              </>
            )}

            <button
              type="button"
              onClick={() => {
                setInputs(currentSnippet.defaultInputs);
                setOutput(currentSnippet.execute(currentSnippet.defaultInputs));
              }}
              title="Reset parameters to default"
              className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px] ml-auto"
            >
              <RotateCcw className="w-3 h-3" />
              <span>RESET</span>
            </button>
          </div>

          {/* Main Dual-Pane: Code View on Left (60%), Execution Output on Right (40%) */}
          <div className="flex-1 grid lg:grid-cols-12 overflow-hidden min-h-[380px]">
            {/* Left Pane: Code Display with Line Numbers */}
            <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/10 overflow-y-auto p-4 bg-black/50 text-[11px] sm:text-xs leading-relaxed font-mono flex flex-col">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/10 text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-white font-bold tracking-tight">{currentSnippet.filename}</span>
                </div>
                <span className="text-[10px] text-primary">{currentSnippet.tech}</span>
              </div>
              <pre className="text-slate-300 overflow-x-auto flex-1">
                <code>{currentSnippet.code}</code>
              </pre>
            </div>

            {/* Right Pane: Live Sandboxed Output Terminal */}
            <div className="lg:col-span-5 p-4 flex flex-col bg-slate-950 overflow-y-auto space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="font-display font-bold text-xs uppercase tracking-wider text-primary">
                  EVALUATION CONSOLE
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {output?.status}
                </span>
              </div>

              {isRunning ? (
                <div className="flex-1 flex items-center justify-center text-primary font-mono text-xs animate-pulse p-4">
                  COMPILING &amp; RUNNING IN-MEMORY JVM/PYTHON SANDBOX...
                </div>
              ) : output ? (
                <div className="space-y-3 font-mono text-[11px]">
                  {/* Console Stdout Logs */}
                  <div className="p-3 rounded-lg bg-black/80 border border-white/10 text-emerald-400 whitespace-pre-wrap leading-relaxed">
                    {output.stdout}
                  </div>

                  {/* Return Payload JSON */}
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase block mb-1">
                      RETURN PAYLOAD (JSON):
                    </span>
                    <pre className="p-3 rounded-lg bg-white/[0.02] border border-white/10 text-primary overflow-x-auto">
                      {JSON.stringify(output.result, null, 2)}
                    </pre>
                  </div>
                </div>
              ) : null}

              {/* Bottom Jump to Heist Planner */}
              <div className="mt-auto pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={handleSwitchToPlanner}
                  className="w-full py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-colors flex items-center justify-center gap-2"
                >
                  <FolderGit2 className="w-3.5 h-3.5 text-primary" />
                  <span>NEED A CUSTOM ARCHITECTURE? HEIST PLANNER (H)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
