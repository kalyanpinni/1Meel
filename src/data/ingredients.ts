export type IngredientGroup = 'protein' | 'energy' | 'support' | 'micro';

export type EvidenceStrength = 'Established' | 'Emerging' | 'Limited' | 'Not assessable';

export type EvidenceType = 'Human evidence' | 'Compositional and physiological' | 'Not assessable';

export interface Monograph {
  identity: string;
  biochemistry: string;
  physiology: string;
  rationale: string;
  evidence: string;
  limitations: string;
}

export interface Ingredient {
  id: string;
  name: string;
  group: IngredientGroup;
  functionalCategory: string;
  patient: {
    what: string;
    why: string;
    note: string;
  };
  formulationRole: string;
  evidenceType: EvidenceType;
  evidenceStrength: EvidenceStrength;
  evidenceAvailable: string;
  evidenceSummary: string;
  references: number[];
  monograph: Monograph;
}

export const ingredientGroups: Record<IngredientGroup, { label: string; summary: string }> = {
  protein: {
    label: 'Protein foundation',
    summary: 'Two complementary plant protein sources contributing to everyday protein intake.',
  },
  energy: {
    label: 'Energy architecture',
    summary: 'A combination of carbohydrate and lipid sources contributing to the energy content of each serving.',
  },
  support: {
    label: 'Supporting components',
    summary: 'Selected components with defined roles within the formulation.',
  },
  micro: { label: 'Micronutrient composition', summary: 'Selected vitamins and minerals that contribute to the overall nutritional profile.' },
};

