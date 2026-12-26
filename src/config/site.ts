/**
 * サイト全体の設定ファイル
 * サイト名や説明文を変更したい場合は、このファイルの値を書き換えて保存してください。
 */
export const SITE_CONFIG = {
  /** サイト名（ヘッダー・タイトル・フッターに表示されます） */
  name: 'Clinical Evidence Notes',

  /** サイト名の補足（日本語サブタイトル） */
  subtitle: '病態・エビデンス公開リファレンス',

  /** サイトの概要説明（トップページ上部および検索エンジン向け説明文） */
  description:
    '論文執筆の背景・考察、ならびに臨床・教育の場で信頼して参照できることを目的とした、一次文献・診療ガイドラインに基づく病態・神経画像・評価指標の公開リファレンスノートです。',

  /** トップページに表示する編集方針の要点（簡潔な1文） */
  editorialNote:
    'すべての記述は査読論文・公式ガイドライン等の一次文献に基づいて整理し、未検証箇所は「要一次文献確認」と明示しています。',

  /** 大分類トラック定義（トップページのタブ表示および説明文を一元管理） */
  tracks: {
    all: {
      id: 'all',
      label: 'すべて',
      description:
        '疾患別の臨床管理エビデンスから脳機能・コネクティビティ研究ノートまで、すべての記事を横断して参照できます。',
    },
    clinical: {
      id: 'clinical',
      label: '疾患・臨床管理',
      description:
        '循環器・ICU・脳神経・呼吸器などの疾患別エビデンスと臨床管理',
    },
    connectivity: {
      id: 'connectivity',
      label: '脳機能・コネクティビティ',
      description:
        'EEG/MEG・fMRI・Disconnectome等による高次脳機能の分別・詳細評価とリハ応用',
    },
  } as const,

  /** 定義済みの領域カテゴリ（絞り込みボタンの表示順） */
  categories: [
    '循環器・心不全',
    'ICU・集中治療',
    '呼吸器',
    '脳神経',
    '認知機能',
    '評価法・研究手法',
  ] as const,

  /** 定義済みの記事タイプタグ（絞り込みボタンの表示順。# は画面表示時に自動付与） */
  tags: [
    '疫学・病態',
    '神経画像',
    'コネクティビティ',
    '先行研究',
    'ガイドライン・基準',
    '評価指標',
  ] as const,

  /** 著作権・フッター表記 */
  copyrightHolder: 'Clinical Evidence Notes',
};

export type TrackId = 'clinical' | 'connectivity';
export type TrackFilterId = 'all' | TrackId;
