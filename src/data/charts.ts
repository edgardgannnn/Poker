export type ChartGroupId = 'utg' | 'utg1' | 'lj' | 'hj' | 'co' | 'utg1-rfi' | 'lj-rfi' | 'hj-rfi' | 'co-rfi' | 'btn-rfi' | 'sb-rfi';

export type ViewMode = string;

export interface ChartEntry {
  id: string;
  shortLabel: string;
  title: string;
  src: string;
  allInPct: string;
  allInCombos: number;
  callPct: string;
  callCombos: number;
  foldPct: string;
  foldCombos: number;
}

export interface PrimaryActionMeta {
  label: string;
  shortLabel: string;
  bgClass: string;
  textClass: string;
  hoverBorderClass: string;
}

export const ALL_IN_ACTION: PrimaryActionMeta = {
  label: 'All-in',
  shortLabel: 'AI',
  bgClass: 'bg-action-allin',
  textClass: 'text-action-allin',
  hoverBorderClass: 'hover:border-action-allin/55',
};

export const RAISE_3X_ACTION: PrimaryActionMeta = {
  label: 'Raise 3x',
  shortLabel: '3x',
  bgClass: 'bg-action-raise',
  textClass: 'text-action-raise',
  hoverBorderClass: 'hover:border-action-raise/55',
};

export const RAISE_4X_ACTION: PrimaryActionMeta = {
  label: 'Raise 4x',
  shortLabel: '4x',
  bgClass: 'bg-action-raise',
  textClass: 'text-action-raise',
  hoverBorderClass: 'hover:border-action-raise/55',
};

export interface ChartGroup {
  id: ChartGroupId;
  label: string;
  positionsSummary: string;
  charts: ChartEntry[];
  primaryAction?: PrimaryActionMeta;
}

export const CO_VS_3BET_GROUP: ChartGroup = {
  id: 'co',
  label: 'CO vs 3bet',
  positionsSummary: 'BTN · SB · BB',
  charts: [
    {
      id: 'btn',
      shortLabel: 'BTN',
      title: '50bb · CO vs. 3bet от BTN',
      src: '/assets/aistudio/CO_vs_BTN_92536456.png',
      allInPct: '17.5%',
      allInCombos: 86,
      callPct: '46.5%',
      callCombos: 227,
      foldPct: '36%',
      foldCombos: 176,
    },
    {
      id: 'sb',
      shortLabel: 'SB',
      title: '50bb · CO vs. 3bet от SB',
      src: '/assets/aistudio/CO_vs_SB_fba2442a.png',
      allInPct: '10.2%',
      allInCombos: 50,
      callPct: '44%',
      callCombos: 215,
      foldPct: '45.8%',
      foldCombos: 224,
    },
    {
      id: 'bb',
      shortLabel: 'BB',
      title: '50bb · CO vs. 3bet от BB',
      src: '/assets/aistudio/CO_vs_BB_4f22c306.png',
      allInPct: '7.3%',
      allInCombos: 36,
      callPct: '46.8%',
      callCombos: 229,
      foldPct: '45.8%',
      foldCombos: 224,
    },
  ],
};

export const HJ_VS_3BET_GROUP: ChartGroup = {
  id: 'hj',
  label: 'HJ vs 3bet',
  positionsSummary: 'CO · BTN · SB · BB',
  charts: [
    {
      id: 'co',
      shortLabel: 'CO',
      title: '50bb · HJ vs. 3bet от CO',
      src: '/assets/aistudio/HJ_vs_CO_12da6f95.png',
      allInPct: '18.7%',
      allInCombos: 68,
      callPct: '47.7%',
      callCombos: 172,
      foldPct: '33.6%',
      foldCombos: 121,
    },
    {
      id: 'btn',
      shortLabel: 'BTN',
      title: '50bb · HJ vs. 3bet от BTN',
      src: '/assets/aistudio/HJ_vs_BTN_a96c092e.png',
      allInPct: '17.3%',
      allInCombos: 62,
      callPct: '55.5%',
      callCombos: 201,
      foldPct: '27.1%',
      foldCombos: 98,
    },
    {
      id: 'sb',
      shortLabel: 'SB',
      title: '50bb · HJ vs. 3bet от SB',
      src: '/assets/aistudio/HJ_vs_SB_458be75d.png',
      allInPct: '10.6%',
      allInCombos: 38,
      callPct: '45.7%',
      callCombos: 165,
      foldPct: '43.8%',
      foldCombos: 158,
    },
    {
      id: 'bb',
      shortLabel: 'BB',
      title: '50bb · HJ vs. 3bet от BB',
      src: '/assets/aistudio/HJ_vs_BB_12734eb1.png',
      allInPct: '7.2%',
      allInCombos: 26,
      callPct: '47.8%',
      callCombos: 172,
      foldPct: '45%',
      foldCombos: 163,
    },
  ],
};

