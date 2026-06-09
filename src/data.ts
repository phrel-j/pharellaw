/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LawArticle, ChatSession, AnalysisReport, HistoryItem } from './types';

export const CAMEROON_ARTICLES: LawArticle[] = [
  {
    id: 'art23',
    title: 'Employment Contract Details / Détails du Contrat',
    topic: 'Employment Contract',
    reference: 'ARTICLE 23',
    textEn: 'An employment contract (Contrat de Travail) is an agreement by which a worker undertakes to put their professional activity under the direction and authority of an employer in return for remuneration.',
    textFr: 'Le contrat de travail est une convention par laquelle un travailleur s\'engage à mettre son activité professionnelle sous la direction et l\'autorité d\'un employeur, moyennant une rémunération.'
  },
  {
    id: 'art28',
    title: 'Probationary Period / Période d\'Essai',
    topic: 'Probation',
    reference: 'ARTICLE 28',
    textEn: 'Any probationary contract must be stipulated in writing. The maximum probation period is 6 months for managerial staff (cadres) and 3 months for non-managerial staff. Contracts including probation that exceed these periods violate Law 92/007.',
    textFr: 'Tout contrat d\'engagement à l\'essai doit être constaté par écrit. Sa durée ne peut excéder trois (3) mois pour les non-cadres et six (6) mois pour les cadres. Tout essai dépassant cette durée est nul et requalifie la relation en CDI sans essai.'
  },
  {
    id: 'art34',
    title: 'Notice Period Compensation / Indemnité de Préavis',
    topic: 'Notice Period',
    reference: 'ARTICLE 34',
    textEn: 'The termination of an employment contract of unspecified duration (CDI) is subject to prior notice by the party taking the initiative. In case of failure to respect the notice, the initiating party must pay the other party compensation equivalent to the wages and advantages of any kind that the worker would have received.',
    textFr: 'La résiliation du contrat de travail de durée indéterminée est subordonnée à un préavis donné par la partie qui prend l\'initiative. À défaut de préavis, la partie responsable doit verser une indemnité égale au salaire et aux avantages de toute nature qu\'aurait perçus le travailleur pendant le préavis.'
  },
  {
    id: 'art37',
    title: 'Severance Pay Rights / Droit à l\'Indemnité de Licenciement',
    topic: 'Severance Pay',
    reference: 'ARTICLE 37',
    textEn: 'In the event of termination of an employment contract of unspecified duration (CDI) by the employer, the worker who has completed at least two (2) years of continuous service in the enterprise is entitled to severance pay, except in cases of gross misconduct (faute lourde).',
    textFr: 'En cas de rupture du contrat de travail de durée indéterminée (CDI) par l\'employeur, le travailleur ayant accompli dans l\'entreprise une durée de service continu au moins égale à deux (2) ans a droit à une indemnité de licenciement, sauf cas de faute lourde.'
  },
  {
    id: 'art39',
    title: 'Calculation of Severance Pay / Calcul de l\'Indemnité',
    topic: 'Severance Pay Calculation',
    reference: 'ARTICLE 39',
    textEn: 'Severance pay is calculated as a percentage of the average monthly global salary of the last twelve (12) months preceding the termination, at rates of: 20% per year for the first 5 years, 25% per year for the 6th to 10th year, 30% per year for the 11th to 15th year, and 35% thereafter.',
    textFr: 'L\'indemnité de licenciement est calculée sur la base du salaire mensuel moyen global des douze (12) derniers mois d\'activité, à raison de : 20% par an pour les 5 premières années, 25% par an de la 6ème à la 10ème année, 30% par an de la 11ème à la 15ème année, et 35% par an au-delà.'
  },
  {
    id: 'art80',
    title: 'Overtime Regulations / Réglementation des Heures Supplémentaires',
    topic: 'Overtime',
    reference: 'ARTICLE 80',
    textEn: 'The statutory working schedule is 40 hours per week. Overtime hours are compensated with statutory premiums: 130% of the basic hourly rate for the first 8 hours (from the 41st to 48th hour), 140% for hours beyond 48, and 150% for hours worked on Sundays or during national holidays.',
    textFr: 'La durée légale hebdomadaire du travail est fixée à 40 heures. Les heures supplémentaires donnent lieu à une majoration de salaire : 130% du taux horaire pour les 8 premières heures (de la 41e à la 48e heure), 140% au-delà de la 48e heure, et 150% pour les heures de nuit, de dimanches et de jours fériés.'
  },
  {
    id: 'art89',
    title: 'Annual Leave Accrual / Congé Annuel',
    topic: 'Annual Leave',
    reference: 'ARTICLE 89',
    textEn: 'Workers are entitled to paid annual leave at the employer\'s expense. Leave is earned at the rate of one and a half (1.5) working days per month of actual service (18 days per full year). It increases by 2 days for mothers with dependent children under 6 years, and with the seniority of service in the company.',
    textFr: 'Le travailleur a droit à un congé payé à la charge de l\'employeur. Le congé s\'acquiert à raison d\'un jour et demi (1,5) ouvrable par mois de service effectif, soit 18 jours par an. Il est majoré de 2 jours par enfant à charge de moins de 6 ans pour les mères de famille, et selon l\'ancienneté.'
  }
];

