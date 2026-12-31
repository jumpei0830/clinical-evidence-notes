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
  disease_group?: string;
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
  '循環器疾患',
  '呼吸器疾患',
  '集中治療・ICU',
  '運動器・整形・リウマチ',
  '老年・認知症・嚥下',
  '神経変性・難病',
  '神経外傷・脊髄損傷',
  'がん・リンパ浮腫',
  '腎・代謝内分泌疾患',
  '小児・発達障害',
  '精神疾患',
  '慢性疼痛・骨盤底・熱傷・他',
  '作業療法 (OT) 横断・固有',
] as const;

/**
 * Normalize fine-grained disease labels into clean clinical sub-groups within each domain
 * so users can filter diseases intuitively via sub-chips.
 */
export function deriveDiseaseGroup(domain: string, disease: string): string {
  const s = disease;
  if (domain === '脳血管疾患') return '脳卒中';
  if (domain === '神経外傷・脊髄損傷') {
    if (s.includes('外傷性脳損傷') || s.includes('TBI')) return '外傷性脳損傷 (TBI)';
    return '脊髄損傷 (SCI / iSCI)';
  }
  if (domain === '神経変性・難病') {
    if (s.includes('パーキンソン')) return 'パーキンソン病';
    if (s.includes('多発性硬化症') || s.includes('MS')) return '多発性硬化症 (MS)';
    return 'ALS / 運動ニューロン疾患';
  }
  if (domain === '老年・認知症・嚥下') {
    if (s.includes('認知症') || s.includes('アルツハイマー') || s.includes('認知機能')) return '認知症・MCI';
    if (s.includes('サルコペニア')) return 'サルコペニア';
    if (s.includes('フレイル')) return 'フレイル';
    if (s.includes('転倒')) return '転倒予防';
    return '摂食嚥下障害';
  }
  if (domain === '循環器疾患') {
    if (s.includes('心不全')) return '心不全';
    if (s.includes('末梢動脈') || s.includes('PAD') || s.includes('CLTI')) return '末梢動脈疾患 (PAD / CLTI)';
    if (s.includes('虚血性') || s.includes('冠症候群')) return '虚血性心疾患 (CCS)';
    if (s.includes('心臓手術') || s.includes('大動脈')) return '心臓手術後・大動脈疾患';
    return '心血管疾患全般';
  }
  if (domain === '呼吸器疾患') {
    if (s.includes('COPD')) return 'COPD';
    if (s.includes('間質性肺疾患') || s.includes('ILD')) return '間質性肺疾患 (ILD)';
    if (s.includes('肺高血圧') || s.includes('PH')) return '肺高血圧症 (PH)';
    return '慢性呼吸器疾患全般';
  }
  if (domain === '集中治療・ICU') {
    if (s.includes('敗血症') || s.includes('PICS')) return '敗血症・PICS対策';
    return 'ICU重症患者・人工呼吸管理';
  }
  if (domain === '運動器・整形・リウマチ') {
    if (s.includes('関節リウマチ')) return '関節リウマチ (RA)';
    if (s.includes('大腿骨')) return '大腿骨近位部骨折';
    if (s.includes('腰痛')) return '急性・慢性腰痛';
    if (s.includes('TKA') || s.includes('人工')) return '人工関節術後・その他';
    return '変形性関節症 (膝・股・手)';
  }
  if (domain === 'がん・リンパ浮腫') {
    if (s.includes('リンパ浮腫')) return 'リンパ浮腫';
    if (s.includes('乳がん')) return '乳がん';
    if (s.includes('肺がん')) return '肺がん（周術期）';
    if (s.includes('進行がん') || s.includes('骨転移')) return '進行がん・骨転移';
    return 'がん全般・サバイバー';
  }
  if (domain === '腎・代謝内分泌疾患') {
    if (s.includes('糖尿病')) return '糖尿病 (1型・2型)';
    if (s.includes('血液透析')) return '血液透析 (透析期CKD)';
    if (s.includes('移植')) return '腎移植後・腹膜透析';
    return '保存期CKD・腎疾患全般';
  }
  if (domain === '小児・発達障害') {
    if (s.includes('脳性麻痺')) return '脳性麻痺';
    if (s.includes('協調運動') || s.includes('DCD')) return '発達性協調運動症 (DCD)';
    return '自閉スペクトラム症 (ASD)・発達障害';
  }
  if (domain === '精神疾患') {
    if (s.includes('統合失調症')) return '統合失調症・精神病性障害';
    if (s.includes('うつ病')) return 'うつ病';
    return '重度精神疾患全般 (SMI)';
  }
  if (domain === '慢性疼痛・骨盤底・熱傷・他') {
    if (s.includes('線維筋痛症')) return '線維筋痛症';
    if (s.includes('疼痛')) return '慢性疼痛';
    if (s.includes('尿失禁') || s.includes('下部尿路')) return '尿失禁・骨盤底障害';
    if (s.includes('熱傷')) return '熱傷';
    return 'COVID-19罹患後症状 (Long COVID)';
  }
  if (domain === '作業療法 (OT) 横断・固有') {
    if (s.includes('認知症') || s.includes('アルツハイマー')) return '認知症 OT';
    if (s.includes('脳卒中')) return '脳卒中 OT';
    if (s.includes('DCD') || s.includes('ASD') || s.includes('脳性麻痺')) return '小児・発達 OT';
    return '慢性疾患・高齢者住環境 OT';
  }
  return disease;
}

export const REHAB_GUIDELINES: RehabGuidelineItem[] = (
  rawGuidelines as RehabGuidelineItem[]
).map((item) => ({
  ...item,
  disease_group: deriveDiseaseGroup(item.domain, item.disease),
}));