export const LJ_VS_3BET_GROUP: ChartGroup = {
  id: 'lj',
  label: 'LJ vs 3bet',
  positionsSummary: 'HJ · CO · BTN · SB · BB',
  charts: [
    {
      id: 'hj',
      shortLabel: 'HJ',
      title: '50bb · LJ vs. 3bet от HJ',
      src: '/assets/aistudio/LJ_vs_3bet_HJ_50_bb__e6445dda.png',
      allInPct: '19.8%',
      allInCombos: 59,
      callPct: '44.9%',
      callCombos: 134,
      foldPct: '35.3%',
      foldCombos: 106,
    },
    {
      id: 'co',
      shortLabel: 'CO',
      title: '50bb · LJ vs. 3bet от CO',
      src: '/assets/aistudio/LJ_vs_3bet_CO_50_bb_379d4fdd.png',
      allInPct: '18.9%',
      allInCombos: 56,
      callPct: '51.9%',
      callCombos: 155,
      foldPct: '29.2%',
      foldCombos: 88,
    },
    {
      id: 'btn',
      shortLabel: 'BTN',
      title: '50bb · LJ vs. 3bet от BTN',
      src: '/assets/aistudio/LJ_vs_3bet_BTN_50_bb_bf1ca033.png',
      allInPct: '18%',
      allInCombos: 54,
      callPct: '55.5%',
      callCombos: 166,
      foldPct: '26.5%',
      foldCombos: 79,
    },
    {
      id: 'sb',
      shortLabel: 'SB',
      title: '50bb · LJ vs. 3bet от SB',
      src: '/assets/aistudio/LJ_vs_3bet_SB_50_bb_f2ce3d04.png',
      allInPct: '11.4%',
      allInCombos: 34,
      callPct: '44.5%',
      callCombos: 133,
      foldPct: '44.1%',
      foldCombos: 132,
    },
    {
      id: 'bb',
      shortLabel: 'BB',
      title: '50bb · LJ vs. 3bet от BB',
      src: '/assets/aistudio/LJ_vs_3bet_BB_50_bb_ef7bb3d3.png',
      allInPct: '7%',
      allInCombos: 21,
      callPct: '48.8%',
      callCombos: 146,
      foldPct: '44.2%',
      foldCombos: 132,
    },
  ],
};