export const INITIAL_CHAT_SESSIONS: ChatSession[] = [
  {
    id: 'session-1',
    title: 'Licenciement abusif et préavis',
    timestamp: '2026-06-09T02:20:00Z',
    messages: [
      {
        id: 'msg-1',
        sender: 'user',
        timestamp: '14:20',
        text: 'Mon employeur m\'a licencié sans préavis après 5 ans de travail. Quels sont mes droits ?'
      },
      {
        id: 'msg-2',
        sender: 'ai',
        timestamp: '14:21',
        text: 'Au regard du Code du Travail du Cameroun, un licenciement sans préavis après une ancienneté de 5 ans soulève plusieurs points critiques concernant vos droits aux indemnités. À moins d\'une faute lourde avérée, la rupture directe est illégale.',
        articles: ['ARTICLE 34', 'ARTICLE 37', 'ARTICLE 39'],
        warning: 'Le non-respect du préavis peut entraîner le versement de dommages-intérêts pour licenciement abusif si le motif n\'est pas une faute lourde.',
        isCalculationRecommendation: true
      }
    ]
  },
  {
    id: 'session-2',
    title: 'Prime d\'ancienneté et congés',
    timestamp: '2026-06-08T10:15:00Z',
    messages: [
      {
        id: 'msg-3',
        sender: 'user',
        timestamp: '10:15',
        text: 'Bonjour, comment se calcule le congé annuel d\'un salarié senior ayant 12 ans d\'ancienneté au Cameroun ?'
      },
      {
        id: 'msg-4',
        sender: 'ai',
        timestamp: '10:17',
        text: 'Pour 12 ans d\'ancienneté, vous disposez d\'un cumul légal supérieur. Le taux de base est de 1,5 jour par mois (soit 18 jours par an). En vertu de l\'Article 89 du Code du travail, les salariés bénéficient de jours de congés supplémentaires d\'ancienneté d\'au moins 2 à 4 jours supplémentaires après 10 ans d\'ancienneté dans l\'entreprise.',
        articles: ['ARTICLE 89']
      }
    ]
  }
];

export const INITIAL_REPORTS: AnalysisReport[] = [
  {
    id: 'report-8821',
    title: 'Employment Contract - Managerial Level',
    filename: 'Employment_Contract_Final.pdf',
    timestamp: '2026-06-09T03:10:00Z',
    riskScore: 40,
    compliantCount: 3,
    violationCount: 2,
    items: [
      {
        id: 'cl-1',
        title: 'Probation Period Limits',
        status: 'violation',
        reference: 'ARTICLE 28',
        textSnippet: '"The employee shall serve a mandatory trial period of seven (7) months from the commencement date..."',
        correctionRequired: 'Under Cameroon law, the maximum probation period for managerial staff (cadres) is 6 months, and non-managerial is 3 months. A trial period of 7 months exceeds this ceiling and is legally void, requalifying the relationship into a permanent contract (CDI) after the 6th month.'
      },
      {
        id: 'cl-2',
        title: 'Minimum Wage Compliance (SMIG)',
        status: 'compliant',
        reference: 'Decree No. 2023/0038/PM',
        textSnippet: '"Monthly base salary is set at 65,000 CFA Francs (XAF) excluding allowances..."',
        notes: 'The salary offered (65,000 XAF) exceeds the standard statutory SMIG scale for private business sectors.'
      },
      {
        id: 'cl-3',
        title: 'Notice Period & General Release Clause',
        status: 'violation',
        reference: 'ARTICLE 34 / 37',
        textSnippet: '"Both parties may terminate this agreement immediately without prior notice or compensation..."',
        correctionRequired: 'Immediate termination without notice is only lawful for gross misconduct (faute lourde). General termination requires a notice period based on professional category and seniority (typically 1 to 3 months) or compensation in lieu of notice.'
      },
      {
        id: 'cl-4',
        title: 'Overtime Compensation Clauses',
        status: 'compliant',
        reference: 'ARTICLE 80',
        textSnippet: '"Overtime will be compensated according to Cameroon labor code guidelines, applying 130% for first 8 hours..."',
        notes: 'Clause is compliant with Article 80 premium scaling rules.'
      },
      {
        id: 'cl-5',
        title: 'Annual Leave Allocation',
        status: 'compliant',
        reference: 'ARTICLE 89',
        textSnippet: '"The employee accumulates paid annual holidays at 1.5 working days per month of physical work..."',
        notes: 'Meets the statutory leave duration requirement of 1.8 days per cumulative month or 18 annual days.'
      }
    ]
  }
];

