/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Statutory Overtime calculator for Cameroon Labour Code Article 80
// 40 hours standard work week
// Hours in range 41-48: +130% rate
// Hours above 48: +140% rate
// Hours on Sunday/Holiday/Night: +150% rate
export function calculateOvertime(
  hourlyRate: number,
  hours130: number,
  hours140: number,
  hours150: number = 0
): {
  pay130: number;
  pay140: number;
  pay150: number;
  totalPay: number;
} {
  const r = Math.max(0, hourlyRate);
  const pay130 = Math.max(0, hours130) * r * 1.3;
  const pay140 = Math.max(0, hours140) * r * 1.4;
  const pay150 = Math.max(0, hours150) * r * 1.5;
  const totalPay = pay130 + pay140 + pay150;

  return {
    pay130: Math.round(pay130),
    pay140: Math.round(pay140),
    pay150: Math.round(pay150),
    totalPay: Math.round(totalPay)
  };
}

// Statutory Severance calculation (Cameroon Labour Code Article 39)
// Base calculation of severance per year of continuous service:
// - 1 to 5 years: 20% of average monthly gross salary per year
// - 6 to 10 years: 25% of average monthly gross salary per year
// - 11 to 15 years: 30% of average monthly gross salary per year
// - 16+ years: 35% of average monthly gross salary per year
export function calculateSeverance(
  monthlySalary: number,
  yearsOfService: number
): {
  baseSeverance: number;
  noticeCompensation: number;
  totalNet: number;
  yearsTier1: number;
  yearsTier2: number;
  yearsTier3: number;
  yearsTier4: number;
} {
  const avgSalary = Math.max(0, monthlySalary);
  const years = Math.max(0, yearsOfService);

  let remaining = years;
  let baseSeverance = 0;

  // Tier 1: 0 - 5 years (20%)
  const tier1Years = Math.min(5, remaining);
  baseSeverance += tier1Years * avgSalary * 0.20;
  remaining -= tier1Years;

  // Tier 2: 6 - 10 years (25%)
  const tier2Years = Math.min(5, Math.max(0, remaining));
  baseSeverance += tier2Years * avgSalary * 0.25;
  remaining -= tier2Years;

  // Tier 3: 11 - 15 years (30%)
  const tier3Years = Math.min(5, Math.max(0, remaining));
  baseSeverance += tier3Years * avgSalary * 0.30;
  remaining -= tier3Years;

  // Tier 4: > 15 years (35%)
  const tier4Years = Math.max(0, remaining);
  baseSeverance += tier4Years * avgSalary * 0.35;

  // Standard notice compensation: typical CDI termination requires 3 months of gross salary
  const noticeCompensation = avgSalary * 3;
  const totalNet = baseSeverance + noticeCompensation;

  return {
    baseSeverance: Math.round(baseSeverance),
    noticeCompensation: Math.round(noticeCompensation),
    totalNet: Math.round(totalNet),
    yearsTier1: tier1Years,
    yearsTier2: tier2Years,
    yearsTier3: tier3Years,
    yearsTier4: tier4Years
  };
}