export const UTG_VS_3BET_GROUP: ChartGroup = {
  id: 'utg',
  label: 'UTG vs 3bet',
  positionsSummary: 'UTG+1 · LJ · HJ · CO · BTN · SB · BB',
  charts: [
    {
      id: 'utg1',
      shortLabel: 'UTG+1',
      title: '50bb · EP2 vs. 3bet от MP',
      src: '/assets/aistudio/UTG_vs_3_bet_UTG-1_50_bb_f92e23c9.png',
      allInPct: '20.5%',
      allInCombos: 44,
      callPct: '38.5%',
      callCombos: 82,
      foldPct: '41%',
      foldCombos: 88,
    },
    {
      id: 'lj',
      shortLabel: 'LJ',
      title: '50bb · EP2 vs. 3bet от LJ',
      src: '/assets/aistudio/UTG_vs_3bet_LJ_50_bb_e12b6c53.png',
      allInPct: '20.8%',
      allInCombos: 44,
      callPct: '41%',
      callCombos: 88,
      foldPct: '38.2%',
      foldCombos: 82,
    },
    {
      id: 'hj',
      shortLabel: 'HJ',
      title: '50bb · EP2 vs. 3bet от HJ',
      src: '/assets/aistudio/UTG_vs_3bet_HJ_50_bb_4499e673.png',
      allInPct: '20.6%',
      allInCombos: 44,
      callPct: '45.1%',
      callCombos: 96,
      foldPct: '34.3%',
      foldCombos: 74,
    },
    {
      id: 'co',
      shortLabel: 'CO',
      title: '50bb · EP2 vs. 3bet от CO',
      src: '/assets/aistudio/UTG_vs_CO_50_bb_4e8c0d01.png',
      allInPct: '19.1%',
      allInCombos: 41,
      callPct: '52.3%',
      callCombos: 112,
      foldPct: '28.6%',
      foldCombos: 61,
    },
    {
      id: 'btn',
      shortLabel: 'BTN',
      title: '50bb · EP2 vs. 3bet от BTN',
      src: '/assets/aistudio/UTG_vs_BTN_50_bb__642c5696.png',
      allInPct: '18.2%',
      allInCombos: 39,
      callPct: '56.4%',
      callCombos: 121,
      foldPct: '25.4%',
      foldCombos: 54,
    },
    {
      id: 'sb',
      shortLabel: 'SB',
      title: '50bb · EP2 vs. 3bet от SB',
      src: '/assets/aistudio/UTG_vs_SB_50_bb_9a96d81b.png',
      allInPct: '10.2%',
      allInCombos: 22,
      callPct: '47.9%',
      callCombos: 102,
      foldPct: '41.9%',
      foldCombos: 90,
    },
    {
      id: 'bb',
      shortLabel: 'BB',
      title: '50bb · EP2 vs. 3bet от BB',
      src: '/assets/aistudio/UTG_vs_BB_50_bb_a2cc60dd.png',
      allInPct: '7.5%',
      allInCombos: 16,
      callPct: '47.9%',
      callCombos: 103,
      foldPct: '44.6%',
      foldCombos: 95,
    },
  ],
};

export const UTG1_VS_3BET_GROUP: ChartGroup = {
  id: 'utg1',
  label: 'UTG-1 vs 3bet',
  positionsSummary: 'LJ · HJ · CO · BTN · SB · BB',
  charts: [
    {
      id: 'lj',
      shortLabel: 'LJ',
      title: '50bb · MP vs. 3bet от LJ',
      src: '/assets/aistudio/UTG-1_vs_3bet_LJ_50_bb_fae4f8f2.png',
      allInPct: '21.3%',
      allInCombos: 52,
      callPct: '40.1%',
      callCombos: 98,
      foldPct: '38.6%',
      foldCombos: 95,
    },
    {
      id: 'hj',
      shortLabel: 'HJ',
      title: '50bb · MP vs. 3bet от HJ',
      src: '/assets/aistudio/UTG-1_vs_3bet_HJ_50_bb_f018df65.png',
      allInPct: '20.8%',
      allInCombos: 51,
      callPct: '44.9%',
      callCombos: 110,
      foldPct: '34.3%',
      foldCombos: 84,
    },
    {
      id: 'co',
      shortLabel: 'CO',
      title: '50bb · MP vs. 3bet от CO',
      src: '/assets/aistudio/UTG-1_vs_CO_50_bb__67c812cd.png',
      allInPct: '19.1%',
      allInCombos: 47,
      callPct: '52.5%',
      callCombos: 129,
      foldPct: '28.4%',
      foldCombos: 69,
    },
    {
      id: 'btn',
      shortLabel: 'BTN',
      title: '50bb · MP vs. 3bet от BTN',
      src: '/assets/aistudio/UTG-1_vs_BTN_50_bb_41ccc6d3.png',
      allInPct: '18.4%',
      allInCombos: 45,
      callPct: '56.6%',
      callCombos: 139,
      foldPct: '25%',
      foldCombos: 61,
    },
    {
      id: 'sb',
      shortLabel: 'SB',
      title: '50bb · MP vs. 3bet от SB',
      src: '/assets/aistudio/UTG-1_vs_SB_50_bb_845bd0b6.png',
      allInPct: '10.5%',
      allInCombos: 26,
      callPct: '46.5%',
      callCombos: 114,
      foldPct: '43%',
      foldCombos: 105,
    },
    {
      id: 'bb',
      shortLabel: 'BB',
      title: '50bb · MP vs. 3bet от BB',
      src: '/assets/aistudio/UTG-1_vs_3_bet_BB_50_bb_310d79f6.png',
      allInPct: '7.2%',
      allInCombos: 18,
      callPct: '48.5%',
      callCombos: 119,
      foldPct: '44.3%',
      foldCombos: 108,
    },
  ],
};

