export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQ[] = [
  {
    id: 'what-is-core',
    category: 'About CORE',
    question: "What is CORE?",
    answer: "CORE is a supplementary nutrition powder for adults, designed to complement everyday meals.",
  },
  {
    id: 'different-from-protein-powder',
    category: 'About CORE',
    question: "Is CORE a protein powder?",
    answer: "CORE contains plant proteins alongside carbohydrate and lipid energy sources, dietary fibre and selected supporting nutrients. Its formulation extends beyond protein alone.",
  },
  {
    id: 'medicine',
    category: 'About CORE',
    question: 'Is CORE a medicine?',
    answer:
      'No. CORE is a food product. It is not a medicine and it does not diagnose, treat, cure or prevent any disease.',
  },
  {
    id: 'numbers',
    category: 'About CORE',
    question: 'Why are nutrition figures not shown on this website?',
    answer:
      'The nutrition information for CORE is printed on the approved product label. Please read the label on the pack, and ask your doctor or dietitian whether it fits the person’s needs.',
  },
  {
    id: 'meal-replacement',
    category: 'Using CORE',
    question: "Can CORE replace a meal?",
    answer: "No. CORE is intended to supplement regular meals, not replace them.",
  },
  {
    id: 'preparation',
    category: 'Using CORE',
    question: "How do I prepare CORE?",
    answer: "Follow the preparation and serving instructions provided on the product packaging.",
  },
  {
    id: 'every-day',
    category: 'Using CORE',
    question: 'Can I use CORE every day?',
    answer:
      'Follow the directions on the product label. How often a person should use it depends on their own needs, so it is best to agree this with their doctor or dietitian.',
  },
  {
    id: 'storage',
    category: 'Using CORE',
    question: 'How should CORE be stored?',
    answer:
      'Store CORE as described on the product label. Use each sachet once it is opened and do not use a sachet that is damaged or past its date.',
  },
  {
    id: 'tube-feeding',
    category: 'Using CORE',
    question: 'Can CORE be given through a feeding tube?',
    answer:
      'No. CORE is made to be taken by mouth only. It is not intended for any kind of feeding tube.',
  },
  {
    id: 'medicines',
    category: 'Using CORE',
    question: 'Can I mix CORE with medicines?',
    answer:
      'Do not mix medicines into CORE. Some medicines need to be taken apart from food or protein. Ask the pharmacist or doctor how to time CORE around the person’s medicines.',
  },
  {
    id: 'feeling-unwell',
    category: 'Using CORE',
    question: 'What should I do if someone feels unwell after taking CORE?',
    answer:
      'Stop using it and contact a doctor. If it is urgent, seek medical help straight away. You can then tell us about it using “Report a reaction or product problem” on the contact page.',
  },
  {
    id: 'surgery',
    category: 'Health situations',
    question: 'Can CORE be used before or after surgery?',
    answer:
      'Only if the surgical team agrees. Before an operation, CORE counts as food, not a clear fluid, so fasting instructions apply. After surgery, the team will advise when and what the person can eat and drink.',
  },
  {
    id: 'cancer',
    category: 'Health situations',
    question: 'Can someone having cancer treatment use CORE?',
    answer:
      'Please ask the treating cancer team first. CORE is not a treatment for cancer and has not been assessed for people having cancer treatment.',
  },
  {
    id: 'weight-loss',
    category: 'Health situations',
    question: 'Someone is losing weight without trying. Should they use CORE?',
    answer:
      'Unexplained weight loss should be checked by a doctor first. CORE does not replace that check, and the doctor can advise whether extra nutrition is right.',
  },
  {
    id: 'swallowing',
    category: 'Health situations',
    question: 'What if the person has trouble swallowing?',
    answer:
      'Do not use CORE unless their doctor or speech and swallowing therapist says it is safe. CORE is not intended for people who need thickened or texture-modified drinks.',
  },
  {
    id: 'diabetes',
    category: 'Health situations',
    question: 'Can someone with diabetes use CORE?',
    answer:
      'Ask their doctor or dietitian first. CORE contains carbohydrate, including a sugar called isomaltulose, and it is not designed or claimed for blood sugar control.',
  },
  {
    id: 'kidney-liver',
    category: 'Health situations',
    question: 'What about kidney disease, liver disease or a fluid limit?',
    answer:
      'Ask the treating doctor first. People with kidney or liver conditions, or who have been told to limit fluids, often need their protein and fluid intake planned carefully.',
  },
  {
    id: 'immune',
    category: 'Health situations',
    question: 'Can someone with a weakened immune system use CORE?',
    answer:
      'Ask the treating team first. CORE contains a live culture, which may not be suitable for people with a seriously weakened immune system, a central line, a heart valve problem or recent bowel surgery.',
  },
  {
    id: 'pregnancy',
    category: 'Health situations',
    question: 'Can I use CORE during pregnancy or while breastfeeding?',
    answer:
      'CORE has not been assessed for pregnancy or breastfeeding. Please talk to your doctor before using it.',
  },
  {
    id: 'children',
    category: 'Health situations',
    question: 'Can children use CORE?',
    answer: 'No. CORE is intended for adults only.',
  },
  {
    id: 'plant-protein',
    category: 'Ingredients',
    question: 'Is the protein in CORE plant-based?',
    answer:
      'Yes. CORE uses pea and rice protein together. Each provides amino acids that the other has less of, so combining them gives a broader mix.',
  },
  {
    id: 'energy-sources',
    category: 'Ingredients',
    question: 'Where does the energy in CORE come from?',
    answer:
      'From isomaltulose (a sugar made of glucose and fructose that is broken down more slowly than table sugar), medium-chain triglycerides and high-oleic sunflower oil.',
  },
  {
    id: 'fibre',
    category: 'Ingredients',
    question: 'What fibre does CORE contain?',
    answer:
      'CORE contains partially hydrolysed guar gum (PHGG), a soluble fibre that mixes without making a drink thick. Tolerance to fibre varies from person to person.',
  },
  {
    id: 'live-culture',
    category: 'Ingredients',
    question: 'Does CORE contain a probiotic?',
    answer:
      'CORE contains a live culture, Bacillus coagulans SNZ 1969. Research on a culture applies only to that specific strain, and we do not make health claims for it in CORE.',
  },
  {
    id: 'allergies',
    category: 'Ingredients',
    question: 'What about food allergies?',
    answer:
      'CORE contains pea protein, and guar gum also comes from a legume. People with legume allergies, including some people with peanut allergy, should check with their doctor first. Always read the allergen information on the product label.',
  },
  {
    id: 'vegan',
    category: 'Ingredients',
    question: 'Is CORE vegan?',
    answer:
      'CORE uses plant-derived protein, but we do not make a vegan claim. Please check the ingredient list on the product label.',
  },
  {
    id: 'where-to-buy',
    category: 'Buying',
    question: 'Where can I get CORE?',
    answer:
      'Please ask us through the enquiry form on the contact page and we will tell you how CORE can be obtained where you are.',
  },
];
