/* PHARM 126 — exam blueprint data.
   Add another mock exam by appending another object to EXAM_BANK.
   Required exam fields: id, title, description, timeLimitMinutes, sections.
   MCQ item shape: { id, q, hint, options: [{ text }], answer, why }
   Matching set shape: { id, title, choices: [{ id, text }], items: [{ id, prompt, hint, answer, why }] }
   For MCQ, `answer` is the zero-based option index.
   For matching, `answer` is the choice id (e.g. "C").
   `hint` and `why` are hidden during the exam and shown only in review. */
window.EXAM_BANK = [
  {
    id: "pharm126-final",
    title: "PHARM 126 — Final Mock Exam",
    description: "60 items covering the three long-exam coverages: Autacoids, Pain & Anti-Cancer; Cardiovascular & Blood; Respiratory, GI & Endocrine. 60-minute timer.",
    timeLimitMinutes: 60,
    sections: [
      {
        id: "mcq",
        title: "Part I — Multiple Choice",
        type: "mcq",
        instructions: "Choose the best answer. You can change your answers before you submit.",
        items: [
          {
            id: "mcq-01",
            q: "During the Lewis triple response, which component represents localized edema/swelling?",
            hint: "The triple response is redness, flare, and wheal.",
            options: [
              { text: "Redness" },
              { text: "Flare" },
              { text: "Wheal" },
              { text: "Leukotriene surge" }
            ],
            answer: 2,
            why: "Wheal formation is the edema/swelling component. Flare is the spreading redness, and redness is the initial vasodilation."
          },
          {
            id: "mcq-02",
            q: "According to the exam key, how are H2-receptor blockers taken for acid suppression?",
            hint: "Think once-daily bedtime dosing with an 8-week limit.",
            options: [
              { text: "Once daily at bedtime for up to 8 weeks" },
              { text: "Three times daily for 6 months" },
              { text: "Every 4 hours indefinitely" },
              { text: "Once weekly for 1 year" }
            ],
            answer: 0,
            why: "H2 blockers are taken once daily at bedtime for up to 8 weeks."
          },
          {
            id: "mcq-03",
            q: "Serotonin is synthesized from which amino acid?",
            hint: "It starts with 'trypto-'.",
            options: [
              { text: "Tyrosine" },
              { text: "Tryptophan" },
              { text: "Histidine" },
              { text: "Glutamate" }
            ],
            answer: 1,
            why: "Serotonin is derived from tryptophan."
          },
          {
            id: "mcq-04",
            q: "Which drug increases lower esophageal sphincter tone in people with GERD?",
            hint: "Prokinetic agent associated with GERD.",
            options: [
              { text: "Alosetron" },
              { text: "Tegaserod" },
              { text: "Ondansetron" },
              { text: "Cisapride" }
            ],
            answer: 3,
            why: "Cisapride increases muscle tone in the esophageal sphincter in people with GERD."
          },
          {
            id: "mcq-05",
            q: "Which agent is used for short-term treatment of irritable bowel syndrome?",
            hint: "5-HT4 partial agonist used short-term for IBS.",
            options: [
              { text: "Alosetron" },
              { text: "Cisapride" },
              { text: "Tegaserod" },
              { text: "Loperamide" }
            ],
            answer: 2,
            why: "Tegaserod is a 5-HT4 partial agonist used for short-term treatment of IBS."
          },
          {
            id: "mcq-06",
            q: "Which 5-HT3 receptor antagonist is used for diarrhea-predominant IBS?",
            hint: "Look for the 5-HT3 antagonist.",
            options: [
              { text: "Alosetron" },
              { text: "Tegaserod" },
              { text: "Ondansetron" },
              { text: "Aprepitant" }
            ],
            answer: 0,
            why: "Alosetron is a 5-HT3 receptor antagonist used for diarrhea-predominant IBS."
          },
          {
            id: "mcq-07",
            q: "Which receptor profile matches methysergide?",
            hint: "Ergot derivative with mixed serotonergic activity: 5-HT1B/1D agonist plus 5-HT2 antagonist.",
            options: [
              { text: "5-HT2A partial agonist" },
              { text: "5-HT1B/1D agonist and 5-HT2 antagonist" },
              { text: "5-HT3 antagonist" },
              { text: "Dopamine D2 agonist" }
            ],
            answer: 1,
            why: "Methysergide is a 5-HT1B/1D receptor agonist and a 5-HT2 antagonist. LSD is a 5-HT2A partial agonist."
          },
          {
            id: "mcq-08",
            q: "Which set of findings describes salicylism?",
            hint: "Too much salicylate: ringing in the ears plus GI and neurologic effects.",
            options: [
              { text: "Gynecomastia, galactorrhea, and sexual dysfunction" },
              { text: "Black stool, bad taste, and tongue discoloration" },
              { text: "Cushingoid features and hyperglycemia" },
              { text: "Tinnitus, nausea, vomiting, hyperthermia, confusion, and convulsions" }
            ],
            answer: 3,
            why: "Salicylism presents with tinnitus, nausea, vomiting, hyperthermia, confusion, and convulsions."
          },
          {
            id: "mcq-09",
            q: "Which NSAID is used to close a patent ductus arteriosus?",
            hint: "Acetic acid NSAID used to close PDA.",
            options: [
              { text: "Misoprostol" },
              { text: "Alprostadil" },
              { text: "Indomethacin" },
              { text: "Ketorolac" }
            ],
            answer: 2,
            why: "Indomethacin is the NSAID used to close a PDA; prostaglandins keep the ductus open."
          },
          {
            id: "mcq-10",
            q: "Which opioid is approximately 80–100 times more potent than morphine?",
            hint: "Transdermal patch; rapid onset and very short half-life.",
            options: [
              { text: "Fentanyl" },
              { text: "Codeine" },
              { text: "Meperidine" },
              { text: "Morphine" }
            ],
            answer: 0,
            why: "Fentanyl is about 80–100 times more potent than morphine."
          },
          {
            id: "mcq-11",
            q: "Which COX-2 inhibitor was withdrawn worldwide in 2004 because of myocardial infarction and stroke risk?",
            hint: "COX-2 selective agent withdrawn in 2004.",
            options: [
              { text: "Celecoxib" },
              { text: "Sulindac" },
              { text: "Mesalamine" },
              { text: "Rofecoxib" }
            ],
            answer: 3,
            why: "Rofecoxib was withdrawn worldwide in 2004 because it increased MI and stroke risk; it does not inhibit platelet aggregation."
          },
          {
            id: "mcq-12",
            q: "Which anticancer drug blocks folate reduction by inhibiting dihydrofolate reductase (DHFR)?",
            hint: "Folate antagonist; DHFR inhibitor.",
            options: [
              { text: "5-Fluorouracil" },
              { text: "Methotrexate" },
              { text: "Cisplatin" },
              { text: "Paclitaxel" }
            ],
            answer: 1,
            why: "Methotrexate inhibits DHFR, blocking folate reduction; it is an antimetabolite."
          },
          {
            id: "mcq-13",
            q: "Which drug binds to DNA and inhibits topoisomerase II?",
            hint: "Anthracycline-like drug; topoisomerase II inhibitor.",
            options: [
              { text: "Irinotecan" },
              { text: "Methotrexate" },
              { text: "Mitoxantrone" },
              { text: "Vincristine" }
            ],
            answer: 2,
            why: "Mitoxantrone binds DNA and inhibits topoisomerase II."
          },
          {
            id: "mcq-14",
            q: "Which taxane is used for ovarian cancer?",
            hint: "Taxane; ovarian cancer.",
            options: [
              { text: "Paclitaxel" },
              { text: "Vinblastine" },
              { text: "Tamoxifen" },
              { text: "Methotrexate" }
            ],
            answer: 0,
            why: "Paclitaxel is a taxane used for ovarian cancer."
          },
          {
            id: "mcq-15",
            q: "Which anticancer drug is associated with hemorrhagic cystitis?",
            hint: "Bladder toxicity; 'cyclo-phosphamide → cystitis'.",
            options: [
              { text: "Cisplatin" },
              { text: "Methotrexate" },
              { text: "Vinblastine" },
              { text: "Cyclophosphamide" }
            ],
            answer: 3,
            why: "Cyclophosphamide causes hemorrhagic cystitis; cisplatin is nephrotoxic, methotrexate is hepatotoxic, and vinca alkaloids cause neurotoxicity."
          },
          {
            id: "mcq-16",
            q: "Which ACE inhibitor is not a prodrug?",
            hint: "It is active as given; the others need activation.",
            options: [
              { text: "Enalapril" },
              { text: "Captopril" },
              { text: "Ramipril" },
              { text: "Quinapril" }
            ],
            answer: 1,
            why: "Captopril is an active ACE inhibitor; enalapril, ramipril, and quinapril are prodrugs."
          },
          {
            id: "mcq-17",
            q: "Which drug is the drug of choice for acute supraventricular tachycardia when given IV?",
            hint: "Very short-acting; given as a rapid IV bolus.",
            options: [
              { text: "Amiodarone" },
              { text: "Atenolol" },
              { text: "Magnesium sulfate" },
              { text: "Adenosine" }
            ],
            answer: 3,
            why: "Adenosine is the DOC for acute SVT when given IV."
          },
          {
            id: "mcq-18",
            q: "Which medication reduces mortality in patients with left ventricular systolic dysfunction and heart failure after acute MI?",
            hint: "Selective aldosterone antagonist.",
            options: [
              { text: "Eplerenone" },
              { text: "Milrinone" },
              { text: "Digoxin" },
              { text: "Dobutamine" }
            ],
            answer: 0,
            why: "Eplerenone reduces mortality in LV systolic dysfunction and HF after acute MI."
          },
          {
            id: "mcq-19",
            q: "Which antiarrhythmic class is used for refractory (recurrent) ventricular arrhythmias but is contraindicated in patients who had a myocardial infarction?",
            hint: "Class 1C sodium channel blockers.",
            options: [
              { text: "Class Ib" },
              { text: "Class Ia" },
              { text: "Class Ic" },
              { text: "Class III" }
            ],
            answer: 2,
            why: "Class 1C sodium channel blockers are used for refractory ventricular arrhythmias but are contraindicated in patients with prior MI."
          },
          {
            id: "mcq-20",
            q: "Which order correctly ranks sodium channel blockade?",
            hint: "C is strongest; B is weakest.",
            options: [
              { text: "Class 1A > 1B > 1C" },
              { text: "Class 1C > 1A > 1B" },
              { text: "Class 1B > 1C > 1A" },
              { text: "Class 1C > 1B > 1A" }
            ],
            answer: 1,
            why: "Sodium channel blockade follows Class 1C > 1A > 1B."
          },
          {
            id: "mcq-21",
            q: "Which agent is used for digitalis-toxic ventricular tachyarrhythmia?",
            hint: "Electrolyte also used for torsades.",
            options: [
              { text: "Adenosine" },
              { text: "Lidocaine" },
              { text: "Dofetilide" },
              { text: "Magnesium sulfate" }
            ],
            answer: 3,
            why: "Magnesium sulfate is used for digitalis-toxic ventricular tachyarrhythmia."
          },
          {
            id: "mcq-22",
            q: "What is the therapeutic serum concentration of digoxin?",
            hint: "Sub-ng/mL range.",
            options: [
              { text: "0.5–1 ng/mL" },
              { text: "5–15 ng/mL" },
              { text: "0.1–0.2 ng/mL" },
              { text: "10–20 ng/mL" }
            ],
            answer: 0,
            why: "The therapeutic digoxin level is 0.5–1 ng/mL; 5–15 mcg/mL is the methylxanthine range."
          },
          {
            id: "mcq-23",
            q: "Which antiarrhythmic is first-line in patients with atrial fibrillation and heart failure or CAD?",
            hint: "Class III antiarrhythmic; not sotalol.",
            options: [
              { text: "Propafenone" },
              { text: "Verapamil" },
              { text: "Dofetilide" },
              { text: "Mexiletine" }
            ],
            answer: 2,
            why: "Dofetilide is the first-line antiarrhythmic for AF with HF or CAD per the answer key."
          },
          {
            id: "mcq-24",
            q: "What are the components of fibrin glue?",
            hint: "Fibrinogen, thrombin, and calcium.",
            options: [
              { text: "Fibrinogen + heparin + platelet factor" },
              { text: "Fibrinogen + thrombin + calcium" },
              { text: "Thrombin + factor VIII + calcium" },
              { text: "Collagen + epinephrine + thrombin" }
            ],
            answer: 1,
            why: "Fibrin glue contains fibrinogen, thrombin, and calcium."
          },
          {
            id: "mcq-25",
            q: "Which agent is identified as a styptic?",
            hint: "Mineral oxide used topically to stop bleeding.",
            options: [
              { text: "Tranexamic acid" },
              { text: "Eptacog beta" },
              { text: "Fibrin glue" },
              { text: "Titanium dioxide" }
            ],
            answer: 3,
            why: "Titanium dioxide is listed as a styptic."
          },
          {
            id: "mcq-26",
            q: "Which factor product is produced in genetically engineered rabbit milk?",
            hint: "Beta, from rabbit milk.",
            options: [
              { text: "Eptacog beta" },
              { text: "Eptacog alfa" },
              { text: "Tranexamic acid" },
              { text: "Desmopressin" }
            ],
            answer: 0,
            why: "Eptacog beta is produced in genetically engineered rabbit milk."
          },
          {
            id: "mcq-27",
            q: "Which antifibrinolytic is about 10 times more potent than EACA?",
            hint: "10× EACA.",
            options: [
              { text: "Desmopressin" },
              { text: "Fibrin glue" },
              { text: "Tranexamic acid" },
              { text: "Eptacog alfa" }
            ],
            answer: 2,
            why: "Tranexamic acid is about 10 times more potent than EACA."
          },
          {
            id: "mcq-28",
            q: "Why is heparin never administered intramuscularly?",
            hint: "Local bleeding risk.",
            options: [
              { text: "It causes severe hypertension" },
              { text: "It can cause hematoma" },
              { text: "It is inactivated by muscle" },
              { text: "It causes hemolysis" }
            ],
            answer: 1,
            why: "IM heparin can cause hematoma; heparin is given IV or subcutaneously."
          },
          {
            id: "mcq-29",
            q: "Which vasodilator acts by activating dopamine receptors?",
            hint: "Dopamine receptor 'fen-' drug.",
            options: [
              { text: "Diazoxide" },
              { text: "Sodium nitroprusside" },
              { text: "Diltiazem" },
              { text: "Fenoldopam" }
            ],
            answer: 3,
            why: "Fenoldopam activates dopamine receptors; diazoxide opens K+ channels, nitroprusside releases NO, and diltiazem/verapamil reduce Ca2+ influx."
          },
          {
            id: "mcq-30",
            q: "Which is the earliest/most sensitive test for iron deficiency anemia?",
            hint: "Earliest iron store test.",
            options: [
              { text: "Serum ferritin" },
              { text: "Hemoglobin" },
              { text: "Serum iron" },
              { text: "MCV" }
            ],
            answer: 0,
            why: "Serum ferritin is the earliest and most sensitive test for iron deficiency."
          },
          {
            id: "mcq-31",
            q: "What is the therapeutic range of methylxanthines?",
            hint: "Low-microgram range.",
            options: [
              { text: "0.5–1 mcg/mL" },
              { text: "5–15 mcg/mL" },
              { text: "15–30 mcg/mL" },
              { text: "50–100 mcg/mL" }
            ],
            answer: 1,
            why: "Methylxanthine therapeutic range is 5–15 mcg/mL; 0.5–1 ng/mL is digoxin."
          },
          {
            id: "mcq-32",
            q: "What is first-line therapy for moderate-to-severe asthma?",
            hint: "Inhaled anti-inflammatory controller.",
            options: [
              { text: "Oral theophylline" },
              { text: "Short-acting beta-2 agonist alone" },
              { text: "Omalizumab" },
              { text: "Inhaled glucocorticosteroids" }
            ],
            answer: 3,
            why: "Inhaled glucocorticosteroids are first-line for moderate-to-severe asthma."
          },
          {
            id: "mcq-33",
            q: "Which drug prevents IgE binding to mast cells, preventing degranulation?",
            hint: "Anti-IgE monoclonal antibody.",
            options: [
              { text: "Nedocromil sodium" },
              { text: "Montelukast" },
              { text: "Omalizumab" },
              { text: "Theophylline" }
            ],
            answer: 2,
            why: "Omalizumab binds IgE and prevents it from binding to mast cells, preventing degranulation."
          },
          {
            id: "mcq-34",
            q: "What is the foundation of therapy for COPD?",
            hint: "Bronchodilator combination.",
            options: [
              { text: "Anticholinergic agents + beta-2 adrenergic agonists" },
              { text: "Inhaled corticosteroids alone" },
              { text: "Oral corticosteroids + theophylline" },
              { text: "Omalizumab + montelukast" }
            ],
            answer: 0,
            why: "The foundation of COPD therapy is anticholinergic agents plus beta-2 adrenergic agonists."
          },
          {
            id: "mcq-35",
            q: "What route is used for status asthmaticus according to the key?",
            hint: "The key says 'IV'.",
            options: [
              { text: "Oral" },
              { text: "IV" },
              { text: "Inhaled only" },
              { text: "Sublingual" }
            ],
            answer: 1,
            why: "Status asthmaticus is treated with IV therapy (e.g., IV glucocorticosteroids)."
          },
          {
            id: "mcq-36",
            q: "Which drug binds the H+/K+-ATPase enzyme system and suppresses gastric acid secretion?",
            hint: "Proton pump inhibitor.",
            options: [
              { text: "Cimetidine" },
              { text: "Sucralfate" },
              { text: "Bismuth" },
              { text: "Omeprazole" }
            ],
            answer: 3,
            why: "Omeprazole binds the H+/K+-ATPase system and suppresses gastric acid secretion."
          },
          {
            id: "mcq-37",
            q: "Prolonged proton pump inhibitor therapy can cause subnormal levels of which vitamin?",
            hint: "B12 deficiency with long-term PPI.",
            options: [
              { text: "Vitamin C" },
              { text: "Vitamin K" },
              { text: "Vitamin B12" },
              { text: "Folate" }
            ],
            answer: 2,
            why: "Long-term PPI therapy can cause subnormal vitamin B12 levels."
          },
          {
            id: "mcq-38",
            q: "Which is a prokinetic agent?",
            hint: "Dopamine antagonist prokinetic.",
            options: [
              { text: "Domperidone" },
              { text: "Omeprazole" },
              { text: "Bisacodyl" },
              { text: "Lactulose" }
            ],
            answer: 0,
            why: "Domperidone is a prokinetic agent."
          },
          {
            id: "mcq-39",
            q: "Which agent is used to treat hepatic encephalopathy?",
            hint: "Osmotic laxative that lowers ammonia.",
            options: [
              { text: "Psyllium" },
              { text: "Lactulose" },
              { text: "Mineral oil" },
              { text: "Bisacodyl" }
            ],
            answer: 1,
            why: "Lactulose is an osmotic laxative used for hepatic encephalopathy."
          },
          {
            id: "mcq-40",
            q: "Which laxative directly stimulates sensory and enteric/parasympathetic nerves in the colonic mucosa and intramural plexus?",
            hint: "Stimulant/irritant laxative.",
            options: [
              { text: "Docusate" },
              { text: "Polycarbophil" },
              { text: "Lactulose" },
              { text: "Bisacodyl" }
            ],
            answer: 3,
            why: "Bisacodyl is a stimulant/irritant laxative that acts on the colonic mucosa and intramural plexus."
          },
          {
            id: "mcq-41",
            q: "Which drug is a neurokinin receptor antagonist used as an antiemetic?",
            hint: "NK1 antagonist.",
            options: [
              { text: "Dronabinol" },
              { text: "Hyoscine" },
              { text: "Aprepitant" },
              { text: "Domperidone" }
            ],
            answer: 2,
            why: "Aprepitant is a neurokinin receptor antagonist used as an antiemetic."
          },
          {
            id: "mcq-42",
            q: "Which agent is best for motion sickness?",
            hint: "Anticholinergic antimotion-sickness drug.",
            options: [
              { text: "Hyoscine" },
              { text: "Aprepitant" },
              { text: "Dronabinol" },
              { text: "Ondansetron" }
            ],
            answer: 0,
            why: "Hyoscine is the best agent for motion sickness."
          },
          {
            id: "mcq-43",
            q: "What are the components of Humulin N?",
            hint: "NPH = neutral protamine Hagedorn.",
            options: [
              { text: "Insulin alone" },
              { text: "Insulin + zinc + protamine + phosphate buffer" },
              { text: "Insulin + zinc only" },
              { text: "Insulin + zinc + protamine + acetone" }
            ],
            answer: 1,
            why: "Humulin N contains insulin, zinc, protamine, and phosphate buffer."
          },
          {
            id: "mcq-44",
            q: "Which adverse effect is associated with GLP-1 receptor agonists?",
            hint: "Think pancreas.",
            options: [
              { text: "Hypoglycemia only" },
              { text: "Genital yeast infections" },
              { text: "Cardiovascular risks" },
              { text: "Pancreatitis" }
            ],
            answer: 3,
            why: "GLP-1 receptor agonists are associated with pancreatitis; glinides/sulfonylureas cause hypoglycemia, TZDs cardiovascular risks, SGLT2 inhibitors genital yeast infections, and biguanides nausea."
          },
          {
            id: "mcq-45",
            q: "Which drug is FDA-approved as an abortifacient for 7 weeks?",
            hint: "Progesterone receptor antagonist.",
            options: [
              { text: "Misoprostol" },
              { text: "Dinoprostone" },
              { text: "Mifepristone" },
              { text: "Alprostadil" }
            ],
            answer: 2,
            why: "Mifepristone is FDA-approved for 7 weeks as an abortifacient."
          }
        ]
      },
      {
        id: "matching",
        title: "Part II — Matching Type",
        type: "matching",
        instructions: "Each set has a shared list of choices. Match each prompt to the best choice. Choices may be used once, more than once, or not at all unless stated otherwise.",
        sets: [
          {
            id: "match-a",
            title: "Set A — Autacoids, Pain, and Anti-Cancer",
            choices: [
              { id: "A", text: "Misoprostol" },
              { id: "B", text: "Dinoprostone" },
              { id: "C", text: "Ergonovine" },
              { id: "D", text: "Ketorolac" },
              { id: "E", text: "Codeine" },
              { id: "F", text: "Fentanyl" },
              { id: "G", text: "Indomethacin" },
              { id: "H", text: "Rofecoxib" }
            ],
            items: [
              {
                id: "match-a-01",
                prompt: "Prevents NSAID-induced gastric ulceration",
                hint: "PGE1 analogue for ulcer prophylaxis.",
                answer: "A",
                why: "Misoprostol is a prostaglandin E1 analogue that helps prevent NSAID-induced gastric ulceration by reducing gastric acid secretion and protecting the mucosa."
              },
              {
                id: "match-a-02",
                prompt: "Induces abortion at less than 28 weeks and can also induce full-term labor",
                hint: "PGE2 analogue for labor/abortion.",
                answer: "B",
                why: "Dinoprostone (PGE2) is used to induce abortion before 28 weeks and to induce full-term labor."
              },
              {
                id: "match-a-03",
                prompt: "Used for postpartum hemorrhage, migraine, and headaches",
                hint: "Ergot alkaloid.",
                answer: "C",
                why: "Ergonovine is an ergot alkaloid used for postpartum hemorrhage, migraine, and headaches."
              },
              {
                id: "match-a-04",
                prompt: "As effective as morphine or meperidine for short-term relief of moderate-to-severe pain",
                hint: "Potent short-term NSAID.",
                answer: "D",
                why: "Ketorolac is an NSAID with analgesic efficacy comparable to morphine or meperidine for short-term moderate-to-severe pain."
              },
              {
                id: "match-a-05",
                prompt: "Narcotic analgesic that is not analgesic until metabolized to morphine",
                hint: "Prodrug opioid.",
                answer: "E",
                why: "Codeine must be metabolized to morphine to produce analgesia."
              }
            ]
          },
          {
            id: "match-b",
            title: "Set B — Antiarrhythmic Classes",
            choices: [
              { id: "A", text: "Class Ia" },
              { id: "B", text: "Class Ib" },
              { id: "C", text: "Class Ic" },
              { id: "D", text: "Class III" },
              { id: "E", text: "Class IV" },
              { id: "F", text: "Phase 0" },
              { id: "G", text: "Phase 2" },
              { id: "H", text: "Phase 3" }
            ],
            items: [
              {
                id: "match-b-01",
                prompt: "Propafenone belongs to which antiarrhythmic class?",
                hint: "Class Ic.",
                answer: "C",
                why: "Propafenone is a Class Ic sodium channel blocker."
              },
              {
                id: "match-b-02",
                prompt: "Phenytoin belongs to which antiarrhythmic class?",
                hint: "Class Ib.",
                answer: "B",
                why: "Phenytoin is a Class Ib sodium channel blocker."
              },
              {
                id: "match-b-03",
                prompt: "Procainamide belongs to which antiarrhythmic class?",
                hint: "Class Ia.",
                answer: "A",
                why: "Procainamide is a Class Ia sodium channel blocker."
              },
              {
                id: "match-b-04",
                prompt: "Nifedipine belongs to which antiarrhythmic class?",
                hint: "Calcium channel blocker = Class IV.",
                answer: "E",
                why: "Nifedipine is a calcium channel blocker, corresponding to Class IV antiarrhythmics."
              },
              {
                id: "match-b-05",
                prompt: "Sotalol belongs to which antiarrhythmic class?",
                hint: "Beta blocker with Class III action.",
                answer: "D",
                why: "Sotalol is a Class III antiarrhythmic and also a beta blocker."
              }
            ]
          },
          {
            id: "match-c",
            title: "Set C — Gastrointestinal Drug Adverse Effects",
            choices: [
              { id: "A", text: "Cimetidine" },
              { id: "B", text: "Propantheline" },
              { id: "C", text: "Magnesium hydroxide" },
              { id: "D", text: "Bismuth" },
              { id: "E", text: "Sucralfate" },
              { id: "F", text: "Omeprazole" },
              { id: "G", text: "Domperidone" },
              { id: "H", text: "Lactulose" }
            ],
            items: [
              {
                id: "match-c-01",
                prompt: "H2 blocker associated with gynecomastia",
                hint: "H2 blocker; antiandrogen effect.",
                answer: "A",
                why: "Cimetidine, an H2-receptor blocker, can cause gynecomastia."
              },
              {
                id: "match-c-02",
                prompt: "Anticholinergic that can cause urinary retention",
                hint: "Muscarinic blocker.",
                answer: "B",
                why: "Propantheline is an anticholinergic that can cause urinary retention."
              },
              {
                id: "match-c-03",
                prompt: "Antacid that commonly causes diarrhea",
                hint: "Magnesium-containing antacid.",
                answer: "C",
                why: "Magnesium hydroxide acts as an osmotic antacid/laxative and commonly causes diarrhea."
              },
              {
                id: "match-c-04",
                prompt: "Drug that causes blackening of the stool",
                hint: "Used in H. pylori regimens.",
                answer: "D",
                why: "Bismuth can cause blackening of the stool."
              },
              {
                id: "match-c-05",
                prompt: "Mucosal protectant associated with constipation",
                hint: "Sulfated sucrose compound.",
                answer: "E",
                why: "Sucralfate is a mucosal protectant associated with constipation."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "pharm126-exam1",
    title: "PHARM 126 — Exam 1 Mock Exam",
    description: "60 items covering Exam 1 only: Autacoids, Pain, and Anti-Cancer. 60-minute timer.",
    timeLimitMinutes: 60,
    sections: [
      {
        id: "exam1-mcq",
        title: "Part I — Multiple Choice",
        type: "mcq",
        instructions: "Choose the best answer. You can change your answers before you submit.",
        items: [
          {
            id: "e1-mcq-01",
            q: "The term autacoid comes from 'autos' and 'akos' (or 'acos'). What does it mean?",
            hint: "Auto- = self; -acoid = relief/drug.",
            options: [
              { text: "Hormone acting at a distant organ" },
              { text: "Enzyme that destroys inflammatory mediators" },
              { text: "Self-relief/drug" },
              { text: "Synthetic prostaglandin analogue" }
            ],
            answer: 2,
            why: "Autacoids are 'autos' (self) + 'acos' (relief/drug) — local hormones acting near their site of synthesis."
          },
          {
            id: "e1-mcq-02",
            q: "Histamine is derived from which dietary amino acid?",
            hint: "It starts with 'histi-'.",
            options: [
              { text: "Tryptophan" },
              { text: "Histidine" },
              { text: "Tyrosine" },
              { text: "Glutamine" }
            ],
            answer: 1,
            why: "Histamine is derived from the dietary amino acid histidine."
          },
          {
            id: "e1-mcq-03",
            q: "Which histamine receptor on parietal cells mediates increased gastric acid secretion?",
            hint: "The 'G' in GERD/acid is H2.",
            options: [
              { text: "H2" },
              { text: "H1" },
              { text: "H3" },
              { text: "H4" }
            ],
            answer: 0,
            why: "H2 receptors on parietal cells mediate increased gastric acid secretion."
          },
          {
            id: "e1-mcq-04",
            q: "Which histamine receptor is located on histaminergic neurons and is associated with cognitive effects, pain, and sleep?",
            hint: "H3 is on histaminergic neurons.",
            options: [
              { text: "H1" },
              { text: "H2" },
              { text: "H4" },
              { text: "H3" }
            ],
            answer: 3,
            why: "H3 receptors are located on histaminergic neurons and have been associated with cognitive effects, pain, and sleep."
          },
          {
            id: "e1-mcq-05",
            q: "Which drug causes non-immunological histamine release by displacing histamine from its heparin–protein complex?",
            hint: "Neuromuscular blocker; morphine and atropine do this too.",
            options: [
              { text: "Cromolyn sodium" },
              { text: "Epinephrine" },
              { text: "Tubocurarine" },
              { text: "Zileuton" }
            ],
            answer: 2,
            why: "Tubocurarine, morphine, and atropine chemically release histamine by displacing histamine from its heparin–protein complex."
          },
          {
            id: "e1-mcq-06",
            q: "What is the major degradation product of histamine?",
            hint: "N-methylimidazole acetic acid — not 5-HIAA or NAPQI.",
            options: [
              { text: "Imidazoleacetic acid riboside" },
              { text: "N-methylimidazole acetic acid" },
              { text: "5-hydroxyindoleacetic acid" },
              { text: "N-acetyl-p-benzoquinone imine" }
            ],
            answer: 1,
            why: "The major degradation product of histamine is N-methylimidazole acetic acid; imidazoleacetic acid riboside is the minor metabolite."
          },
          {
            id: "e1-mcq-07",
            q: "Which drug is the drug of choice for anaphylactic shock and acts as a physiologic antagonist of histamine?",
            hint: "It acts on β2 receptors to reverse H1 effects.",
            options: [
              { text: "Epinephrine" },
              { text: "Diphenhydramine" },
              { text: "Cimetidine" },
              { text: "Cromolyn sodium" }
            ],
            answer: 0,
            why: "Epinephrine is the DOC for anaphylaxis; it acts as a physiologic antagonist by producing effects opposite to those of histamine via β2 receptors."
          },
          {
            id: "e1-mcq-08",
            q: "Which statement is true of first-generation H1 antihistamines?",
            hint: "First generation = sedating + anticholinergic.",
            options: [
              { text: "They do not cross the blood–brain barrier" },
              { text: "They have fewer CNS effects than second-generation agents" },
              { text: "They are selective H2 blockers" },
              { text: "They cross the blood–brain barrier, causing sedation, and have anticholinergic effects" }
            ],
            answer: 3,
            why: "First-generation H1 blockers cross the blood–brain barrier, causing sedation, and have anticholinergic effects."
          },
          {
            id: "e1-mcq-09",
            q: "Which H1 antihistamines were withdrawn because of cardiovascular effects or fatal arrhythmia?",
            hint: "Two second-generation drugs withdrawn in the 1990s.",
            options: [
              { text: "Fexofenadine and loratadine" },
              { text: "Cetirizine and loratadine" },
              { text: "Astemizole and terfenadine" },
              { text: "Diphenhydramine and doxylamine" }
            ],
            answer: 2,
            why: "Astemizole and terfenadine were withdrawn because of cardiovascular effects or fatal arrhythmia."
          },
          {
            id: "e1-mcq-10",
            q: "Concomitant use of CYP3A4 inhibitors, especially macrolides, with astemizole or terfenadine increases the risk of what?",
            hint: "CYP3A4 inhibition raises drug levels and causes arrhythmia.",
            options: [
              { text: "Reduced antihistamine effect" },
              { text: "Cardiac adverse effects, particularly fatal arrhythmia" },
              { text: "Severe anticholinergic crisis" },
              { text: "Hepatocellular necrosis" }
            ],
            answer: 1,
            why: "CYP3A4 inhibitors, particularly macrolides, increase the risk of cardiac adverse effects (especially fatal arrhythmia) with terfenadine and astemizole."
          },
          {
            id: "e1-mcq-11",
            q: "Which H2 blocker binds androgen receptors and can cause impotence, gynecomastia, and galactorrhea?",
            hint: "The oldest H2 blocker.",
            options: [
              { text: "Cimetidine" },
              { text: "Famotidine" },
              { text: "Ranitidine" },
              { text: "Nizatidine" }
            ],
            answer: 0,
            why: "Cimetidine binds androgen receptors and can cause impotence, gynecomastia, and galactorrhea."
          },
          {
            id: "e1-mcq-12",
            q: "Serotonin is broken down by monoamine oxidase into which primary metabolite?",
            hint: "5-HIAA.",
            options: [
              { text: "N-methylimidazole acetic acid" },
              { text: "Histidine" },
              { text: "Tryptophan" },
              { text: "5-hydroxyindoleacetic acid (5-HIAA)" }
            ],
            answer: 3,
            why: "Serotonin is broken down by monoamine oxidase into 5-hydroxyindoleacetic acid (5-HIAA)."
          },
          {
            id: "e1-mcq-13",
            q: "Which receptor is found in the chemoreceptor trigger zone and mediates nausea/emesis?",
            hint: "The same receptor targeted by alosetron and ondansetron.",
            options: [
              { text: "5-HT1B/1D" },
              { text: "5-HT2" },
              { text: "5-HT3" },
              { text: "H2" }
            ],
            answer: 2,
            why: "5-HT3 receptors are found in the chemoreceptor trigger zone; their activation causes nausea and emesis."
          },
          {
            id: "e1-mcq-14",
            q: "Ergot alkaloids are produced by which fungus, which infects rye and related cereals?",
            hint: "The fungus of ergotism ('St. Anthony's fire').",
            options: [
              { text: "Tolypocladium inflatum" },
              { text: "Claviceps purpurea" },
              { text: "Camptotheca acuminata" },
              { text: "Podophyllum peltatum" }
            ],
            answer: 1,
            why: "Ergot alkaloids are produced by Claviceps purpurea, which infects rye and related cereals."
          },
          {
            id: "e1-mcq-15",
            q: "Which prostaglandin analogue is used to prevent NSAID-induced GI ulcers but is contraindicated in pregnancy?",
            hint: "PGE1 analogue; causes uterine contraction/expulsion.",
            options: [
              { text: "Misoprostol" },
              { text: "Dinoprostone" },
              { text: "Alprostadil" },
              { text: "Ergonovine" }
            ],
            answer: 0,
            why: "Misoprostol, a PGE1 analogue, prevents NSAID-induced GI ulcers but is contraindicated in pregnancy because it can cause bleeding and expulsion of the products of conception."
          },
          {
            id: "e1-mcq-16",
            q: "Which fibers transmit sharp, immediate pain?",
            hint: "A = fast; C = slow.",
            options: [
              { text: "Slow, unmyelinated C-fibers" },
              { text: "Fast, myelinated A-fibers" },
              { text: "Thin, unmyelinated gray fibers" },
              { text: "Cholinergic vagal fibers" }
            ],
            answer: 1,
            why: "Fast, sharp, immediate pain is transmitted by myelinated A-fibers; slow, dull, aching pain is transmitted by unmyelinated C-fibers."
          },
          {
            id: "e1-mcq-17",
            q: "After synapsing in the dorsal horn, pain signals cross over and ascend through which tract?",
            hint: "Spino- + thalamic.",
            options: [
              { text: "Corticospinal tract" },
              { text: "Dorsal column–medial lemniscus" },
              { text: "Spinocerebellar tract" },
              { text: "Spinothalamic tract" }
            ],
            answer: 3,
            why: "After entering the dorsal horn and synapsing, pain signals cross over to the opposite side and ascend through the spinothalamic tract."
          },
          {
            id: "e1-mcq-18",
            q: "Which brain structure interprets the location and intensity of pain?",
            hint: "The sensory cortex.",
            options: [
              { text: "Somatosensory cortex" },
              { text: "Limbic system" },
              { text: "Thalamus" },
              { text: "Brainstem reticular formation" }
            ],
            answer: 0,
            why: "The somatosensory cortex interprets the location and intensity of pain; the thalamus relays signals and the limbic system mediates emotional responses."
          },
          {
            id: "e1-mcq-19",
            q: "Which is an example of chronic episodic pain?",
            hint: "The transcript's example is a recurring headache.",
            options: [
              { text: "Postoperative pain" },
              { text: "Acute injury pain" },
              { text: "Migraine headache" },
              { text: "Labor pain" }
            ],
            answer: 2,
            why: "Chronic episodic pain is pain that occurs intermittently; migraine headache is the transcript's example."
          },
          {
            id: "e1-mcq-20",
            q: "Which statement about COX-1 is correct?",
            hint: "COX-1 is the constitutive, 'housekeeping' enzyme.",
            options: [
              { text: "It is induced only by cytokines and bacterial lipopolysaccharide" },
              { text: "It is constitutively expressed in nearly all tissues and serves normal physiological functions" },
              { text: "It is absent from resting cells, like COX-2" },
              { text: "It is not involved in platelet thromboxane production" }
            ],
            answer: 1,
            why: "COX-1 is constitutively expressed in nearly all tissues and serves normal physiological functions; COX-2 is induced by cytokines and lipopolysaccharide."
          },
          {
            id: "e1-mcq-21",
            q: "A fentanyl patch takes how long to reach maximum effect?",
            hint: "Onset is 12 hours; maximum effect is longer.",
            options: [
              { text: "1 hour" },
              { text: "4 hours" },
              { text: "12 hours" },
              { text: "24 hours" }
            ],
            answer: 3,
            why: "The fentanyl patch takes 12 hours for onset and 24 hours to reach maximum effect."
          },
          {
            id: "e1-mcq-22",
            q: "Aspirin's antiplatelet effect persists for the lifetime of the platelet because aspirin...",
            hint: "It covalently modifies COX.",
            options: [
              { text: "Irreversibly inhibits COX" },
              { text: "Reversibly inhibits COX" },
              { text: "Stimulates prostacyclin production" },
              { text: "Blocks platelet ADP receptors" }
            ],
            answer: 0,
            why: "Aspirin irreversibly inhibits COX; because platelets cannot synthesize new COX, the antiplatelet effect lasts for the platelet's lifetime."
          },
          {
            id: "e1-mcq-23",
            q: "Aspirin use during a viral illness such as chickenpox or influenza in children is associated with which serious condition?",
            hint: "A rare fatal disorder with hepatitis and cerebral edema.",
            options: [
              { text: "Aplastic anemia" },
              { text: "Nephrotic syndrome" },
              { text: "Reye's syndrome" },
              { text: "Hemophilia" }
            ],
            answer: 2,
            why: "Aspirin use during viral illness in children is linked to Reye's syndrome, a rare fatal disorder with hepatitis and cerebral edema."
          },
          {
            id: "e1-mcq-24",
            q: "What is the effect of low-dose salicylates on uric acid excretion?",
            hint: "Low doses retain uric acid; large doses do the opposite.",
            options: [
              { text: "Increase uric acid excretion" },
              { text: "Decrease uric acid excretion" },
              { text: "No effect" },
              { text: "Increase uric acid clearance" }
            ],
            answer: 1,
            why: "Low-dose salicylates decrease uric acid excretion; large doses induce uricosuria. Salicylates should not be used with uricosuric gout therapy."
          },
          {
            id: "e1-mcq-25",
            q: "At high doses, acetaminophen produces which toxic metabolite?",
            hint: "Formed by CYP enzymes; detoxified by glutathione.",
            options: [
              { text: "N-acetylcysteine" },
              { text: "5-HIAA" },
              { text: "SN-38" },
              { text: "NAPQI" }
            ],
            answer: 3,
            why: "At high doses, acetaminophen is metabolized to NAPQI, which can cause hepatic necrosis."
          },
          {
            id: "e1-mcq-26",
            q: "Acetaminophen's analgesic effect is mainly due to...",
            hint: "Central, not peripheral anti-inflammatory.",
            options: [
              { text: "Blocking prostaglandin synthesis in the brain; it is a weak peripheral COX inhibitor" },
              { text: "Strong peripheral COX-1 inhibition" },
              { text: "Opioid receptor agonism" },
              { text: "5-lipoxygenase inhibition" }
            ],
            answer: 0,
            why: "Acetaminophen blocks prostaglandin synthesis in the brain; it is a weak peripheral COX inhibitor and lacks anti-inflammatory effects."
          },
          {
            id: "e1-mcq-27",
            q: "What is the maximum daily dose of acetaminophen, above which hepatotoxicity is possible?",
            hint: "4 grams per day.",
            options: [
              { text: "1000 mg" },
              { text: "2000 mg" },
              { text: "4000 mg" },
              { text: "8000 mg" }
            ],
            answer: 2,
            why: "The maximum daily dose is 4000 mg; any dose above 4000 mg can cause hepatotoxicity."
          },
          {
            id: "e1-mcq-28",
            q: "N-acetylcysteine should be given within how many hours of acetaminophen poisoning?",
            hint: "The antidote window.",
            options: [
              { text: "1 hour" },
              { text: "8 hours" },
              { text: "12 hours" },
              { text: "24 hours" }
            ],
            answer: 1,
            why: "N-acetylcysteine should be given within 8 hours of poisoning; it replaces hepatic glutathione and neutralizes NAPQI."
          },
          {
            id: "e1-mcq-29",
            q: "Which statement correctly distinguishes opiates from opioids?",
            hint: "All opiates are opioids, not all opioids are opiates.",
            options: [
              { text: "All opioids are opiates" },
              { text: "Opiates are synthetic; opioids are natural" },
              { text: "Opiates are only endogenous peptides" },
              { text: "Opiates are natural substances extracted/refined from poppy sap and fibers" }
            ],
            answer: 3,
            why: "Opiates are natural substances extracted/refined from poppy sap and fibers; all opiates are opioids, but not all opioids are opiates."
          },
          {
            id: "e1-mcq-30",
            q: "Activation of which μ-opioid receptor subtype is associated with respiratory depression, euphoria, constipation, and physical dependence?",
            hint: "The μ2 subtype; μ1 inhibits pain transmission.",
            options: [
              { text: "μ2" },
              { text: "μ1" },
              { text: "H1" },
              { text: "5-HT2" }
            ],
            answer: 0,
            why: "μ2 activation is associated with respiratory depression, euphoria, constipation, and physical dependence; μ1 inhibits transmission of pain."
          },
          {
            id: "e1-mcq-31",
            q: "Which drugs are M-phase specific?",
            hint: "Vinca alkaloids: vincristine and vinblastine.",
            options: [
              { text: "Methotrexate and cytarabine" },
              { text: "Bleomycin and etoposide" },
              { text: "Vincristine and vinblastine" },
              { text: "Asparaginase and prednisone" }
            ],
            answer: 2,
            why: "Vincristine and vinblastine are M-phase specific; methotrexate and cytarabine are S-phase, bleomycin and etoposide are G2, and asparaginase/prednisone are G1."
          },
          {
            id: "e1-mcq-32",
            q: "Which drug is G2-phase specific?",
            hint: "Topoisomerase II inhibitor.",
            options: [
              { text: "Etoposide" },
              { text: "Methotrexate" },
              { text: "Vincristine" },
              { text: "Asparaginase" }
            ],
            answer: 0,
            why: "Etoposide is G2-phase specific."
          },
          {
            id: "e1-mcq-33",
            q: "How do vinca alkaloids terminate microtubule formation?",
            hint: "They prevent microtubule rescue.",
            options: [
              { text: "By stabilizing GDP-bound tubulin" },
              { text: "By promoting depolymerization and preventing rescue of microtubules" },
              { text: "By inhibiting topoisomerase I" },
              { text: "By intercalating between G-C base pairs" }
            ],
            answer: 1,
            why: "Vinca alkaloids bind tubulin, form a drug–tubulin complex, promote depolymerization, and prevent rescue of microtubules."
          },
          {
            id: "e1-mcq-34",
            q: "Which vinca alkaloid is particularly useful in testicular cancer?",
            hint: "The vinca with more myelosuppression than neurotoxicity.",
            options: [
              { text: "Vincristine" },
              { text: "Etoposide" },
              { text: "Paclitaxel" },
              { text: "Vinblastine" }
            ],
            answer: 3,
            why: "Vinblastine is particularly useful in testicular cancer; vincristine is associated with neurotoxicity."
          },
          {
            id: "e1-mcq-35",
            q: "Taxanes arrest cells in mitosis by...",
            hint: "Taxanes are the opposite of vinca alkaloids on microtubules.",
            options: [
              { text: "Promoting microtubule depolymerization" },
              { text: "Inhibiting topoisomerase II" },
              { text: "Enhancing tubulin polymerization and stabilizing GDP-bound tubulin" },
              { text: "Blocking DNA-dependent RNA polymerase" }
            ],
            answer: 2,
            why: "Taxanes enhance tubulin polymerization and stabilize GDP-bound tubulin, causing mitotic arrest and apoptosis."
          },
          {
            id: "e1-mcq-36",
            q: "Which adverse effect is associated with paclitaxel?",
            hint: "Neurologic toxicity.",
            options: [
              { text: "Peripheral neuropathy" },
              { text: "Hemorrhagic cystitis" },
              { text: "Pulmonary fibrosis" },
              { text: "Nephrotoxicity" }
            ],
            answer: 0,
            why: "Paclitaxel's adverse effects include peripheral neuropathy (also neutropenia and thrombocytopenia)."
          },
          {
            id: "e1-mcq-37",
            q: "Irinotecan is a prodrug metabolized to which active topoisomerase I inhibitor?",
            hint: "SN-38.",
            options: [
              { text: "FdUMP" },
              { text: "SN-38" },
              { text: "AraCTP" },
              { text: "NAPQI" }
            ],
            answer: 1,
            why: "Irinotecan is a prodrug metabolized to SN-38, its active topoisomerase I inhibitor."
          },
          {
            id: "e1-mcq-38",
            q: "Which class is associated with cardiotoxicity and total alopecia?",
            hint: "Daunorubicin, doxorubicin, idarubicin.",
            options: [
              { text: "Vinca alkaloids" },
              { text: "Camptothecins" },
              { text: "Taxanes" },
              { text: "Anthracyclines" }
            ],
            answer: 3,
            why: "Anthracyclines (e.g., daunorubicin, doxorubicin, idarubicin) are associated with cardiotoxicity and total alopecia."
          },
          {
            id: "e1-mcq-39",
            q: "Which drug can produce 'radiation recall' — an acute inflammatory reaction confined to previously irradiated areas?",
            hint: "Antibiotic antitumor drug; also causes B and C deficiency.",
            options: [
              { text: "Dactinomycin" },
              { text: "Bleomycin" },
              { text: "Tamoxifen" },
              { text: "Flutamide" }
            ],
            answer: 0,
            why: "Dactinomycin can produce radiation recall, an acute inflammatory reaction confined to previously irradiated areas."
          },
          {
            id: "e1-mcq-40",
            q: "Which drug is associated with lung toxicity?",
            hint: "Pulmonary fibrosis, especially in older patients.",
            options: [
              { text: "Cisplatin" },
              { text: "Methotrexate" },
              { text: "Bleomycin" },
              { text: "Cyclophosphamide" }
            ],
            answer: 2,
            why: "Bleomycin is associated with lung toxicity (pulmonary fibrosis), especially in older patients."
          },
          {
            id: "e1-mcq-41",
            q: "What is the active metabolite of tamoxifen?",
            hint: "Hydroxylated metabolite; strong estrogen antagonist.",
            options: [
              { text: "SN-38" },
              { text: "Monohydroxytamoxifen" },
              { text: "FdUMP" },
              { text: "AraCTP" }
            ],
            answer: 1,
            why: "Tamoxifen is extensively metabolized in the liver to active metabolites such as monohydroxytamoxifen, a strong estrogen antagonist in some tissues."
          },
          {
            id: "e1-mcq-42",
            q: "Flutamide is an androgen antagonist used for which cancer?",
            hint: "Androgen-dependent cancer.",
            options: [
              { text: "Breast cancer" },
              { text: "Ovarian cancer" },
              { text: "Acute leukemia" },
              { text: "Prostate cancer" }
            ],
            answer: 3,
            why: "Flutamide is an androgen antagonist used for prostate cancer."
          },
          {
            id: "e1-mcq-43",
            q: "Aromatase inhibitors reduce estrogen formation by inhibiting conversion of which precursor to estrone?",
            hint: "Adrenal androgen.",
            options: [
              { text: "Androstenedione" },
              { text: "Testosterone" },
              { text: "Cholesterol" },
              { text: "Dihydrotestosterone" }
            ],
            answer: 0,
            why: "Aromatase inhibitors (e.g., aminoglutethimide, anastrozole) block conversion of the adrenal androgen androstenedione to estrone."
          },
          {
            id: "e1-mcq-44",
            q: "Alkylating agents react primarily with which DNA base site?",
            hint: "The N7 position.",
            options: [
              { text: "N3 of adenine" },
              { text: "O6 of guanine" },
              { text: "N7 of guanine" },
              { text: "Phosphate backbone" }
            ],
            answer: 2,
            why: "Alkylating agents react with the N7 position of guanine, causing cross-linking and abnormal base pairing."
          },
          {
            id: "e1-mcq-45",
            q: "Why is 5-fluorouracil never given orally?",
            hint: "High enzyme activity in gut mucosa.",
            options: [
              { text: "It is inactivated by gastric acid" },
              { text: "Gut mucosa has high dihydropyrimidine dehydrogenase activity" },
              { text: "It cannot be absorbed because of its size" },
              { text: "It is destroyed by pancreatic enzymes" }
            ],
            answer: 1,
            why: "5-FU is never given orally because the gut mucosa has high levels of dihydropyrimidine dehydrogenase."
          }
        ]
      },
      {
        id: "exam1-matching",
        title: "Part II — Matching Type",
        type: "matching",
        instructions: "Each set has a shared list of choices. Match each prompt to the best choice. Choices may be used once, more than once, or not at all unless stated otherwise.",
        sets: [
          {
            id: "e1-match-a",
            title: "Set A — Autacoid Drugs",
            choices: [
              { id: "A", text: "Methysergide" },
              { id: "B", text: "LSD" },
              { id: "C", text: "Sumatriptan" },
              { id: "D", text: "Cyproheptadine" },
              { id: "E", text: "Zileuton" },
              { id: "F", text: "Cimetidine" },
              { id: "G", text: "Cromolyn sodium" },
              { id: "H", text: "Ergotamine" }
            ],
            items: [
              {
                id: "e1-match-a-01",
                prompt: "5-HT1B/1D receptor agonist and 5-HT2 antagonist",
                hint: "Ergot-derived serotonin drug.",
                answer: "A",
                why: "Methysergide has 5-HT1B/1D agonist and 5-HT2 antagonist activity."
              },
              {
                id: "e1-match-a-02",
                prompt: "5-HT2A partial agonist",
                hint: "Hallucinogen.",
                answer: "B",
                why: "LSD is a partial agonist at 5-HT2A receptors."
              },
              {
                id: "e1-match-a-03",
                prompt: "5-HT1B/1D agonist used first-line for acute migraine attacks",
                hint: "Triptan.",
                answer: "C",
                why: "Sumatriptan is a 5-HT1B/1D agonist used first-line for acute migraine attacks."
              },
              {
                id: "e1-match-a-04",
                prompt: "H1 antagonist and 5-HT2 antagonist; used for allergies, carcinoid tumor, and appetite stimulation",
                hint: "Broad antihistamine/serotonin blocker.",
                answer: "D",
                why: "Cyproheptadine blocks H1 and 5-HT2 receptors; it is used for allergies and carcinoid tumor and for appetite stimulation."
              },
              {
                id: "e1-match-a-05",
                prompt: "Inhibits 5-lipoxygenase, decreasing leukotriene synthesis; used for asthma",
                hint: "5-LOX inhibitor.",
                answer: "E",
                why: "Zileuton inhibits 5-lipoxygenase, reducing leukotriene synthesis, and is used for asthma."
              }
            ]
          },
          {
            id: "e1-match-b",
            title: "Set B — Pain / DMARD and Gout Drugs",
            choices: [
              { id: "A", text: "Methotrexate" },
              { id: "B", text: "Cyclosporine" },
              { id: "C", text: "Azathioprine" },
              { id: "D", text: "Colchicine" },
              { id: "E", text: "Allopurinol" },
              { id: "F", text: "Probenecid" },
              { id: "G", text: "Naloxone" },
              { id: "H", text: "Acetaminophen" }
            ],
            items: [
              {
                id: "e1-match-b-01",
                prompt: "First-line DMARD; teratogenic; interactions with NSAIDs and PPIs",
                hint: "Folate antagonist DMARD.",
                answer: "A",
                why: "Methotrexate is the first-line DMARD; it inhibits AICAR transformylase, is teratogenic, and has interactions with NSAIDs and PPIs."
              },
              {
                id: "e1-match-b-02",
                prompt: "Inhibits IL-2 transcription and is nephrotoxic",
                hint: "Calcineurin inhibitor.",
                answer: "B",
                why: "Cyclosporine inhibits transcription of IL-2 and is nephrotoxic."
              },
              {
                id: "e1-match-b-03",
                prompt: "Needs thiopurine methyltransferase (TPMT) testing before use",
                hint: "Purine analogue.",
                answer: "C",
                why: "Azathioprine requires testing for thiopurine methyltransferase (TPMT) before use."
              },
              {
                id: "e1-match-b-04",
                prompt: "Diarrhea is a major outward effect and a sign it is working",
                hint: "Gout drug with GI dose-limiting toxicity.",
                answer: "D",
                why: "Diarrhea is a major outward effect of colchicine and a sign that it is working."
              },
              {
                id: "e1-match-b-05",
                prompt: "Xanthine oxidase inhibitor used for chronic gouty arthritis",
                hint: "Allopurinol.",
                answer: "E",
                why: "Allopurinol is a xanthine oxidase inhibitor used for chronic gouty arthritis."
              }
            ]
          },
          {
            id: "e1-match-c",
            title: "Set C — Anti-Cancer Adverse Effects (Answer-Key Mnemonic)",
            choices: [
              { id: "A", text: "Vinblastine" },
              { id: "B", text: "Tamoxifen" },
              { id: "C", text: "Methotrexate" },
              { id: "D", text: "Cisplatin" },
              { id: "E", text: "Cyclophosphamide" },
              { id: "F", text: "Paclitaxel" },
              { id: "G", text: "Bleomycin" },
              { id: "H", text: "Doxorubicin" }
            ],
            items: [
              {
                id: "e1-match-c-01",
                prompt: "CNS effects (head)",
                hint: "Head = vinblastine.",
                answer: "A",
                why: "Vinblastine is associated with CNS effects (head) in the answer key's mnemonic."
              },
              {
                id: "e1-match-c-02",
                prompt: "Epistaxis (eyes)",
                hint: "Eyes = tamoxifen.",
                answer: "B",
                why: "Tamoxifen is associated with epistaxis (eyes) in the answer key's mnemonic."
              },
              {
                id: "e1-match-c-03",
                prompt: "Hepatotoxicity (liver)",
                hint: "Liver = methotrexate.",
                answer: "C",
                why: "Methotrexate is associated with hepatotoxicity (liver) in the answer key's mnemonic."
              },
              {
                id: "e1-match-c-04",
                prompt: "Nephrotoxicity (kidney)",
                hint: "Kidney = cisplatin.",
                answer: "D",
                why: "Cisplatin is associated with nephrotoxicity (kidney) in the answer key's mnemonic."
              },
              {
                id: "e1-match-c-05",
                prompt: "Hemorrhagic cystitis (bladder)",
                hint: "Bladder = cyclophosphamide.",
                answer: "E",
                why: "Cyclophosphamide is associated with hemorrhagic cystitis (bladder) in the answer key's mnemonic."
              }
            ]
          }
        ]
      }
    ]
  }
];
