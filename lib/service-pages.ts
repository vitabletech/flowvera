export type ServicePageContent = {
  heroImage: string;
  engineeringImage: string;
  engineeringAlt: string;
  engineeringTitle: string;
  engineeringCopy: string;
  qualityLabel?: string;
  qualityCopy?: string;
  overviewImage: string;
  overviewAlt: string;
  overviewTitle: string;
  overviewLead: string;
  overviewCopy: string[];
  systemsTitle: string;
  systemsCopy: string;
  systems: { title: string; image: string }[];
  processTitle: string;
  processCopy: string;
  steps: { title: string; copy: string }[];
};

const detailAsset = (name: string) => `/assets/optimized/service-details/${name}.webp`;
const projectAsset = (name: string) => `/assets/optimized/project-${name}.webp`;

export const servicePages: Record<string, ServicePageContent> = {
  "water-treatment-systems": {
    heroImage: detailAsset("hero"),
    engineeringImage: detailAsset("engineers"),
    engineeringAlt: "Two engineers reviewing water treatment equipment and water samples",
    engineeringTitle: "Engineered Around Your Water Requirements",
    engineeringCopy: "Every water source and application comes with different treatment requirements. FlowVera develops practical water treatment solutions based on water quality, capacity, operating conditions and the needs of each facility.",
    qualityLabel: "QUALITY GUARANTEE",
    qualityCopy: "Every system is wet-tested and validated under real ionic loads prior to site handover.",
    overviewImage: detailAsset("water-quality"),
    overviewAlt: "Untreated and clear treated water samples in front of a reverse osmosis system",
    overviewTitle: "Understanding Water Treatment Plants & Systems",
    overviewLead: "Turning raw water into water suitable for your needs.",
    overviewCopy: [
      "Water treatment plants are engineered systems designed to remove unwanted impurities, suspended particles, dissolved minerals and other contaminants from water.",
      "By combining technologies such as filtration, reverse osmosis, water softening and demineralisation, these systems improve water quality to meet specific industrial and commercial requirements."
    ],
    systemsTitle: "Complete Water Treatment Systems",
    systemsCopy: "Explore the treatment systems we design and supply for industrial and commercial applications.",
    systems: [
      { title: "RO Standard Plants", image: detailAsset("ro-plant") },
      { title: "Booster Systems", image: detailAsset("booster") },
      { title: "Water Softener Plants", image: detailAsset("softener") },
      { title: "Demineralisation (DM) Plants", image: detailAsset("dm-plant") },
      { title: "CIP Systems", image: detailAsset("cip") }
    ],
    processTitle: "From Water Analysis to System Performance",
    processCopy: "Each project follows a practical engineering process to identify the right treatment solution and deliver a system suited to its application.",
    steps: [
      { title: "Understand the Requirements", copy: "Assess raw water source, comprehensive chemical quality (TDS, hardness, silica), target daily capacity, and intended end-use standards." },
      { title: "Design the Solution", copy: "Select appropriate treatment technologies, membrane types, hydraulics, pressure stages, and telemetry automation configurations." },
      { title: "Supply & Commission", copy: "Coordinate high-spec equipment fabrication, on-site skid installation, civil piping tie-ins, wet pressure testing, and validation." },
      { title: "Technical Support", copy: "Provide ongoing Kingdom-wide technical assistance, spare filter consumables, antiscalant chemicals, and planned field maintenance." }
    ]
  },
  "ro-maintenance": {
    heroImage: "/assets/optimized/service-2.webp",
    engineeringImage: detailAsset("engineers"),
    engineeringAlt: "Water treatment engineers reviewing an RO installation",
    engineeringTitle: "Technical Care That Keeps Your RO Working",
    engineeringCopy: "Consistent water quality starts with a well-maintained system. FlowVera helps you assess operating performance, plan servicing and select suitable replacement components around your equipment and production needs.",
    qualityLabel: "PERFORMANCE FIRST",
    qualityCopy: "Maintenance recommendations start with your system readings, water quality and service history.",
    overviewImage: projectAsset("ro-plant"),
    overviewAlt: "Industrial reverse osmosis plant with membrane housings and pipework",
    overviewTitle: "Understanding RO Maintenance & Technical Services",
    overviewLead: "Protecting your membranes. Supporting your production.",
    overviewCopy: [
      "Changes in flow, pressure or treated-water conductivity can indicate fouling, scaling, worn components or changing feed-water conditions. Reviewing these trends helps identify the right maintenance action.",
      "From routine inspections and pre-filter replacement to membrane cleaning and troubleshooting, a planned approach helps reduce avoidable downtime and supports dependable operation."
    ],
    systemsTitle: "Support Across Your RO System",
    systemsCopy: "Practical servicing and technical assistance for the equipment you rely on every day.",
    systems: [
      { title: "Routine RO Servicing", image: detailAsset("ro-plant") },
      { title: "Membrane Replacement", image: "/assets/optimized/service-3.webp" },
      { title: "Cleaning & CIP Support", image: detailAsset("cip") },
      { title: "Pump & Pressure Checks", image: detailAsset("booster") },
      { title: "Water Quality Review", image: detailAsset("water-quality") }
    ],
    processTitle: "From System Readings to Reliable Operation",
    processCopy: "A structured service approach helps identify the issue, agree the scope and verify your system after maintenance.",
    steps: [
      { title: "Review the System", copy: "Collect equipment details, service history, feed-water analysis and recent flow, pressure and conductivity readings." },
      { title: "Identify the Cause", copy: "Review operating trends, pre-treatment condition and membrane performance before recommending the service scope." },
      { title: "Service & Verify", copy: "Carry out agreed maintenance or component replacement and compare post-service readings against the system requirements." },
      { title: "Plan Ongoing Care", copy: "Discuss inspection intervals, consumables and monitoring practices appropriate to your water source and operating hours." }
    ]
  },
  "membranes-filtration": {
    heroImage: "/assets/optimized/service-3.webp",
    engineeringImage: detailAsset("engineers"),
    engineeringAlt: "Engineers assessing filtration equipment at a water treatment facility",
    engineeringTitle: "The Right Separation for Your Water",
    engineeringCopy: "Membranes, filter media and ion exchange resins perform different roles in water treatment. FlowVera helps you review water chemistry, equipment compatibility and required output to choose a practical combination.",
    qualityLabel: "APPLICATION MATCHED",
    qualityCopy: "Element dimensions, water chemistry and operating limits guide every product selection.",
    overviewImage: detailAsset("dm-plant"),
    overviewAlt: "Cation and anion exchange vessels in an industrial demineralisation plant",
    overviewTitle: "Understanding Membranes, Filtration & Ion Exchange",
    overviewLead: "Targeted treatment for particles, salts and dissolved ions.",
    overviewCopy: [
      "Filtration removes suspended material, reverse osmosis reduces dissolved salts, and ion exchange addresses selected dissolved ions. The right process depends on your feed water and the quality needed downstream.",
      "Correct sizing and pre-treatment help protect the equipment. Replacement products should be checked for dimensions, material compatibility, flow requirements and operating conditions."
    ],
    systemsTitle: "Products for Every Filtration Stage",
    systemsCopy: "Explore separation technologies for new treatment systems and replacement requirements.",
    systems: [
      { title: "RO Membrane Elements", image: "/assets/optimized/service-3.webp" },
      { title: "Multimedia Filtration", image: projectAsset("multimedia-filter") },
      { title: "Activated Carbon Filters", image: projectAsset("activated-carbon-filter") },
      { title: "Water Softening Resins", image: detailAsset("softener") },
      { title: "Demineralisation Resins", image: detailAsset("dm-plant") }
    ],
    processTitle: "From Water Chemistry to the Right Media",
    processCopy: "We start with your application and existing equipment to narrow down suitable filtration and ion exchange options.",
    steps: [
      { title: "Assess Water Quality", copy: "Review feed-water analysis, contaminants of concern and the treated-water quality your process requires." },
      { title: "Check Compatibility", copy: "Confirm element dimensions, vessel configuration, operating pressure, temperature and existing pre-treatment." },
      { title: "Select & Supply", copy: "Agree appropriate membranes, media or resins, quantities and product specifications before supply." },
      { title: "Support Replacement", copy: "Discuss installation requirements, start-up checks and monitoring to help you manage the replacement cycle." }
    ]
  }
};

