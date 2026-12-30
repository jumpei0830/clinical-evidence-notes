import rawGuidelines from './rehab-guidelines.json';

export type UnifiedTierId = 'T1' | 'T2' | 'T3' | 'T4';
export type UnifiedEvidenceId =
  | 'High'
  | 'Moderate'
  | 'Low'
  | 'VeryLow_or_Expert'
  | 'Not_Specified';

export interface RehabGuidelineItem {
  id: string;
  domain: string;
  disease: string;
  region: '国内' | '海外';
  country_or_org: string;
  guideline_name: string;
  year: number;
  grading_system: string;
  grading_family: string;
  intervention_category: string;
  intervention_group: string;
  is_ot_specific: boolean;
  recommendation_title: string;
  recommendation_summary: string;
  original_grade: string;
  original_evidence: string;
  unified_tier: UnifiedTierId;
  unified_evidence: UnifiedEvidenceId;
  clinical_notes: string;
  source_url: string;
}

export interface TierMeta {
  id: UnifiedTierId;
  short: string;
  title: string;
  sub: string;
  description: string;
  color: string;
  heatRgb: string;
}

export interface EvidenceMeta {
  id: UnifiedEvidenceId;
  label: string;
  short: string;
}

export const TIER_DEFINITIONS: readonly TierMeta[] = [
  {
    id: 'T1',
    short: 'T1',
    title: '最優先・確立',
    sub: '強い推奨 × 高〜中エビデンス',
    description:
      '標準治療として実施が強く推奨され、高〜中等度の科学的根拠がある介入（Class I / 推奨1 / 推奨度A 等）',
    color: '#145338',
    heatRgb: '20, 83, 56',
  },
  {
    id: 'T2',
    short: 'T2',
    title: '臨床標準・合意',
    sub: '強い推奨 × 低エビデンス／合意／非明示',
    description:
      '強い推奨だがエビデンス確実性が低・専門家合意（GPS）または原典本文で個別等級非明示の介入',
    color: '#1d5278',
    heatRgb: '29, 82, 120',
  },
  {
    id: 'T3',
    short: 'T3',
    title: '条件付き・提案',
    sub: '弱い推奨・考慮・選択肢',
    description:
      '患者の状態・目標・価値観・資源を踏まえ個別適応を検討する介入（Class IIa/IIb / 推奨2 / Consider 等）',
    color: '#8a5a00',
    heatRgb: '138, 90, 0',
  },
  {
    id: 'T4',
    short: 'T4',
    title: '非推奨・禁忌／根拠不十分',
    sub: '実施しない推奨・有害・根拠不足',
    description:
      '実施しないことが推奨される、または現時点で有効性の根拠が不十分な介入（Class III / Do not offer / Red 等）',
    color: '#9e2a35',
    heatRgb: '158, 42, 53',
  },
] as const;

export const EVIDENCE_DEFINITIONS: readonly EvidenceMeta[] = [
  { id: 'High', label: '高 (High)', short: '高' },
  { id: 'Moderate', label: '中 (Moderate)', short: '中' },
  { id: 'Low', label: '低 (Low)', short: '低' },
  { id: 'VeryLow_or_Expert', label: '極低・合意', short: '極低/合意' },
  { id: 'Not_Specified', label: '原典非明示', short: '非明示' },
] as const;

export const DOMAIN_ORDER: readonly string[] = [
  '脳血管疾患',
  '神経外傷・脊髄損傷',
  '神経変性・難病',
  '老年・認知症・嚥下',
  '循環器疾患',
  '呼吸器疾患',
  '集中治療・ICU',
  '運動器・整形・リウマチ',
  'がん・リンパ浮腫',
  '腎・代謝内分泌疾患',
  '小児・発達障害',
  '精神疾患',
  '慢性疼痛・骨盤底・熱傷・他',
  '作業療法 (OT) 横断・固有',
] as const;

export const REHAB_GUIDELINES: RehabGuidelineItem[] =
  rawGuidelines as RehabGuidelineItem[];