export const CHART_GROUPS: ChartGroup[] = [
  UTG_VS_3BET_GROUP,
  UTG1_VS_3BET_GROUP,
  LJ_VS_3BET_GROUP,
  HJ_VS_3BET_GROUP,
  CO_VS_3BET_GROUP,
];

export const ALL_VILLAIN_COLUMNS: Array<{ id: string; label: string }> = [
  { id: 'utg1', label: 'UTG+1' },
  { id: 'lj', label: 'LJ' },
  { id: 'hj', label: 'HJ' },
  { id: 'co', label: 'CO' },
  { id: 'btn', label: 'BTN' },
  { id: 'sb', label: 'SB' },
  { id: 'bb', label: 'BB' },
];

export const TOTAL_CHARTS_COUNT = CHART_GROUPS.reduce(
  (sum, group) => sum + group.charts.length,
  0,
);

export function parsePct(pct: string): number {
  const value = Number.parseFloat(pct.replace('%', ''));
  return Number.isFinite(value) ? value : 0;
}

export interface GroupSummary {
  allInPct: number;
  callPct: number;
  foldPct: number;
  totalCombos: number;
}

export function getGroupSummary(group: ChartGroup): GroupSummary {
  let allIn = 0;
  let call = 0;
  let fold = 0;

  for (const chart of group.charts) {
    allIn += chart.allInCombos;
    call += chart.callCombos;
    fold += chart.foldCombos;
  }

  const total = allIn + call + fold;
  if (total === 0) {
    return { allInPct: 0, callPct: 0, foldPct: 0, totalCombos: 0 };
  }

  return {
    allInPct: (allIn / total) * 100,
    callPct: (call / total) * 100,
    foldPct: (fold / total) * 100,
    totalCombos: total,
  };
}

export const BTN_VS_RFI_GROUP: ChartGroup = {
  id: 'btn-rfi',
  label: 'BTN vs rfi',
  positionsSummary: 'UTG · UTG+1 · LJ · HJ · CO',
  primaryAction: RAISE_3X_ACTION,
  charts: [
    {
      id: 'utg',
      shortLabel: 'UTG',
      title: '50bb · BTN vs. RFI от EP2',
      src: '/assets/aistudio/BTN_vs_UTG_d083b025.png',
      allInPct: '6.6%',
      allInCombos: 87,
      callPct: '13.8%',
      callCombos: 183,
      foldPct: '79.7%',
      foldCombos: 1056,
    },
    {
      id: 'utg1',
      shortLabel: 'UTG+1',
      title: '50bb · BTN vs. RFI от MP',
      src: '/assets/aistudio/BTN_vs_UTG1_57660683.png',
      allInPct: '7.5%',
      allInCombos: 100,
      callPct: '13.4%',
      callCombos: 178,
      foldPct: '79%',
      foldCombos: 1048,
    },
    {
      id: 'lj',
      shortLabel: 'LJ',
      title: '50bb · BTN vs. RFI от LJ',
      src: '/assets/aistudio/BTN_vs_LJ_d3927c7c.png',
      allInPct: '8.5%',
      allInCombos: 112,
      callPct: '13.8%',
      callCombos: 182,
      foldPct: '77.8%',
      foldCombos: 1032,
    },
    {
      id: 'hj',
      shortLabel: 'HJ',
      title: '50bb · BTN vs. RFI от HJ',
      src: '/assets/aistudio/BTN_vs_HJ_893bd127.png',
      allInPct: '9.8%',
      allInCombos: 129,
      callPct: '14.4%',
      callCombos: 191,
      foldPct: '75.8%',
      foldCombos: 1006,
    },
    {
      id: 'co',
      shortLabel: 'CO',
      title: '50bb · BTN vs. RFI от CO',
      src: '/assets/aistudio/BTN_vs_CO_a5bca21b.png',
      allInPct: '11%',
      allInCombos: 145,
      callPct: '16.3%',
      callCombos: 216,
      foldPct: '72.8%',
      foldCombos: 965,
    },
  ],
};

