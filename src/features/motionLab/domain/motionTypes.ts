export interface JointPoint {
  id: string;
  name: string;
  x: number; // Percentage 0 - 100
  y: number; // Percentage 0 - 100
  confidence: number; // 0 - 100
  color: string;
}

export interface BoneLine {
  fromId: string;
  toId: string;
  color?: string;
}

export interface JointAngle {
  jointName: string;
  angleDegrees: number;
  targetRange: string;
  status: 'optimal' | 'warning' | 'critical';
}

export interface ReplayFrame {
  frameIndex: number;
  timestamp: string;
  label: string; // e.g. "Eccentric Start", "Bottom Parallel", "Lockout"
  kneeAngle: number;
  spineAngle: number;
}

export interface MotionAnalysisSession {
  id: string;
  exerciseName: string;
  repCount: number;
  targetReps: number;
  rangeOfMotionPercent: number;
  balanceScorePercent: number;
  qualityScore: number; // 0 - 100
  jointAngles: JointAngle[];
  skeletonPoints: JointPoint[];
  boneLines: BoneLine[];
  replayFrames: ReplayFrame[];
  recommendations: string[];
  createdAt: string;
}
