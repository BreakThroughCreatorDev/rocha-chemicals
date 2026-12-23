/* Product data from the Roca Chemicals company profile.
   Used by the tabbed table on the home page and the full list on products.html.
   rows: [name, specification / application, packaging, trade names (optional)] */
window.ROCA_PRODUCTS = [
  {
    id: 'bulk-drilling', name: 'Bulk drilling materials',
    columns: ['Product', 'Specification / grade', 'Packaging'],
    rows: [
      ['Barite', 'API 13A', '1 MT jumbo / 25 kg bags'],
      ['Bentonite', 'API / OCMA', '25 kg bags'],
      ['Calcium Carbonate', 'Coarse / medium / fine / ultra-fine', '25 kg / 1 MT'],
      ['Potassium Chloride (KCl)', 'Industrial / drilling grade', '25 kg / 1 MT'],
      ['PVD Salt', 'Drilling grade', 'Bulk / bags'],
      ['Base Oil', 'OBM grade', 'Drums / bulk']
    ]
  },
  {
    id: 'polymers', name: 'Polymers & viscosifiers',
    columns: ['Product', 'Application', 'Packaging'],
    rows: [
      ['Xanthan Gum (XCD Polymer)', 'Viscosifier / hole cleaning', '25 kg'],
      ['PAC LV', 'Fluid loss control', '25 kg'],
      ['PAC HV', 'Fluid loss / viscosity', '25 kg'],
      ['CMC LV/HV', 'Rheology / fluid loss', '25 kg'],
      ['PHPA (powder / liquid)', 'Shale inhibitor', 'Bags / drums'],
      ['Modified Starch', 'Fluid loss control', '25 kg']
    ]
  },
  {
    id: 'shale-inhibitors', name: 'Shale inhibitors & specialty additives',
    columns: ['Product', 'Application', 'Packaging'],
    rows: [
      ['Polyamine', 'Advanced shale stabilizer', 'Drums', 'KLA-STOP, Kla-Gard, BARASURE W-590'],
      ['Glycol', 'Shale inhibition / lubricity', 'Drums / IBC'],
      ['Drilling Lubricant', 'Torque & drag reduction', 'Drums / IBC'],
      ['Gilsonite', 'Fluid loss / wellbore strengthening', '25 kg', 'BLACK FURY, BXR-L'],
      ['Resinated Lignite', 'Mud treatment', '25 kg']
    ]
  },
  {
    id: 'lost-circulation', name: 'Lost circulation materials',
    columns: ['Product', 'Grade', 'Packaging'],
    rows: [
      ['Mica', 'Fine / medium / coarse', '25 kg'],
      ['Cellulose Fiber', 'LCM grade', '25 kg'],
      ['Nut Plug', 'Organic LCM', '25 kg'],
      ['Calcium Carbonate (LCM)', 'Sized grades', '25 kg']
    ]
  },
  {
    id: 'mud-treatment', name: 'Mud treatment & alkalinity control',
    columns: ['Product', 'Application', 'Packaging'],
    rows: [
      ['Caustic Soda (NaOH)', 'pH control', '25 kg'],
      ['Soda Ash', 'Hardness removal', '25 kg'],
      ['Lime', 'Alkalinity control', '25 kg'],
      ['Magnesium Oxide', 'Mud treatment', '25 kg'],
      ['Sodium Bicarbonate', 'Contamination treatment', '25 kg']
    ]
  },
  {
    id: 'specialty', name: 'Specialty & treatment chemicals',
    columns: ['Product', 'Application', 'Packaging'],
    rows: [
      ['Biocide (THPS)', 'Bacterial control', 'Drums', 'GLUTE 25, Remocide, Baktant Total'],
      ['Oxygen Scavenger', 'Corrosion prevention', 'Drums'],
      ['Defoamer', 'Foam control', 'Drums'],
      ['Corrosion Inhibitor', 'Equipment protection', 'Drums']
    ]
  },
  {
    id: 'completion-brine', name: 'Completion & brine chemicals',
    columns: ['Product', 'Application', 'Packaging'],
    rows: [
      ['Calcium Bromide', 'Completion & workover fluids', 'Drums / bulk'],
      ['Sodium Bromide', 'Completion brines', 'Drums'],
      ['Methanol', 'Hydrate inhibition, de-icing & drying, well stimulation', 'Drums / bulk'],
      ['Citric Acid', 'Iron control & scale removal, pH control & cleaning', 'Drums'],
      ['Sulfuric Acid', 'Acidizing & stimulation, alkylation units (refining)', 'Drums'],
      ['Organophilic Lignite Premium', 'Thinner / dispersant / fluid loss control', '25 kg', 'LIGNITE, TANNATHIN, VERSATROL M'],
      ['Modified Lignin', 'Thinner / dispersant', '25 kg', 'SPERSENE, BARANES'],
      ['Sulphonated Asphalt', 'Shale stabilization / lubricity / fluid loss control', '25 kg', 'SOLTEX, ASPHASOL D, REASOLT'],
      ['Buronol V Generation', 'Lutohib / ULTRADRIL', 'Drums / 25 kg', 'Lutohib, ULTRADRIL, BARASURE W-590'],
      ['Burolit F-37/F-44', 'Detergent / defoamer / surfactant', 'Drums / 25 kg', 'D-D / DRILLING DETERGENT']
    ]
  },
  {
    id: 'silica', name: 'Silica products',
    columns: ['Product', 'Grade / SiO₂ content', 'Surface area / mesh size'],
    rows: [
      ['MicroSilica Premium', '95–97%', '15–25 m²/g'],
      ['MicroSilica Ultra', '98–99%', '18–30 m²/g'],
      ['MicroSilica Condensed', '85–92%', '10–18 m²/g'],
      ['MicroSilica Slurry', '50–55% solids', 'N/A'],
      ['Densified MicroSilica', '94–96%', '5–12 m²/g'],
      ['Foundry Sand', 'RFS-60, 98–99%', 'AFS 50–70'],
      ['Glass Sand', 'RGS-99, 99.5%+', '30–70 mesh'],
      ['Filter Sand', 'RFL-40, 96–98%', '0.4–0.8 mm'],
      ['Construction Sand', 'RCS-45, 95–97%', 'Various'],
      ['Sports Sand', 'RSS-30, 96–98%', '20–40 mesh'],
      ['Hydraulic Sand', 'RHS-50, 97–99%', '20/40, 30/50, 40/70']
    ],
    /* Fuller tables shown on products.html instead of the summary above. */
    tables: [
      {
        title: 'Micro silica (silica fume)',
        columns: ['Product', 'SiO₂ content', 'Specific surface area'],
        rows: [
          ['MicroSilica Premium', '95–97%', '15–25 m²/g'],
          ['MicroSilica Ultra', '98–99%', '18–30 m²/g'],
          ['MicroSilica Condensed', '85–92%', '10–18 m²/g'],
          ['MicroSilica Slurry', '50–55% solids', 'N/A'],
          ['Densified MicroSilica', '94–96%', '5–12 m²/g']
        ]
      },
      {
        title: 'Industrial silica sand',
        columns: ['Product', 'Grade code', 'SiO₂ content', 'Mesh size', 'Primary applications'],
        rows: [
          ['Foundry Sand', 'RFS-60', '98–99%', 'AFS 50–70', 'Casting molds, core making'],
          ['Glass Sand', 'RGS-99', '99.5%+', '30–70 mesh', 'Glass manufacturing'],
          ['Filter Sand', 'RFL-40', '96–98%', '0.4–0.8 mm', 'Water filtration systems'],
          ['Construction Sand', 'RCS-45', '95–97%', 'Various', 'Concrete, mortar, blocks'],
          ['Sports Sand', 'RSS-30', '96–98%', '20–40 mesh', 'Golf bunkers, sports fields'],
          ['Hydraulic Sand', 'RHS-50', '97–99%', '20/40, 30/50, 40/70', 'Fracking operations']
        ]
      }
    ]
  }
];