export const CO_VS_RFI_GROUP: ChartGroup = {
  id: 'co-rfi',
  label: 'CO vs rfi',
  positionsSummary: 'UTG · UTG+1 · LJ · HJ',
  primaryAction: RAISE_3X_ACTION,
  charts: [
    {
      id: 'utg',
      shortLabel: 'UTG',
      title: '50bb · CO vs. RFI от EP2',
      src: '/assets/aistudio/CO_vs_UTG_31fc0739.png',
      allInPct: '6.5%',
      allInCombos: 86,
      callPct: '10.3%',
      callCombos: 136,
      foldPct: '83.3%',
      foldCombos: 1104,
    },
    {
      id: 'utg1',
      shortLabel: 'UTG+1',
      title: '50bb · CO vs. RFI от MP',
      src: '/assets/aistudio/CO_vs_UTG1_2249f5e8.png',
      allInPct: '7.5%',
      allInCombos: 99,
      callPct: '9.8%',
      callCombos: 130,
      foldPct: '82.8%',
      foldCombos: 1097,
    },
    {
      id: 'lj',
      shortLabel: 'LJ',
      title: '50bb · CO vs. RFI от LJ',
      src: '/assets/aistudio/CO_vs_LJ_82dd6e7a.png',
      allInPct: '8.3%',
      allInCombos: 110,
      callPct: '9.7%',
      callCombos: 129,
      foldPct: '82%',
      foldCombos: 1087,
    },
    {
      id: 'hj',
      shortLabel: 'HJ',
      title: '50bb · CO vs. RFI от HJ',
      src: '/assets/aistudio/CO_vs_HJ_f72d5b94.png',
      allInPct: '9.7%',
      allInCombos: 128,
      callPct: '9.1%',
      callCombos: 121,
      foldPct: '81.2%',
      foldCombos: 1077,
    },
  ],
};

export const HJ_VS_RFI_GROUP: ChartGroup = {
  id: 'hj-rfi',
  label: 'HJ vs rfi',
  positionsSummary: 'UTG · UTG+1 · LJ',
  primaryAction: RAISE_3X_ACTION,
  charts: [
    {
      id: 'utg',
      shortLabel: 'UTG',
      title: '50bb · HJ vs. RFI от EP2',
      src: '/assets/aistudio/HJ_vs_UTG_1547170f.png',
      allInPct: '6.6%',
      allInCombos: 88,
      callPct: '6.6%',
      callCombos: 88,
      foldPct: '86.8%',
      foldCombos: 1150,
    },
    {
      id: 'utg1',
      shortLabel: 'UTG+1',
      title: '50bb · HJ vs. RFI от MP',
      src: '/assets/aistudio/HJ_vs_UTG-1_5ea2fb6f.png',
      allInPct: '7.5%',
      allInCombos: 100,
      callPct: '5.8%',
      callCombos: 77,
      foldPct: '86.7%',
      foldCombos: 1149,
    },
    {
      id: 'lj',
      shortLabel: 'LJ',
      title: '50bb · HJ vs. RFI от LJ',
      src: '/assets/aistudio/HJ_vs_LJ_fcdfc618.png',
      allInPct: '8.5%',
      allInCombos: 113,
      callPct: '5.6%',
      callCombos: 74,
      foldPct: '85.9%',
      foldCombos: 1139,
    },
  ],
};

export const SB_VS_RFI_GROUP: ChartGroup = {
  id: 'sb-rfi',
  label: 'SB vs rfi',
  positionsSummary: 'UTG · UTG+1 · LJ · HJ · CO · BTN',
  primaryAction: RAISE_4X_ACTION,
  charts: [
    {
      id: 'utg',
      shortLabel: 'UTG',
      title: '50bb · SB vs. RFI от EP2',
      src: '/assets/aistudio/SB_vs_UTG_0d087375.png',
      allInPct: '6.7%',
      allInCombos: 89,
      callPct: '13.9%',
      callCombos: 185,
      foldPct: '79.4%',
      foldCombos: 1052,
    },
    {
      id: 'utg1',
      shortLabel: 'UTG+1',
      title: '50bb · SB vs. RFI от MP',
      src: '/assets/aistudio/SB_vs_UTG1_d6b071a8.png',
      allInPct: '7.4%',
      allInCombos: 99,
      callPct: '14%',
      callCombos: 186,
      foldPct: '78.5%',
      foldCombos: 1041,
    },
    {
      id: 'lj',
      shortLabel: 'LJ',
      title: '50bb · SB vs. RFI от LJ',
      src: '/assets/aistudio/SB_vs_LJ_70997860.png',
      allInPct: '8.3%',
      allInCombos: 110,
      callPct: '15.4%',
      callCombos: 204,
      foldPct: '76.4%',
      foldCombos: 1012,
    },
    {
      id: 'hj',
      shortLabel: 'HJ',
      title: '50bb · SB vs. RFI от HJ',
      src: '/assets/aistudio/SB_vs_HJ_048a6cfd.png',
      allInPct: '9.4%',
      allInCombos: 124,
      callPct: '16.7%',
      callCombos: 222,
      foldPct: '73.9%',
      foldCombos: 980,
    },
    {
      id: 'co',
      shortLabel: 'CO',
      title: '50bb · SB vs. RFI от CO',
      src: '/assets/aistudio/SB_vs_CO_d26bd078.png',
      allInPct: '11.7%',
      allInCombos: 155,
      callPct: '16.7%',
      callCombos: 221,
      foldPct: '71.7%',
      foldCombos: 950,
    },
    {
      id: 'btn',
      shortLabel: 'BTN',
      title: '50bb · SB vs. RFI от BTN',
      src: '/assets/aistudio/SB_vs_BTN_6b89efbc.png',
      allInPct: '14.8%',
      allInCombos: 196,
      callPct: '18.6%',
      callCombos: 247,
      foldPct: '66.6%',
      foldCombos: 883,
    },
  ],
};