// CNPS and IRPP Tax calculator for Cameroon
// CNPS ceiling: 750,000 XAF monthly
// CNPS Employee deduction: 4.2%
// CNPS Employer contribution: 12.9%
// IRPP calculation:
//  1. Taxable salary = Basic salary + select allowances - CNPS - flat 30% allowance for professional expenses.
//  2. Progressive Cameroon tax rates are:
//     - Up to 2,000,000 yearly (approx 166,666 monthly): 10%
//     - 2,000,001 to 3,000,000 (166,667 to 250,000 monthly): 15%
//     - 3,000,001 to 5,000,000 (250,001 to 416,666 monthly): 25%
//     - Above 5,000,000 (> 416,666 monthly): 35%
//  3. CAC (Centimes Additionnels Communaux) = 10% of IRPP
export function calculateCNPSTax(
  basicSalary: number,
  housingAllowance: number = 0
): {
  employeeCNPS: number;
  employerCNPS: number;
  irppTax: number;
  totalDeductions: number;
  netSalary: number;
} {
  const base = Math.max(0, basicSalary);
  const housing = Math.max(0, housingAllowance);
  const totalGross = base + housing;

  // CNPS is capped at 750,000 XAF ceiling
  const cnpsSalaryBase = Math.min(750000, totalGross);
  const employeeCNPS = cnpsSalaryBase * 0.042;
  const employerCNPS = cnpsSalaryBase * 0.129;

  // Taxable Salary = Gross Salary - CNPS deduction
  const initialTaxableValue = totalGross - employeeCNPS;
  // Professional expenses abattement of 30% according to general Cameroon tax code
  const professionalAbatement = initialTaxableValue * 0.30;
  // Net Taxable Monthly Income
  const netTaxableMonthly = Math.max(0, initialTaxableValue - professionalAbatement);

  // Progressive Tax Bracket estimation (monthly scale)
  let baseTax = 0;
  if (netTaxableMonthly <= 166666) {
    baseTax = netTaxableMonthly * 0.10;
  } else if (netTaxableMonthly <= 250000) {
    baseTax = (166666 * 0.10) + ((netTaxableMonthly - 166666) * 0.15);
  } else if (netTaxableMonthly <= 416666) {
    baseTax = (166660 * 0.10) + (83334 * 0.15) + ((netTaxableMonthly - 250000) * 0.25);
  } else {
    baseTax = (166660 * 0.10) + (83334 * 0.15) + (166666 * 0.25) + ((netTaxableMonthly - 416666) * 0.35);
  }

  // CAC Tax component is 10% of standard progressive tax
  const cacTax = baseTax * 0.10;
  const irppTax = baseTax + cacTax;

  const totalDeductions = employeeCNPS + irppTax;
  const netSalary = totalGross - totalDeductions;

  return {
    employeeCNPS: Math.round(employeeCNPS),
    employerCNPS: Math.round(employerCNPS),
    irppTax: Math.round(irppTax),
    totalDeductions: Math.round(totalDeductions),
    netSalary: Math.round(netSalary)
  };
}

