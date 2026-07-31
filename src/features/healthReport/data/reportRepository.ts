import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { HealthReportData } from '../domain/reportTypes';

const HEALTH_REPORT_STORAGE_KEY = '@pulseai_health_report_data';

const defaultReportData: HealthReportData = {
  reportId: 'PULSE-RPT-2026-8841',
  userName: 'Alex Vance',
  generatedAt: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
  overallHealthScore: 94,
  weeklySummary: {
    totalWorkouts: 5,
    totalVolumeKg: 8500,
    avgSleepHours: 7.8,
    avgRecoveryPercent: 91,
  },
  monthlySummary: {
    totalCaloriesBurned: 15400,
    totalHydrationLiters: 74.0,
    activeDays: 26,
    totalDays: 30,
  },
  recoveryMetrics: {
    score: 92,
    hrvMs: 68,
    cnsFatiguePercent: 18,
    sleepDebtHours: 0.2,
  },
  nutritionMetrics: {
    qualityScore: 94,
    proteinGrams: 44,
    carbsGrams: 46,
    fatGrams: 16,
    fiberGrams: 8.5,
  },
  workoutMetrics: {
    formQualityScore: 94,
    topExercise: 'Barbell Back Squat',
    totalStrainMins: 52,
  },
  heartMetrics: {
    restingBpm: 56,
    peakBpm: 172,
    cardioZoneMins: 45,
  },
  achievementMetrics: {
    currentLevel: 14,
    rankTitle: 'Bio-Hacker Apex',
    totalXp: 14450,
    badgesUnlocked: 4,
  },
  aiDirectives: [
    'Maintain 8.0 hours slow-wave sleep duration for consistent >90% recovery score.',
    'Sustain post-exercise protein intake threshold (44g Leucine-dense source).',
    'Continue Motion Lab squat form tracking; bar path verticality is optimal at 98%.',
  ],
};

