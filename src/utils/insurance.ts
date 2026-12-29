// The one insurance list for the whole site (from the practice, December 2026;
// Cigna DHMO, Delta Dental Premier and Dental Health Alliance confirmed 2026-12-28).
// Change plans here only; the homepage and Financing page both read this file.

export const mainPlans = [
  'Aetna',
  'Ameritas',
  'Blue Cross Blue Shield (Texas and Illinois)',
  'Cigna Dental PPO',
  'Delta Dental PPO (all states)',
  'Guardian PPO',
  'Humana PPO',
  'MetLife PPO',
  'United Concordia (including TRICARE)',
  'United Healthcare PPO',
];

export const otherPlans = [
  'Aetna Medicare',
  'American Public Life',
  'Anthem',
  'BCBS Blue Dental',
  'BCBS FEP Dental',
  'Beam',
  'Careington Benefit Solutions',
  'Centene Dental Services',
  'Cigna Dental DHMO',
  'Delta Dental Premier',
  'Dental Health Alliance',
  'Envolve Dental',
  'Equitable',
  'GEHA',
  'Lincoln Financial',
  'Meritain',
  'Mutual of Omaha',
  'Northeast Delta Dental',
  'Physicians Mutual',
  'Premera Blue Cross',
  'Principal Life Insurance',
  'Renaissance',
  'Sun Life PPO',
  'TeamCare',
  'UMR',
  'United Healthcare Dual Complete',
  'Unum',
];

export const childrensMedicaid = ['MCNA'];

export const notAccepted = [
  'Aflac',
  'DeltaCare USA',
  'DentaQuest',
  'Humana HMO',
  'MetLife HMO',
  'Medicaid plans for adults',
  'WebTPA',
];

export const allPlans = [...mainPlans, ...otherPlans].sort((a, b) => a.localeCompare(b));