// Formal Dispute Letter templates (French and English)
export function generateDisputeLetter(variables: {
  employeeName: string;
  employeeTitle: string;
  employerCompany: string;
  disputeType: 'Unfair Dismissal' | 'Unpaid Wages' | 'Workplace Harassment' | 'Contract Breach';
  briefFacts: string;
  estimatedDamages: number;
  language: 'EN' | 'FR';
}): string {
  const dateFormatted = new Date().toLocaleDateString(variables.language === 'EN' ? 'en-US' : 'fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const damagesStr = variables.estimatedDamages > 0
    ? `${variables.estimatedDamages.toLocaleString()} XAF`
    : '[Montant estimé / Estimated Amount] XAF';

  const facts = variables.briefFacts || (
    variables.language === 'EN'
      ? 'My employment contract was terminated abruptly in violation of standard notice schedules and Article 34 criteria.'
      : 'Mon contrat de travail a été rompu brusquement en violation des préavis légaux définis par l\'Article 34.'
  );

  if (variables.language === 'FR') {
    return `Objet : Mise en demeure - Violation de la législation sociale (Code du Travail)

Fait à Douala, le ${dateFormatted}

De :
${variables.employeeName || 'Jean Dupont'}
${variables.employeeTitle || 'Consultant / Collaborateur'}

À l'attention de :
Direction des Ressources Humaines
${variables.employerCompany || 'Cabinet / Société E-Logistics S.A.'}

Monsieur/Madame le Directeur,

Je me permets de vous adresser la présente lettre de réclamation formelle concernant l'exécution et la rupture de nos relations de travail, en vertu de mon contrat en tant que ${variables.employeeTitle || 'Collaborateur'}.

Le motif de ce différend concerne principalement un cas de de : ${translateDisputeTypeFr(variables.disputeType)}.

Faits marquants :
${facts}

En vertu de la Loi N° 92/007 portant Code du Travail du Cameroun (notamment les articles 34, 37 et 80), cette situation constitue une infraction manifeste à mes droits contractuels et légaux. J'estime le montant total des indemnités légales qui me sont légitimement dues à la somme de ${damagesStr}.

Par la présente, je vous mets en demeure de régulariser ma situation financière sous un délai de huit (8) jours ouvrables à compter de la réception de ce pli. À défaut, je me verrai dans l'obligation de saisir l'Inspecteur du Travail territorialement compétent, avant toute action ultérieure devant le Tribunal du Travail.

Espérant qu'une issue amiable et conforme à la loi puisse être rapidement identifiée, je vous prie d'agréer, Monsieur/Madame le Directeur, l'expression de mes salutations distinguées.

[Signature]

${variables.employeeName || 'Jean Dupont'}`;
  } else {
    return `Subject: Demand Letter - Non-Compliance with Cameroon Labour Code

Douala, ${dateFormatted}

From:
${variables.employeeName || 'Jean Dupont'}
${variables.employeeTitle || 'Senior Personnel / Associate'}

To:
General Manager / HR Department
${variables.employerCompany || 'Cabinet / E-Logistics S.A.'}

Dear Sir/Madam,

I am writing to formally address a serious grievance concerning my employment contract and its subsequent execution/termination within your enterprise.

The core dispute relates specifically to a case of: ${variables.disputeType}.

Key facts of the occurrence:
${facts}

Pursuant to Law No. 92/007 forming the Cameroon Labour Code (specifically Articles 34, 37, and 80), these actions constitute a clear breach of statutory requirements. I estimate the compensatory damages and unpaid statutory benefits owed to me to be ${damagesStr}.

I kindly request that you review this statement and arrange for the immediate settlement of this amount within eight (8) business days of this notification. Failing this, I will have no alternative but to refer this matter to the Labour Inspectorate for mediation, reserving all rights to seek redress before the Labour Court.

I remain open to a prompt and compliant mutual resolution.

Sincerely yours,

[Signature]

${variables.employeeName || 'Jean Dupont'}`;
  }
}

function translateDisputeTypeFr(type: string): string {
  switch (type) {
    case 'Unfair Dismissal': return 'Licenciement abusif et rupture abusive';
    case 'Unpaid Wages': return 'Salaires, rappels et primes non payés';
    case 'Workplace Harassment': return 'Harcèlement professionnel et conditions de travail indécentes';
    case 'Contract Breach': return 'Rupture unilatérale abusive de contrat';
    default: return 'Litige de travail / Violation statutaire';
  }
}

// Context/Interactive smart Q&A assistant for Cameroon Labour Law
// Matches keywords to return precise and structured responses!
export function mockAIResponse(userText: string, language: 'EN' | 'FR'): {
  text: string;
  articles: string[];
  warning?: string;
} {
  const query = userText.toLowerCase();

  if (language === 'FR') {
    if (query.includes('licenci') || query.includes('viré') || query.includes('congediement') || query.includes('préavis')) {
      return {
        text: "En vertu de l'Article 34 du Code du Travail, la résiliation de tout CDI requiert impérativement la notification écrite d'un préavis, sauf faute lourde. Si votre employeur a négligé ce préavis légal après 5 ans d'ancienneté, vous êtes éligible à une prime de préavis (salaire compensateur complet) et à une indemnité de licenciement en vertu des articles 37 et 39. De plus, à défaut de motif sérieux d'ordre économique ou disciplinaire, le licenciement est qualifié d\'abusif.",
        articles: ['ARTICLE 34', 'ARTICLE 37', 'ARTICLE 39'],
        warning: "Attention : Le tribunal apprécie souverainement le motif légitime de la faute. La faute lourde ôte tout droit au préavis, mais elle doit faire l'objet d'une preuve irréfutable de l'entreprise."
      };
    }
    if (query.includes('essai') || query.includes('probation') || query.includes('stage')) {
      return {
        text: "Selon l'Article 28 du Code du Travail camerounais, tout engagement à l'essai doit faire l'objet d'un écrit clair. Sa durée maximale absolue est de 3 mois pour le personnel non-cadre et de 6 mois pour l'encadrement supérieur (cadres). Si vous continuez de travailler au-delà, votre relation de travail se transforme automatiquement en CDI permanent, toute clause d'essai supplémentaire est déclarée nulle de plein droit.",
        articles: ['ARTICLE 28'],
        warning: "Note stratégique : Les accords collectifs ou conventions d'établissement ne peuvent en aucun cas augmenter ces plafonds légaux de probation."
      };
    }
    if (query.includes('heures') || query.includes('supplement') || query.includes('ot ') || query.includes('travail week')) {
      return {
        text: "L'Article 80 énonce les barèmes cumulatifs pour les heures supplémentaires : au-delà de 40 heures hebdomadaires normales d'activité. Les majorations légales cumulatives sont de +30% pour les 8 premières heures sup (41e à 48e heure), +40% au-delà des 48 heures, et +50% pour le dimanche ou la nuit.",
        articles: ['ARTICLE 80']
      };
    }
    if (query.includes('conge') || query.includes('vacance') || query.includes('maternite') || query.includes('maladie')) {
      return {
        text: "En vertu de l'Article 89, l'acquisition de congés payés s'effectue à hauteur de 1.5 jour par mois (soit 18 jours de base par an). De plus, les mères de famille bénéficient de 2 jours additionnels par enfant de moins de 6 ans, et l'entreprise doit octroyer des suppléments de congés selon l'ancienneté (jusqu'à 6 jours d'ancienneté). Pour le congé de maternité, la salariée bénéficie de 14 semaines payées sous le régime de charge CNPS.",
        articles: ['ARTICLE 89'],
        warning: "Important : Un employeur ne peut obliger un salarié à renoncer à son congé annuel légal en échange d'une compensation numéraire."
      };
    }
    if (query.includes('salair') || query.includes('smig') || query.includes('paye') || query.includes('minimum')) {
      return {
        text: "Le Salaire Minimum Interprofessionnel Garanti (SMIG) au Cameroun est régi par des décrets successifs. En vertu du Décret N° 2023/0038/PM, le SMIG a été revalorisé pour soutenir le pouvoir d'achat. Le versement d'un montant inférieur par écrit est strictement répréhensible et autorise le dépôt immédiat d'une plainte à l'inspection du travail.",
        articles: ['ARTICLE 23', 'ARTICLE 37']
      };
    }
    return {
      text: "Je n'ai pas pu isoler de mot-clé précis lié au Code du Travail (licenciement, essai, heures supplémentaires, congés, salaires). Veuillez préciser votre demande en utilisant ces notions légales clés pour obtenir une analyse ciblée sur le corpus de droit camerounais.",
      articles: ['ARTICLE 23']
    };
  } else {
    // English responses
    if (query.includes('dismiss') || query.includes('fire') || query.includes('notice') || query.includes('terminat')) {
      return {
        text: "According to Article 34 of the Cameroon Labour Code, the termination of a permanent contract (CDI) always requires written notice from the initiating party, unless gross misconduct (faute lourde) is proven. If your employer terminated you without notice after 5 years, you are entitled to compensation for lack of notice, solid severance pay under Articles 37/39, and potentially damages for unfair dismissal (licenciement abusif).",
        articles: ['ARTICLE 34', 'ARTICLE 37', 'ARTICLE 39'],
        warning: "Alert: The burden of proof for gross misconduct lies entirely with the employer. Without bulletproof evidence, immediate termination is declared abusive."
      };
    }
    if (query.includes('probation') || query.includes('trial') || query.includes('test')) {
      return {
        text: "Pursuant to Article 28 of the Labour Code, any probationary period must be written in a contract. The raw limits are 3 months for non-managerial staff and 6 months for managerial employees. Continuing employment past these dates converts the relationship automatically into a permanent tenure. Any extension clause exceeding these periods is void.",
        articles: ['ARTICLE 28'],
        warning: "Legal Tip: Any trial contract exceeding the statutory duration is legally non-binding and turns into standard full employment CDI from day one."
      };
    }
    if (query.includes('overtime') || query.includes('hours') || query.includes('week') || query.includes('ot')) {
      return {
        text: "Article 80 mandates a standard 40-hour working week. Overtime is paid with statutory scales: 130% premium for the first 8 hours (hours 41 to 48), 140% for any hours afterward, and 150% for work conducted under night shifts or on Sundays/holidays.",
        articles: ['ARTICLE 80']
      };
    }
    if (query.includes('leave') || query.includes('holiday') || query.includes('maternity') || query.includes('sick')) {
      return {
        text: "Under Article 89, paid holiday accumulates at 1.5 working days per billing month, yielding a base of 18 days per year. Allowances are increased based on seniority and status (e.g. mothers are granted +2 days per minor child under 6). Maternity leave covers 14 calendar weeks, fully subsidized under the CNPS social security rules.",
        articles: ['ARTICLE 89'],
        warning: "Take note: Accumulating holiday cannot exceed a statutory 2-year cycle; employers must let staff exhaust leave parameters."
      };
    }
    if (query.includes('salary') || query.includes('wage') || query.includes('smig') || query.includes('pay')) {
      return {
        text: "The Guaranteed Minimum Interprofessional Wage (SMIG) in Cameroon is established by Prime Ministerial Decree. According to Decree No. 2023/0038/PM, paying below standard minimum indices is unlawful. Employees subjected to substandard payments can petition the local Labour Inspector for immediate wage recovery.",
        articles: ['ARTICLE 23', 'ARTICLE 37']
      };
    }
    return {
      text: "I could not find matching keywords related to the Labour Code (dismissal, probation, overtime, holiday leave, or minimum wage). Please specify your query with these legal terms to receive detailed Cameroonian jurisprudence references.",
      articles: ['ARTICLE 23']
    };
  }
}