export const ingredients: Ingredient[] = [
  {
    id: 'pea',
    name: 'Pea protein isolate',
    group: 'protein',
    functionalCategory: 'A. Protein and amino acid contribution',
    patient: {
      what: 'A concentrated protein from yellow peas, and the first of CORE’s two protein sources.',
      why: 'Pea protein is relatively rich in the amino acid lysine. It is paired with rice protein so the two balance each other.',
      note: 'We make no muscle or protein-quality claim for CORE.',
    },
    formulationRole: 'Primary plant protein source',
    evidenceType: 'Compositional and physiological',
    evidenceStrength: 'Established',
    evidenceAvailable: 'Compositional analyses of commercial isolates; protein-quality methodology',
    evidenceSummary:
      'Compositional data show plant isolates vary in protein content and indispensable amino acid profile; legume isolates are relatively rich in lysine and limited in sulphur amino acids.',
    references: [1, 2],
    monograph: {
      identity:
        'Protein isolate from yellow pea (Pisum sativum); legume storage proteins, predominantly globulins (legumin, vicilin, convicilin).',
      biochemistry:
        'Indispensable amino acid profile relatively rich in lysine and limited in methionine and cysteine; protein content and profile vary between commercial isolates.',
      physiology:
        'Supplies indispensable amino acids for protein synthesis; utilisation depends on digestibility, amino acid balance and concurrent energy intake.',
      rationale: 'Primary plant protein source, paired with rice protein for amino acid complementarity.',
      evidence:
        'Compositional analyses of commercial plant protein isolates; FAO methodology for protein-quality assessment (DIAAS).',
      limitations:
        'Compositional data describe isolates in general, not a specific supplier lot; digestibility in a finished matrix varies.',
    },
  },
  {
    id: 'rice',
    name: 'Rice protein isolate',
    group: 'protein',
    functionalCategory: 'A. Protein and amino acid contribution',
    patient: {
      what: 'A concentrated protein from rice, and CORE’s second protein source.',
      why: 'Rice protein has a different amino acid pattern from pea protein. Combining a cereal and a legume is a long-standing way of balancing plant proteins.',
      note: 'We make no muscle or protein-quality claim for CORE.',
    },
    formulationRole: 'Complementary plant protein source',
    evidenceType: 'Compositional and physiological',
    evidenceStrength: 'Established',
    evidenceAvailable: 'Compositional analyses of commercial isolates',
    evidenceSummary:
      'Cereal proteins are relatively limited in lysine. Combining cereal and legume proteins is a recognised way to reduce the limitation of either.',
    references: [1, 2],
    monograph: {
      identity:
        'Protein isolate from rice (Oryza sativa), typically from brown rice; cereal proteins, predominantly glutelins.',
      biochemistry:
        'Cereal protein profile relatively limited in lysine and comparatively richer in sulphur amino acids than legume proteins.',
      physiology:
        'Complements legume protein so that the limiting amino acid of each is partly offset in a blend.',
      rationale: 'Second plant protein source, chosen for amino acid complementarity with pea.',
      evidence: 'Compositional analyses of commercial isolates; protein-quality methodology.',
      limitations:
        'Complementarity is inferred from class-level profiles; the profile of any blend depends on the specific isolates used.',
    },
  },
  {
    id: 'isomaltulose',
    name: 'Isomaltulose',
    group: 'energy',
    functionalCategory: 'B. Carbohydrate and energy sources',
    patient: {
      what: 'A sugar made of glucose and fructose, the same two units as table sugar, joined at a different point. The body digests it fully.',
      why: 'It was chosen as a defined, fully digestible carbohydrate. It is still a sugar, and it counts as one on a label.',
      note: 'Not suitable for people with hereditary fructose intolerance or sucrase-isomaltase deficiency.',
    },
    formulationRole: 'Fully digestible disaccharide energy source',
    evidenceType: 'Human evidence',
    evidenceStrength: 'Established',
    evidenceAvailable: 'Human clinical trials summarised in a review; regulator information',
    evidenceSummary:
      'Clinical trials of the ingredient report lower and more gradual post-prandial glycaemic and insulinaemic responses than sucrose. One review author is affiliated with the BENEO-Institute; BENEO produces isomaltulose.',
    references: [5, 6],
    monograph: {
      identity:
        '6-O-α-D-glucopyranosyl-D-fructose; a disaccharide and structural isomer of sucrose, produced enzymatically from sucrose.',
      biochemistry:
        'Glucose and fructose joined by an α1→6 glycosidic bond; hydrolysed by brush-border sucrase-isomaltase more slowly than sucrose; fully digestible, with the same energy value as sucrose.',
      physiology:
        'Slower hydrolysis results in a lower and more gradual post-prandial rise in blood glucose and insulin than with sucrose in ingredient studies.',
      rationale: 'A defined, fully digestible carbohydrate as the formulation’s carbohydrate energy source.',
      evidence: 'Human clinical trials summarised in a review; regulator consumer information.',
      limitations:
        'Findings depend on dose and on what isomaltulose replaces. Unsuitable in hereditary fructose intolerance and in sucrase-isomaltase deficiency. Declared within sugars.',
    },
  },
  {
    id: 'mct',
    name: 'Medium-chain triglyceride (MCT) powder',
    group: 'energy',
    functionalCategory: 'D. Lipid composition',
    patient: {
      what: 'A fat made from medium-length fatty acid chains, which the body absorbs and uses by a different route from most dietary fats.',
      why: 'It is one of two fat sources, so the fat in CORE is not all of one kind.',
      note: 'This is general physiology, not a finding about CORE. We make no health claim for this ingredient.',
    },
    formulationRole: 'Medium-chain lipid energy source',
    evidenceType: 'Human evidence',
    evidenceStrength: 'Established',
    evidenceAvailable: 'Physiological and clinical reviews',
    evidenceSummary:
      'Differential absorption and oxidation of medium-chain fatty acids are well established; carnitine independence is shown most clearly for fatty acids up to C8. Bach and Babayan list ketosis, acidosis and cirrhosis among contraindications.',
    references: [7, 8],
    monograph: {
      identity:
        'Triglycerides of saturated fatty acids of 6 to 12 carbons, predominantly caprylic (C8) and capric (C10) acids, supplied as a powder on a carrier.',
      biochemistry:
        'Rapid luminal hydrolysis; medium-chain fatty acids are absorbed largely without re-esterification and transported mainly via the portal vein.',
      physiology:
        'Mitochondrial entry largely independent of the carnitine shuttle, shown most clearly for fatty acids up to C8; rapid hepatic oxidation.',
      rationale:
        'One of two lipid energy sources, so that lipid energy does not depend solely on chylomicron transport.',
      evidence: 'Physiological and clinical reviews.',
      limitations:
        'Gastrointestinal tolerance is dose- and matrix-dependent. Bach and Babayan list ketosis, acidosis and cirrhosis among contraindications.',
    },
  },
  {
    id: 'sunflower',
    name: 'High-oleic sunflower oil powder',
    group: 'energy',
    functionalCategory: 'D. Lipid composition',
    patient: {
      what: 'Oil from sunflower varieties rich in oleic acid, supplied as a powder so it can be part of a dry mix.',
      why: 'It gives CORE a long-chain fat alongside MCT. Using one carbohydrate and two fats spreads energy across different sources.',
      note: 'We make no health claim for this ingredient.',
    },
    formulationRole: 'Long-chain monounsaturated lipid source',
    evidenceType: 'Compositional and physiological',
    evidenceStrength: 'Established',
    evidenceAvailable: 'Codex compositional standard',
    evidenceSummary:
      'Oleic acid is the predominant fatty acid of high-oleic sunflower oil, as defined in the Codex standard for named vegetable oils. Included for lipid diversity; no cardiometabolic or anti-inflammatory property is claimed.',
    references: [7, 8, 9],
    monograph: {
      identity:
        'Oil from high-oleic varieties of sunflower (Helianthus annuus), supplied as a powder on a carrier.',
      biochemistry:
        'Predominantly oleic acid (C18:1 n-9), a long-chain monounsaturated fatty acid; the Codex standard defines high-oleic sunflower oil by its oleic acid content.',
      physiology:
        'Long-chain fatty acids are re-esterified in the enterocyte and transported in chylomicrons; mitochondrial oxidation requires the carnitine shuttle.',
      rationale:
        'Second lipid source, so that lipid-derived energy is not confined to medium-chain fatty acids.',
      evidence:
        'Codex compositional standard; general lipid physiology. No ingredient-specific clinical evidence is relied on.',
      limitations: 'No cardiometabolic or anti-inflammatory property is claimed.',
    },
  },
  {
    id: 'phgg',
    name: 'Partially hydrolysed guar gum (PHGG)',
    group: 'support',
    functionalCategory: 'C. Dietary fibre',
    patient: {
      what: 'A soluble fibre made by partly breaking down guar gum, which comes from the cluster bean.',
      why: 'Unlike many fibres, it stays thin in liquid, which suits a powder.',
      note: 'Guar is a legume. We make no health claim for this ingredient.',
    },
    formulationRole: 'Low-viscosity soluble, fermentable fibre',
    evidenceType: 'Human evidence',
    evidenceStrength: 'Emerging',
    evidenceAvailable: 'Clinical nutrition review, including randomised trials in several populations',
    evidenceSummary:
      'Low viscosity and fermentability are established ingredient properties. Clinical outcomes such as bowel function and tolerance come from studies of varying design, dose and population.',
    references: [10],
    monograph: {
      identity:
        'Soluble dietary fibre produced by controlled enzymatic hydrolysis of guar gum from Cyamopsis tetragonoloba (cluster bean).',
      biochemistry:
        'Galactomannan: β(1→4)-mannose backbone with α(1→6)-galactose side units; partial hydrolysis reduces chain length and viscosity.',
      physiology:
        'Fermented by colonic microbiota to short-chain fatty acids, which are absorbed and used by colonocytes and the liver.',
      rationale: 'Chosen because partially hydrolysed guar gum adds little viscosity.',
      evidence:
        'Clinical nutrition review, including randomised trials of bowel function and tolerance in several populations.',
      limitations:
        'Study designs, doses and populations are heterogeneous. Guar is a legume. Effects on bowel function are not claimed for CORE.',
    },
  },
  {
    id: 'glutamine',
    name: 'L-glutamine',
    group: 'support',
    functionalCategory: 'A. Protein and amino acid contribution',
    patient: {
      what: 'A single amino acid, added on its own rather than as part of a whole protein.',
      why: 'It has a minor supporting role in the formula.',
      note: 'We make no health claim for it. CORE is not intended for people who are critically ill.',
    },
    formulationRole: 'Free conditionally indispensable amino acid; supporting constituent',
    evidenceType: 'Human evidence',
    evidenceStrength: 'Limited',
    evidenceAvailable: 'Physiological reviews; randomised trials in critical illness',
    evidenceSummary:
      'Endogenous physiology is well characterised. Clinical benefit of supplementation is dose-, route- and population-dependent and inconsistent; in REDOXS, high-dose intravenous plus enteral glutamine was associated with higher mortality in ventilated adults with multi-organ failure.',
    references: [11, 12],
    monograph: {
      identity: 'Free L-glutamine, the amide of glutamic acid; conditionally indispensable amino acid.',
      biochemistry:
        'Most abundant free amino acid in plasma and muscle; synthesised by glutamine synthetase, hydrolysed by glutaminase.',
      physiology:
        'Inter-organ nitrogen transport, renal ammoniagenesis and acid–base regulation; respiratory fuel for enterocytes and proliferating immune cells.',
      rationale: 'Supporting constituent alongside intact proteins.',
      evidence:
        'Integrated review of metabolism and supplementation; REDOXS randomised trial in critical illness.',
      limitations:
        'Clinical effects depend on dose, route and population and are inconsistent; harm signal at high dose in multi-organ failure. Caution in advanced liver disease. CORE is not intended for critically ill patients.',
    },
  },
  {
    id: 'probiotic',
    name: 'Bacillus coagulans SNZ 1969',
    group: 'support',
    functionalCategory: 'E. Other ingredients',
    patient: {
      what: 'A named, spore-forming strain of a live culture. Spores are a dormant, protective form of the bacterium.',
      why: 'Spore-forming cultures are more resistant to heat and acidity, which matters for a powder.',
      note: 'Not for people who are severely immunocompromised, or who have a central line or artificial heart valve, without medical advice.',
    },
    formulationRole: 'Spore-forming live culture',
    evidenceType: 'Human evidence',
    evidenceStrength: 'Limited',
    evidenceAvailable: 'Small randomised trials with authors employed by the supplier; one rodent study',
    evidenceSummary:
      'Some probiotic effects are strain-specific. Published evidence for this strain comprises small randomised trials, each with authors employed by the strain’s supplier, and a rodent study. The US GRAS notification is regulatory status, not evidence of benefit, and not an Indian approval.',
    references: [13, 14, 15, 16, 17, 18, 19, 20],
    monograph: {
      identity:
        'Spore-forming, Gram-positive, lactic acid-producing bacterium, strain SNZ 1969; species reclassified as Heyndrickxia coagulans.',
      biochemistry:
        'Endospores confer resistance to heat and acidity relative to many vegetative probiotic strains, relevant to processing and storage.',
      physiology:
        'Some probiotic effects are strain-specific, and evidence for one strain should not be assumed for another.',
      rationale: 'Live-culture constituent selected for spore-forming stability.',
      evidence:
        'Small randomised trials in older adults, in adults with gastrointestinal discomfort and in adults with irritable bowel syndrome; a rodent study. US GRAS notification (regulatory status in the United States, not evidence of benefit).',
      limitations:
        'The human trials are small and their authors include employees of the strain’s supplier. No immune or bowel-function effect is claimed for CORE. Live organisms carry risk in severely immunocompromised patients and those with central venous access or prosthetic valves.',
    },
  },
  {
    id: 'micronutrients',
    name: 'Selected vitamins and minerals',
    group: 'micro',
    functionalCategory: 'F. Micronutrient composition',
    patient: {
      what: 'A selection of vitamins and minerals included alongside the protein and energy sources.',
      why: 'They round out the formula. They are not intended to provide high doses or to replace a varied diet.',
      note: 'The named list is printed on the product label.',
    },
    formulationRole: 'Micronutrient contribution alongside macronutrients',
    evidenceType: 'Not assessable',
    evidenceStrength: 'Not assessable',
    evidenceAvailable: 'Assessed against the named constituents on the product label',
    evidenceSummary:
      'Ingredient-level evidence is not summarised here for the premix as a whole. Interaction-relevant minerals and vitamin K should be checked against the product label.',
    references: [],
    monograph: {
      identity: 'Micronutrient premix; named constituents as declared on the product label.',
      biochemistry: 'Refer to the named constituents on the product label.',
      physiology: 'Established nutritional roles of the declared vitamins and minerals.',
      rationale: 'Micronutrient contribution alongside macronutrients.',
      evidence: 'Not summarised for the premix as a whole.',
      limitations:
        'Check interaction-relevant minerals (calcium, iron, magnesium, zinc) and vitamin K against the product label.',
    },
  },
];
