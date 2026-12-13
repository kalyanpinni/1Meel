export interface Reference {
  id: number;
  citation: string;
  citedFor: string;
  links: { label: 'PubMed' | 'DOI' | 'Source'; url: string }[];
}

export const references: Reference[] = [
  {
    id: 1,
    citation:
      'Gorissen SHM, Crombag JJR, Senden JMG, et al. Protein content and amino acid composition of commercially available plant-based protein isolates. Amino Acids. 2018;50(12):1685-95.',
    citedFor: 'Amino acid profiles of legume and cereal protein isolates; variability between isolates.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/30167963/' },
      { label: 'DOI', url: 'https://doi.org/10.1007/s00726-018-2640-5' },
    ],
  },
  {
    id: 2,
    citation:
      'Food and Agriculture Organization of the United Nations. Dietary protein quality evaluation in human nutrition: report of an FAO Expert Consultation. FAO Food and Nutrition Paper 92. Rome: FAO; 2013. ISBN 978-92-5-107417-6.',
    citedFor: 'DIAAS as the recommended measure of protein quality.',
    links: [],
  },
  {
    id: 3,
    citation:
      'Joint WHO/FAO/UNU Expert Consultation. Protein and amino acid requirements in human nutrition. World Health Organ Tech Rep Ser. 2007;(935):1-265.',
    citedFor: 'Dietary influences on protein requirements, including energy intake.',
    links: [{ label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/18330140/' }],
  },
  {
    id: 4,
    citation:
      'Bauer J, Biolo G, Cederholm T, et al. Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group. J Am Med Dir Assoc. 2013;14(8):542-59.',
    citedFor:
      'Higher protein intake recommended for older adults. The European Union Geriatric Medicine Society received a grant from Nestlé Nutrition to fund the study group.',
    links: [{ label: 'DOI', url: 'https://doi.org/10.1016/j.jamda.2013.05.021' }],
  },
  {
    id: 5,
    citation:
      'Maresch CC, Petry SF, Theis S, Bosy-Westphal A, Linn T. Low glycemic index prototype isomaltulose: update of clinical trials. Nutrients. 2017;9(4):381.',
    citedFor:
      'Glycaemic and insulinaemic responses to isomaltulose compared with sucrose. One author is affiliated with the BENEO-Institute.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/28406437/' },
      { label: 'DOI', url: 'https://doi.org/10.3390/nu9040381' },
    ],
  },
  {
    id: 6,
    citation: 'Food Standards Australia New Zealand. Isomaltulose [Internet]. Canberra: FSANZ.',
    citedFor:
      'Energy equivalence with sucrose; unsuitability in disorders of fructose metabolism and in sucrase-isomaltase deficiency.',
    links: [
      {
        label: 'Source',
        url: 'https://www.foodstandards.gov.au/consumer/our-safe-food-supply/Isomalt',
      },
    ],
  },
  {
    id: 7,
    citation:
      'Bach AC, Babayan VK. Medium-chain triglycerides: an update. Am J Clin Nutr. 1982;36(5):950-62.',
    citedFor: 'Absorption and metabolism of medium-chain triglycerides; contraindications.',
    links: [{ label: 'DOI', url: 'https://doi.org/10.1093/ajcn/36.5.950' }],
  },
  {
    id: 8,
    citation:
      'Schönfeld P, Wojtczak L. Short- and medium-chain fatty acids in energy metabolism: the cellular perspective. J Lipid Res. 2016;57(6):943-54.',
    citedFor:
      'Carnitine-independent mitochondrial uptake of medium-chain fatty acids; metabolism of short-chain fatty acids.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/27080715/' },
      { label: 'DOI', url: 'https://doi.org/10.1194/jlr.R067629' },
    ],
  },
  {
    id: 9,
    citation:
      'Codex Alimentarius Commission. Standard for named vegetable oils. CXS 210-1999 (adopted 1999; revised and amended since). Rome: FAO and WHO; 1999.',
    citedFor: 'Definition and oleic acid content of high-oleic sunflower oil.',
    links: [{ label: 'Source', url: 'https://www.fao.org/3/y2774e/y2774e04.htm' }],
  },
  {
    id: 10,
    citation:
      'Slavin JL, Greenberg NA. Partially hydrolyzed guar gum: clinical nutrition uses. Nutrition. 2003;19(6):549-52.',
    citedFor: 'Properties and clinical nutrition uses of partially hydrolysed guar gum.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/12781858/' },
      { label: 'DOI', url: 'https://doi.org/10.1016/s0899-9007(02)01032-8' },
    ],
  },
  {
    id: 11,
    citation:
      'Cruzat V, Macedo Rogero M, Noel Keane K, Curi R, Newsholme P. Glutamine: metabolism and immune function, supplementation and clinical translation. Nutrients. 2018;10(11):1564.',
    citedFor: 'Glutamine physiology, inter-organ flux and supplementation evidence.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/30360490/' },
      { label: 'DOI', url: 'https://doi.org/10.3390/nu10111564' },
    ],
  },
  {
    id: 12,
    citation:
      'Heyland D, Muscedere J, Wischmeyer PE, et al. A randomized trial of glutamine and antioxidants in critically ill patients. N Engl J Med. 2013;368(16):1489-97.',
    citedFor:
      'Increased mortality with high-dose glutamine in ventilated adults with multi-organ failure.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/23594003/' },
      { label: 'DOI', url: 'https://doi.org/10.1056/NEJMoa1212722' },
    ],
  },
  {
    id: 13,
    citation:
      'Hill C, Guarner F, Reid G, et al. Expert consensus document. The International Scientific Association for Probiotics and Prebiotics consensus statement on the scope and appropriate use of the term probiotic. Nat Rev Gastroenterol Hepatol. 2014;11(8):506-14.',
    citedFor: 'Definition of probiotics; which effects may be strain-specific.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/24912386/' },
      { label: 'DOI', url: 'https://doi.org/10.1038/nrgastro.2014.66' },
    ],
  },
  {
    id: 14,
    citation:
      'Doron S, Snydman DR. Risk and safety of probiotics. Clin Infect Dis. 2015;60 Suppl 2:S129-34.',
    citedFor:
      'Safety of probiotics in high-risk populations. Published in a journal supplement sponsored by a probiotic manufacturer.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/25922398/' },
      { label: 'DOI', url: 'https://doi.org/10.1093/cid/civ085' },
    ],
  },
  {
    id: 15,
    citation:
      'US Food and Drug Administration. Agency response letter: GRAS Notice No. GRN 000597, Bacillus coagulans SNZ1969 spores preparation. College Park (MD): FDA; 2016 Feb 29.',
    citedFor:
      'Regulatory status in the United States; filed by the strain’s supplier. Not an Indian approval and not evidence of benefit.',
    links: [
      {
        label: 'Source',
        url: 'https://www.fda.gov/food/gras-notice-inventory/agency-response-letter-gras-notice-no-grn-000597',
      },
    ],
  },
  {
    id: 16,
    citation:
      'Krishna Murthy D, Soman RJ, Soman D, Kishan PV. Testing the immunomodulatory effects of probiotic Bacillus coagulans SNZ 1969 in healthy adults: a randomized, double-blind, placebo-controlled trial. Cureus. 2025;17(10):e94845.',
    citedFor:
      'Small randomised trial in adults aged 60 to 65; an author affiliation with the strain’s supplier is listed. Not a study of CORE.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41262831/' },
      { label: 'DOI', url: 'https://doi.org/10.7759/cureus.94845' },
    ],
  },
  {
    id: 17,
    citation:
      'Soman RJ, Singh K, Swamy MV. Efficacy and safety of probiotic Bacillus coagulans-SNZ 1969 in gastrointestinal discomfort: a randomized, placebo-controlled study. Int J Health Sci Res. 2022;12(3):253-64.',
    citedFor:
      'Small randomised trial; two authors are affiliated with the strain’s supplier. Not a study of CORE.',
    links: [
      { label: 'DOI', url: 'https://doi.org/10.52403/ijhsr.20220336' },
      {
        label: 'Source',
        url: 'https://ijhsr.org/IJHSR_Vol.12_Issue.3_March2022/IJHSR-Abstract.036.html',
      },
    ],
  },
  {
    id: 18,
    citation:
      'Soman RJ, Gorantla SC, Swamy MV. Evaluation of efficacy and safety of Bacillus coagulans SNZ 1969 supplementation for irritable bowel syndrome: a randomized, double-blind, placebo-controlled study. Int J Basic Clin Pharmacol. 2022;11(6):550-8.',
    citedFor:
      'Randomised trial in irritable bowel syndrome; two of three authors are affiliated with the strain’s supplier. Not a study of CORE.',
    links: [
      { label: 'DOI', url: 'https://doi.org/10.18203/2319-2003.ijbcp20222353' },
      { label: 'Source', url: 'https://www.ijbcp.com/index.php/ijbcp/article/view/5120' },
    ],
  },
  {
    id: 19,
    citation:
      'Jung SM, Ha AW, Choi SJ, Kim SY, Kim WK. Effect of Bacillus coagulans SNZ 1969 on the improvement of bowel movement in loperamide-treated SD rats. Nutrients. 2022;14(18):3710.',
    citedFor:
      'Rodent study of the strain, funded by a feed-additive company. Not a study of CORE.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/36145085/' },
      { label: 'DOI', url: 'https://doi.org/10.3390/nu14183710' },
    ],
  },
  {
    id: 20,
    citation:
      'Leibniz Institute DSMZ. List of Prokaryotic names with Standing in Nomenclature: species Heyndrickxia coagulans. Braunschweig: DSMZ.',
    citedFor: 'Current nomenclature of the species.',
    links: [{ label: 'Source', url: 'https://lpsn.dsmz.de/species/heyndrickxia-coagulans' }],
  },
  {
    id: 21,
    citation:
      'Cederholm T, Barazzoni R, Austin P, et al. ESPEN guidelines on definitions and terminology of clinical nutrition. Clin Nutr. 2017;36(1):49-64.',
    citedFor: 'Terminology of oral nutritional supplements and nutrition therapy.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/27642056/' },
      { label: 'DOI', url: 'https://doi.org/10.1016/j.clnu.2016.09.004' },
    ],
  },
  {
    id: 22,
    citation:
      'Cederholm T, Jensen GL, Correia MITD, et al. GLIM criteria for the diagnosis of malnutrition: a consensus report from the global clinical nutrition community. Clin Nutr. 2019;38(1):1-9.',
    citedFor: 'Screening followed by assessment for malnutrition.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/30181091/' },
      { label: 'DOI', url: 'https://doi.org/10.1016/j.clnu.2018.08.002' },
    ],
  },
  {
    id: 23,
    citation:
      'Weimann A, Bezmarevic M, Braga M, et al. ESPEN guideline on clinical nutrition in surgery: update 2025. Clin Nutr. 2025;53:222-61.',
    citedFor: 'Perioperative fasting and feeding.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40957230/' },
      { label: 'DOI', url: 'https://doi.org/10.1016/j.clnu.2025.08.029' },
    ],
  },
  {
    id: 24,
    citation:
      'Cichero JAY, Lam P, Steele CM, et al. Development of international terminology and definitions for texture-modified foods and thickened fluids used in dysphagia management: the IDDSI framework. Dysphagia. 2017;32(2):293-314.',
    citedFor: 'Texture-modified foods and thickened fluids.',
    links: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/27913916/' },
      { label: 'DOI', url: 'https://doi.org/10.1007/s00455-016-9758-y' },
    ],
  },
];