export const INITIAL_HISTORY: HistoryItem[] = [
  {
    id: 'hist-1',
    type: 'analysis',
    title: 'CDD Employment Contract - Douala Logistics S.A.',
    subtitle: 'Review of termination clauses and probationary periods.',
    timestamp: 'Today, 10:42 AM',
    extraInfo: '2 Risks Found',
    targetId: 'report-8821'
  },
  {
    id: 'hist-2',
    type: 'chat',
    title: 'Maternity Leave Entitlements Inquiry',
    subtitle: 'Discussion regarding 14 weeks leave duration and CNPS reimbursement procedures.',
    timestamp: 'Today, 09:15 AM',
    targetId: 'session-2'
  },
  {
    id: 'hist-3',
    type: 'calculator',
    title: 'Severance Pay: Senior Analyst (7 Years)',
    subtitle: 'Calculated severance compensation based on CDI standards.',
    timestamp: 'Yesterday, 4:30 PM',
    extraInfo: 'Total: 2,450,000 XAF',
    targetId: 'severance-analyst'
  },
  {
    id: 'hist-4',
    type: 'review',
    title: 'Staff Handbook - Health & Safety Addendum',
    subtitle: 'Policy alignment check with Decree No. 79/096 on hygiene.',
    timestamp: 'Yesterday, 11:10 AM',
    targetId: 'policy-79'
  }
];

export const FAQ_ITEMS = [
  {
    qEn: 'Can I switch between plans at any time?',
    qFr: 'Puis-je changer de forfait à tout moment ?',
    aEn: 'Yes. Upgrades to Pro or Premium plan take effect immediately, while downgrades are applied at the end of your current billing cycle. All logs and custom contract analysis records remain fully preserved.',
    aFr: 'Oui. Les surclassements vers les forfaits Pro ou Premium prennent effet immédiatement, tandis que les déclassements s\'appliquent à la fin de votre cycle de facturation actuel. Votre historique reste conservé.'
  },
  {
    qEn: 'Are the lawyer consultations confidential?',
    qFr: 'Les consultations d\'avocats sont-elles confidentielles ?',
    aEn: 'Absolutely. All direct human lawyer consultations (Strategic Plan) are conducted via encrypted channels and are subject to professional legal secrecy rules under the Cameroon Bar Association.',
    aFr: 'Absolument. Toutes les consultations d\'avocats directs (forfait premium) sont menées via des canaux cryptés et sont soumises aux règles de secret professionnel du Barreau du Cameroun.'
  },
  {
    qEn: 'How accurate are the statutory calculators?',
    qFr: 'Quelle est la précision des calculateurs statutaires ?',
    aEn: 'Our calculators strictly adhere to the letters of the Cameroon Labour Code (Law No. 92/007) and modern CNPS tax rates updated for the fiscal year 2024. However, calculations serve as premium estimates and should be cross-verified for litigation.',
    aFr: 'Nos calculateurs respectent rigoureusement les articles du Code du Travail (Loi N° 92/007) et les taux fiscaux CNPS mis à jour pour 2024. Ils fournissent des estimations précises et fiables.'
  }
];
