import AsyncStorage from '@react-native-async-storage/async-storage';
import { MotionAnalysisSession, JointPoint, BoneLine } from '../domain/motionTypes';

const MOTION_LAB_CACHE_KEY = '@pulseai_motion_lab_cache';

const defaultSkeletonPoints: JointPoint[] = [
  { id: 'head', name: 'Head / Neck', x: 50, y: 15, confidence: 99, color: '#38bdf8' },
  { id: 'l_shoulder', name: 'Left Shoulder', x: 38, y: 28, confidence: 98, color: '#10b981' },
  { id: 'r_shoulder', name: 'Right Shoulder', x: 62, y: 28, confidence: 98, color: '#10b981' },
  { id: 'l_elbow', name: 'Left Elbow', x: 28, y: 42, confidence: 96, color: '#38bdf8' },
  { id: 'r_elbow', name: 'Right Elbow', x: 72, y: 42, confidence: 96, color: '#38bdf8' },
  { id: 'l_wrist', name: 'Left Wrist', x: 22, y: 55, confidence: 95, color: '#34d399' },
  { id: 'r_wrist', name: 'Right Wrist', x: 78, y: 55, confidence: 95, color: '#34d399' },
  { id: 'l_hip', name: 'Left Hip', x: 42, y: 52, confidence: 98, color: '#10b981' },
  { id: 'r_hip', name: 'Right Hip', x: 58, y: 52, confidence: 98, color: '#10b981' },
  { id: 'l_knee', name: 'Left Knee', x: 40, y: 72, confidence: 97, color: '#fbbf24' },
  { id: 'r_knee', name: 'Right Knee', x: 60, y: 72, confidence: 97, color: '#fbbf24' },
  { id: 'l_ankle', name: 'Left Ankle', x: 38, y: 90, confidence: 96, color: '#38bdf8' },
  { id: 'r_ankle', name: 'Right Ankle', x: 62, y: 90, confidence: 96, color: '#38bdf8' },
];

const defaultBoneLines: BoneLine[] = [
  { fromId: 'head', toId: 'l_shoulder' },
  { fromId: 'head', toId: 'r_shoulder' },
  { fromId: 'l_shoulder', toId: 'r_shoulder' },
  { fromId: 'l_shoulder', toId: 'l_elbow' },
  { fromId: 'r_shoulder', toId: 'r_elbow' },
  { fromId: 'l_elbow', toId: 'l_wrist' },
  { fromId: 'r_elbow', toId: 'r_wrist' },
  { fromId: 'l_shoulder', toId: 'l_hip' },
  { fromId: 'r_shoulder', toId: 'r_hip' },
  { fromId: 'l_hip', toId: 'r_hip' },
  { fromId: 'l_hip', toId: 'l_knee' },
  { fromId: 'r_hip', toId: 'r_knee' },
  { fromId: 'l_knee', toId: 'l_ankle' },
  { fromId: 'r_knee', toId: 'r_ankle' },
];

const defaultSession: MotionAnalysisSession = {
  id: 'motion_session_1',
  exerciseName: 'Barbell Back Squat',
  repCount: 12,
  targetReps: 12,
  rangeOfMotionPercent: 96,
  balanceScorePercent: 94,
  qualityScore: 94,
  jointAngles: [
    { jointName: 'Knee Flexion (Bottom)', angleDegrees: 118, targetRange: '110° - 125°', status: 'optimal' },
    { jointName: 'Spine Neutrality', angleDegrees: 178, targetRange: '175° - 180°', status: 'optimal' },
    { jointName: 'Hip Hinge Angle', angleDegrees: 94, targetRange: '90° - 105°', status: 'optimal' },
    { jointName: 'Ankle Dorsiflexion', angleDegrees: 34, targetRange: '30° - 40°', status: 'optimal' },
  ],
  skeletonPoints: defaultSkeletonPoints,
  boneLines: defaultBoneLines,
  replayFrames: [
    { frameIndex: 1, timestamp: '00:01.2', label: '1. Setup & Unrack', kneeAngle: 178, spineAngle: 180 },
    { frameIndex: 2, timestamp: '00:02.8', label: '2. Eccentric Descent', kneeAngle: 145, spineAngle: 179 },
    { frameIndex: 3, timestamp: '00:04.1', label: '3. Bottom Parallel', kneeAngle: 118, spineAngle: 178 },
    { frameIndex: 4, timestamp: '00:05.5', label: '4. Concentric Ascent', kneeAngle: 152, spineAngle: 179 },
    { frameIndex: 5, timestamp: '00:06.8', label: '5. Lockout & Finish', kneeAngle: 178, spineAngle: 180 },
  ],
  recommendations: [
    'Bar path trajectory is 98% vertical. Excellent barbell alignment over mid-foot.',
    'Knee tracking shows zero valgus collapse during bottom transition.',
    'Consistent 96% range of motion achieved across all 12 repetitions.',
  ],
  createdAt: new Date().toISOString(),
};

export class MotionRepository {
  async getLatestSession(): Promise<MotionAnalysisSession> {
    try {
      const cached = await AsyncStorage.getItem(MOTION_LAB_CACHE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[MotionRepository] Cache read error:', e);
    }

    await this.saveSession(defaultSession);
    return defaultSession;
  }

  async saveSession(session: MotionAnalysisSession): Promise<void> {
    try {
      await AsyncStorage.setItem(MOTION_LAB_CACHE_KEY, JSON.stringify(session));
    } catch (e) {
      console.error('[MotionRepository] Cache write error:', e);
    }
  }

  async analyzeFrame(imageUri: string): Promise<MotionAnalysisSession> {
    const session: MotionAnalysisSession = {
      ...defaultSession,
      id: `motion_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    await this.saveSession(session);
    return session;
  }
}

export const motionRepository = new MotionRepository();