export class ReportRepository {
  async getLatestReport(): Promise<HealthReportData> {
    try {
      const cached = await AsyncStorage.getItem(HEALTH_REPORT_STORAGE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[ReportRepository] Cache read error:', e);
    }

    await this.saveReport(defaultReportData);
    return defaultReportData;
  }

  async saveReport(data: HealthReportData): Promise<void> {
    try {
      await AsyncStorage.setItem(HEALTH_REPORT_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('[ReportRepository] Cache write error:', e);
    }
  }

  generateHtmlReport(data: HealthReportData): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #0f172a; color: #f8fafc; padding: 30px; }
            .header { border-bottom: 2px solid #38bdf8; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
            .title { font-size: 26px; font-weight: 900; color: #38bdf8; text-transform: uppercase; letter-spacing: 2px; }
            .subtitle { font-size: 12px; color: #94a3b8; margin-top: 4px; }
            .score-badge { background-color: #0284c7; color: #ffffff; padding: 10px 20px; border-radius: 12px; text-align: center; }
            .score-num { font-size: 28px; font-weight: 900; }
            .grid { display: flex; flex-wrap: wrap; gap: 15px; margin-bottom: 25px; }
            .card { background-color: #1e293b; border: 1px solid #334155; padding: 15px; border-radius: 12px; flex: 1; min-width: 45%; }
            .card-title { font-size: 11px; font-weight: 700; color: #38bdf8; text-transform: uppercase; margin-bottom: 8px; }
            .metric { font-size: 22px; font-weight: 900; color: #ffffff; }
            .subtext { font-size: 11px; color: #94a3b8; margin-top: 4px; }
            .section-title { font-size: 16px; font-weight: 800; color: #38bdf8; margin-top: 25px; margin-bottom: 12px; border-left: 4px solid #38bdf8; padding-left: 10px; }
            .directive { background-color: rgba(14, 165, 233, 0.1); border: 1px solid #0ea5e9; padding: 12px; border-radius: 8px; margin-bottom: 8px; font-size: 12px; color: #e0f2fe; }
            .footer { margin-top: 40px; border-top: 1px solid #334155; padding-top: 15px; text-align: center; font-size: 10px; color: #64748b; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="title">PULSE AI HEALTH REPORT</div>
              <div class="subtitle">Patient / Subject: <strong>${data.userName}</strong> | Report ID: ${data.reportId} | Generated: ${data.generatedAt}</div>
            </div>
            <div class="score-badge">
              <div class="score-num">${data.overallHealthScore} / 100</div>
              <div style="font-size: 9px; font-weight: 800;">EXECUTIVE HEALTH GRADE</div>
            </div>
          </div>

          <div class="section-title">1. WEEKLY & MONTHLY EXECUTIVE SUMMARY</div>
          <div class="grid">
            <div class="card">
              <div class="card-title">Weekly Strain & Volume</div>
              <div class="metric">${data.weeklySummary.totalWorkouts} Sessions</div>
              <div class="subtext">Total Volume: ${data.weeklySummary.totalVolumeKg.toLocaleString()} kg</div>
            </div>
            <div class="card">
              <div class="card-title">Weekly Sleep & Recovery</div>
              <div class="metric">${data.weeklySummary.avgSleepHours} hrs</div>
              <div class="subtext">Avg Recovery: ${data.weeklySummary.avgRecoveryPercent}% Prime</div>
            </div>
            <div class="card">
              <div class="card-title">Monthly Calorie Burn</div>
              <div class="metric">${data.monthlySummary.totalCaloriesBurned.toLocaleString()} kcal</div>
              <div class="subtext">Active Days: ${data.monthlySummary.activeDays} / ${data.monthlySummary.totalDays} Days</div>
            </div>
            <div class="card">
              <div class="card-title">Monthly Hydration</div>
              <div class="metric">${data.monthlySummary.totalHydrationLiters} Liters</div>
              <div class="subtext">Daily Avg: 2.4L Target</div>
            </div>
          </div>

          <div class="section-title">2. RECOVERY INTELLIGENCE & HEART RATE</div>
          <div class="grid">
            <div class="card">
              <div class="card-title">Recovery Capacity</div>
              <div class="metric">${data.recoveryMetrics.score}%</div>
              <div class="subtext">HRV: ${data.recoveryMetrics.hrvMs} ms | CNS Fatigue: ${data.recoveryMetrics.cnsFatiguePercent}%</div>
            </div>
            <div class="card">
              <div class="card-title">Heart Rate Telemetry</div>
              <div class="metric">${data.heartMetrics.restingBpm} BPM</div>
              <div class="subtext">Peak: ${data.heartMetrics.peakBpm} BPM | Cardio Zone: ${data.heartMetrics.cardioZoneMins} mins</div>
            </div>
          </div>

          <div class="section-title">3. NUTRITION & MOTION LAB FORM</div>
          <div class="grid">
            <div class="card">
              <div class="card-title">Meal Macro Quality</div>
              <div class="metric">${data.nutritionMetrics.qualityScore} / 100</div>
              <div class="subtext">Protein: ${data.nutritionMetrics.proteinGrams}g | Fiber: ${data.nutritionMetrics.fiberGrams}g</div>
            </div>
            <div class="card">
              <div class="card-title">Motion Lab Form Quality</div>
              <div class="metric">${data.workoutMetrics.formQualityScore} / 100</div>
              <div class="subtext">Top Lift: ${data.workoutMetrics.topExercise}</div>
            </div>
          </div>

          <div class="section-title">4. AI MEDICAL DIRECTIVES</div>
          ${data.aiDirectives.map((d) => `<div class="directive">🤖 <strong>Directive:</strong> ${d}</div>`).join('')}

          <div class="footer">
            PulseAI Performance Engine • Strictly Confidential Executive Health Report • Expo Go Certified
          </div>
        </body>
      </html>
    `;
  }

  async exportReportToPdf(data: HealthReportData): Promise<void> {
    const html = this.generateHtmlReport(data);
    const { uri } = await Print.printToFileAsync({ html });
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, {
        UTI: '.pdf',
        mimeType: 'application/pdf',
        dialogTitle: `PulseAI_Health_Report_${data.userName.replace(/\s+/g, '_')}.pdf`,
      });
    } else {
      alert(`PDF generated successfully at: ${uri}`);
    }
  }
}

export const reportRepository = new ReportRepository();