export const specialtyChemicalsContent: ServicePageContent = {
  heroImage: "/assets/optimized/chemicals.webp",
  engineeringImage: detailAsset("specialty-chemicals-showcase"),
  engineeringAlt: "FlowVera industrial water treatment specialty chemicals drums, bags, and carboys at a water treatment plant",
  engineeringTitle: "Specialized Chemistry Formulated for Middle Eastern Waters",
  engineeringCopy: "High ambient temperatures, elevated salinity, and extreme silica concentrations present unique scaling and biological fouling challenges. FlowVera provides certified antiscalants, biocides, corrosion inhibitors, and specialty cleaning solutions engineered specifically to protect membranes, prevent downtime, and maximize plant recovery.",
  overviewImage: detailAsset("water-quality"),
  overviewAlt: "Laboratory analysis of water samples for chemical dosing optimization",
  overviewTitle: "Understanding Specialty Water Treatment Formulations",
  overviewLead: "Prevent scale. Control microbiological fouling. Extend asset lifespan.",
  overviewCopy: [
    "Untreated feedwater can rapidly foul reverse osmosis membranes, encrust boiler heat transfer tubes, and create thick biological films in cooling water loops.",
    "Our specialty chemical programs combine proprietary antiscalants, broad-spectrum non-oxidizing biocides, and targeted CIP cleaning compounds with computer projection modeling to ensure peak thermodynamic and membrane separation performance."
  ],
  systemsTitle: "Comprehensive Specialty Chemicals Portfolio",
  systemsCopy: "Explore our industrial-grade water treatment formulations developed for membrane plants, cooling towers, and steam boilers.",
  systems: [
    { title: "RO Antiscalants & Dispersants", image: detailAsset("specialty-chemicals-showcase") },
    { title: "Non-Oxidizing Biocides", image: detailAsset("water-quality") },
    { title: "Membrane Cleaners (CIP Acid & Alkali)", image: detailAsset("cip") },
    { title: "Corrosion & Scale Inhibitors", image: "/assets/optimized/chemicals.webp" },
    { title: "Boiler & Cooling Water Chemicals", image: detailAsset("dm-plant") }
  ],
  processTitle: "From Comprehensive Water Analysis to Targeted Dosing",
  processCopy: "Every chemical program follows a verified scientific approach to calculate exact saturation indices and prevent over-chemicalization.",
  steps: [
    { title: "Feedwater Chemical Analysis", copy: "Measure silica, barium, sulfate, calcium hardness, alkalinity, and TDS to calculate LSI, SDI, and Stiff-Davis indices." },
    { title: "Projection & Sizing Modeling", copy: "Run advanced projection software to determine the exact product formulation, recovery ceiling, and dosing concentration (ppm)." },
    { title: "Dosing Skid & Supply Logistics", copy: "Deliver certified drums and IBC containers alongside calibrated digital chemical dosing pumps and level telemetry." },
    { title: "Routine Monitoring & CIP Support", copy: "Provide ongoing normalized permeate flow tracking, differential pressure trending, and scheduled membrane cleaning support." }
  ]
};