export const LJ_VS_RFI_GROUP: ChartGroup = {
  id: 'lj-rfi',
  label: 'LJ vs rfi',
  positionsSummary: 'UTG · UTG+1',
  primaryAction: RAISE_3X_ACTION,
  charts: [
    {
      id: 'utg',
      shortLabel: 'UTG',
      title: '50bb · LJ vs. RFI от EP2',
      src: '/assets/aistudio/LJ_vs_UTG_7ba58b04.png',
      allInPct: '6.4%',
      allInCombos: 86,
      callPct: '4.6%',
      callCombos: 61,
      foldPct: '88.9%',
      foldCombos: 1179,
    },
    {
      id: 'utg1',
      shortLabel: 'UTG+1',
      title: '50bb · LJ vs. RFI от MP',
      src: '/assets/aistudio/LJ_vs_UTG1_63fdde67.png',
      allInPct: '7.5%',
      allInCombos: 100,
      callPct: '3.5%',
      callCombos: 46,
      foldPct: '89%',
      foldCombos: 1180,
    },
  ],
};

export const UTG1_VS_RFI_GROUP: ChartGroup = {
  id: 'utg1-rfi',
  label: 'UTG-1 vs rfi',
  positionsSummary: 'UTG',
  primaryAction: RAISE_3X_ACTION,
  charts: [
    {
      id: 'utg',
      shortLabel: 'UTG',
      title: '50bb · MP vs. RFI от EP2',
      src: '/assets/aistudio/UTG1_vs_UTG_34955b36.png',
      allInPct: '6.2%',
      allInCombos: 83,
      callPct: '3.6%',
      callCombos: 47,
      foldPct: '90.2%',
      foldCombos: 1196,
    },
  ],
};

export const COLD_CALL_3BET_GROUPS: ChartGroup[] = [
  UTG1_VS_RFI_GROUP,
  LJ_VS_RFI_GROUP,
  HJ_VS_RFI_GROUP,
  CO_VS_RFI_GROUP,
  BTN_VS_RFI_GROUP,
  SB_VS_RFI_GROUP,
];

export const COLD_CALL_CHARTS_COUNT = COLD_CALL_3BET_GROUPS.reduce(
  (sum, group) => sum + group.charts.length,
  0,
);

export function getAllGroupsSummary(
  groups: ChartGroup[] = CHART_GROUPS,
): GroupSummary {
  let allIn = 0;
  let call = 0;
  let fold = 0;

  for (const group of groups) {
    for (const chart of group.charts) {
      allIn += chart.allInCombos;
      call += chart.callCombos;
      fold += chart.foldCombos;
    }
  }

  const total = allIn + call + fold;
  if (total === 0) {
    return { allInPct: 0, callPct: 0, foldPct: 0, totalCombos: 0 };
  }

  return {
    allInPct: (allIn / total) * 100,
    callPct: (call / total) * 100,
    foldPct: (fold / total) * 100,
    totalCombos: total,
  };
}

export function formatPct(value: number): string {
  return `${value.toFixed(1)}%`;
}
