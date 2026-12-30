/* ==========================================================================
   ROX LAVA — data.js
   Every piece of repeatable content lives here. Edit this file to swap copy,
   dealers, album images or post-installation packages without touching layout.
   ========================================================================== */

window.ROX = {

  /* ---- 地图装饰针（与 images/network/map.webp 的经纬投影一一对应）---- */
  mapPins: [[34.66,29.80],
[38.26,61.91],
[49.26,46.82],
[51.37,48.08],
[53.84,42.55],
[59.54,37.03],
[57.57,37.46],
[57.51,39.94],
[61.13,38.83],
[60.36,43.98],
[62.38,43.59],
[64.33,39.26],
[65.16,41.07],
[66.17,39.90],
[64.95,46.76],
[68.43,48.06],
[69.47,44.74],
[70.23,44.80],
[66.03,46.40],
[66.34,50.33],
[61.47,50.99],
[60.26,51.28],
[65.13,52.07],
[66.80,56.83],
[68.64,58.44],
[68.36,58.04],
[68.01,57.36],
[68.96,57.00],
[67.43,56.12],
[65.24,57.25],
[69.56,58.59],
[68.20,60.62],
[69.64,61.45],
[68.76,65.32],
[68.64,61.18],
[67.68,63.09],
[68.81,59.61],
[69.50,63.96],
[62.17,59.94],
[59.06,59.73],
[59.94,56.87],
[60.76,64.85],
[63.77,63.92],
[63.91,61.78],
[67.32,69.22],
[66.07,72.43],
[66.68,71.65],
[67.02,70.53],
[62.81,69.73],
[61.09,75.10],
[61.92,76.26],
[61.60,75.31],
[60.95,75.31],
[61.39,76.79],
[64.62,74.67],
[62.28,75.14],
[58.10,78.73],
[56.00,75.71],
[57.12,72.72],
[58.03,70.85],
[56.83,78.33],
[57.94,81.11],
[57.23,84.55],
[51.62,59.98],
[54.17,62.10],
[52.25,58.08],
[53.72,59.42],
[54.26,68.07],
[54.57,65.87],
[50.34,71.63],
[56.65,52.05],
[54.78,51.85],
[60.34,54.81],
[74.89,24.78],
[73.30,22.61],
[72.08,20.59],
[73.53,29.73],
[74.79,29.68],
[71.58,34.71],
[71.12,36.38],
[69.70,41.58]],

  /* ---- post-installation packages (tabs under "Post-Installation") ------ */
  posts: [
    {
      tab: 'Sand flushing set',
      items: [
        { img: 'images/models/thumb-01.webp', label: 'luggage rack' },
        { img: 'images/models/thumb-02.webp', label: 'Towable RV' },
        { img: 'images/models/thumb-03.webp', label: 'Observation mirror' }
      ]
    },
    {
      tab: 'Exquisite walking outdoor light-packed suit',
      items: [
        { img: 'images/models/thumb-02.webp', label: 'Quick-Deploy Side Awning' },
        { img: 'images/models/thumb-03.webp', label: 'Portable Camp Lighting' },
        { img: 'images/models/thumb-01.webp', label: 'Doorstep Table' }
      ]
    },
    {
      tab: 'Exquisite camping set',
      items: [
        { img: 'images/models/thumb-01.webp', label: 'luggage rack' },
        { img: 'images/models/thumb-02.webp', label: 'Towable RV' },
        { img: 'images/models/thumb-03.webp', label: 'Observation mirror' }
      ]
    },
    {
      tab: 'Long-distance crossing suit',
      items: [
        { img: 'images/models/thumb-03.webp', label: 'Tow Hitch Package' },
        { img: 'images/models/thumb-01.webp', label: 'Wide-View Rear Mirror' },
        { img: 'images/models/thumb-02.webp', label: 'Fuel Can Mount' }
      ]
    },
    {
      tab: 'Basic protective suit',
      items: [
        { img: 'images/models/thumb-02.webp', label: 'Underbody Protection' },
        { img: 'images/models/thumb-01.webp', label: 'Front Protection Bumper' },
        { img: 'images/models/thumb-03.webp', label: 'Mud Flaps' }
      ]
    }
  ],

  /* ---- LAVA Album (masonry, 10 images from Moldels.sketch) --------------- */
  album: [
    { img: 'images/models/album-01.webp', title: 'TAIL PIECE', desc: 'Rear bumper and skid detail, the geometry that keeps departure angles honest.' },
    { img: 'images/models/album-02.webp', title: 'FIRST LIGHT', desc: 'Dawn on the plateau — the LAVA at rest before the day starts moving.' },
    { img: 'images/models/album-03.webp', title: 'INTO THE TREES', desc: 'Front end against brush and branch, sealed where it matters.' },
    { img: 'images/models/album-04.webp', title: 'BRING IT ALL', desc: 'Up to 120 cubic feet of cargo space, second row folded for the rest.' },
    { img: 'images/models/album-05.webp', title: 'SPACE UPON SPACE', desc: '168 kg dynamic roof load, 300 kg static once you are parked up.' },
    { img: 'images/models/album-06.webp', title: 'FLOWING ANYWHERE', desc: 'Water, sand, rock — the same composure on every surface.' },
    { img: 'images/models/album-07.webp', title: 'INSIDE THE QUIET', desc: 'A cabin that stays level and composed long after the trail turns rough.' },
    { img: 'images/models/album-08.webp', title: 'TOW THE WEEKEND', desc: 'Hooked up and loaded out, the long way round becomes the plan.' },
    { img: 'images/models/album-09.webp', title: 'OUT OF THE DUST', desc: 'Long days on unmapped ground, answered by a chassis that keeps its line.' },
    { img: 'images/models/album-10.webp', title: 'BLUE HOUR CROSSING', desc: 'The last crossing of the day, headlights off, water still.' }
  ],

  /* ---- gallery (same 10 images) ----------------------------------------- */
  gallery: [
    { img: 'images/models/album-01.webp', caption: 'ROX LAVA — tail piece' },
    { img: 'images/models/album-02.webp', caption: 'ROX LAVA — first light' },
    { img: 'images/models/album-03.webp', caption: 'ROX LAVA — into the trees' },
    { img: 'images/models/album-04.webp', caption: 'ROX LAVA — bring it all' },
    { img: 'images/models/album-05.webp', caption: 'ROX LAVA — space upon space' },
    { img: 'images/models/album-06.webp', caption: 'ROX LAVA — flowing anywhere' },
    { img: 'images/models/album-07.webp', caption: 'ROX LAVA — inside the quiet' },
    { img: 'images/models/album-08.webp', caption: 'ROX LAVA — tow the weekend' },
    { img: 'images/models/album-09.webp', caption: 'ROX LAVA — out of the dust' },
    { img: 'images/models/album-10.webp', caption: 'ROX LAVA — blue hour crossing' }
  ],

  /* ---- Designed-for-Life card modal gallery: images rotate, text fixed ---- */
  lifeGallery: [
    'images/home/vision-01.webp',
    'images/home/vision-02.webp',
    'images/home/vision-03.webp',
    'images/home/vision-04.webp',
    'images/home/vision-05.webp',
    'images/home/vision-06.webp',
    'images/home/vision-07.webp',
    'images/home/vision-08.webp'
  ],

  /* ---- Post-installation detail modal (right rail five images) ---------- */
  postDetail: [
    { img: 'images/models/post-a.webp', title: 'WATER CROSSING', desc: 'Shallow rivers and flooded tracks, crossed with steady composure and sure grip.' },
    { img: 'images/models/post-b.webp', title: 'ROOF VIEW', desc: 'A high view of the trail line, water parting around the chassis as it moves.' },
    { img: 'images/models/pre-new-a.webp', title: 'ROOF CARRIER', desc: 'Roof rack and cargo boxes organised for the trail, keeping the cabin open for people and gear.' },
    { img: 'images/models/pre-new-b.webp', title: 'TOWABLE RV', desc: 'Towing a compact camper over forest tracks with stable composure on mixed terrain.' },
    { img: 'images/models/pre-new-c.webp', title: 'SIDE STORAGE', desc: 'The side gear box opens for easy access to camp cookware and blankets by the shore.' }
  ],

  /* ---- Pre-installation (360) detail modal: single image, no switch ------ */
  preDetail: [
    { img: 'images/models/pre-a.webp', title: 'Above the space, enjoy the calmnes', desc: 'Weekend road trips, outdoor adventures or a day at the job site—with up to 120 cubic feet of cargo space, you can bring…' },
    { img: 'images/models/pre-b.webp', title: 'REAR BUMPER DETAIL', desc: 'Rear bumper and skid plate detail, finished to match the body colour and trim.' },
    { img: 'images/models/pre-new-a.webp', title: 'ROOF CARRIER', desc: 'Roof rack and cargo boxes organised for the trail, keeping the cabin open for people and gear.' },
    { img: 'images/models/pre-new-b.webp', title: 'TOWABLE RV', desc: 'Towing a compact camper over forest tracks with stable composure on mixed terrain.' },
    { img: 'images/models/pre-new-c.webp', title: 'SIDE STORAGE', desc: 'The side gear box opens for easy access to camp cookware and blankets by the shore.' }
  ],

  /* ---- specifications sheet --------------------------------------------
     cell: 'S' = Standard (●), 'O' = Optional (○), 'N' = Not available (—),
     any other string is rendered as plain text. sw = colour swatch. */
  spec: {
    title: 'ROX ADAMAS Specifications',
    download: 'Download Specifications',
    cols: ['ROX ADAMAS Couch 7-Seater (2-3-2)', 'ROX ADAMAS First-Class 6-Seater (2-2-2)'],
    groups: [
      {
        title: 'Exterior & Interior', chevron: true,
        sections: [
          {
            title: 'Exterior Colors',
            rows: [
              { label: 'Polar White', a: 'S', b: 'S', sw: '#e9e9e9' },
              { label: 'Basalt Gray', a: 'S', b: 'S', sw: '#6b6f72' },
              { label: 'Emerald Green', a: 'S', b: 'S', sw: '#5f7d6a' },
              { label: 'Desert Gold', a: 'O', b: 'O', sw: '#d9b08c' },
              { label: 'Obsidian Black - Black Knight Edition', a: 'O', b: 'O', sw: '#232326', note: 'Black exterior paint is available only with the black starlight wheels.' }
            ]
          },
          {
            title: 'Interior Colors',
            rows: [
              { label: 'Amber Orange', a: 'S', b: 'S', sw: '#d98243' },
              { label: 'Jade White', a: 'S', b: 'S', sw: '#d9d9d9' },
              { label: 'Pearl Black', a: 'S', b: 'S', sw: '#1c1c1e' },
              { label: 'Amethyst Purple', a: 'S', b: 'S', sw: '#6b5b82' }
            ]
          },
          {
            title: 'Tires & Wheels',
            rows: [
              { label: '21-inch two-tone starlight wheel with all-season tire', a: 'S (275/45 R21)', b: 'S (275/45 R21)' },
              { label: '21-inch black starlight wheel with all-season tire', a: 'S (275/45 R21)', b: 'S (275/45 R21)' },
              { label: 'Tailgate-mounted full-size spare tire', a: 'S (275/45 R21)', b: 'S (275/45 R21)' }
            ]
          },
          {
            title: 'Exterior Features',
            rows: [
              { label: 'Roof rail tracks', a: 'S', b: 'S' },
              { label: 'Towing package', a: 'S', b: 'S' }
            ]
          }
        ]
      },
      {
        title: 'Technical Specifications',
        sections: [
          {
            rows: [
              { label: 'Dimensions (L×W×H)', a: '5298 mm × 1985 mm × 1856 mm', b: '5298 mm × 1985 mm × 1856 mm' },
              { label: 'Vehicle wheelbase', a: '3010 mm', b: '3010 mm' },
              { label: 'Seating configuration', a: '2-3-2 seven-seat', b: '2-2-2 six-seat' },
              { label: '0-100 km/h Acceleration', a: '5.5s', b: '5.5s' },
              { label: 'Top speed', a: '190 km/h (electronic speed limit)', b: '190 km/h (electronic speed limit)' },
              { label: 'Energy mode', a: 'ELECTRIC, e-SAVE, HYBRID', b: 'ELECTRIC, e-SAVE, HYBRID' },
              { label: 'Drive mode', a: 'Comfort, Standard, Sport, Sport+', b: 'Comfort, Standard, Sport, Sport+' },
              { label: 'High-efficiency range extender', a: '1.5T four-cylinder', b: '1.5T four-cylinder' },
              { label: 'Fuel recommendation', a: 'RON 95', b: 'RON 95' },
              { label: 'Emission standard', a: 'Euro V', b: 'Euro V' },
              { label: 'Fuel tank capacity', a: '70 L', b: '70 L' },
              { label: 'Drivetrain', a: 'Dual-motor full-time 4WD', b: 'Dual-motor full-time 4WD' },
              { label: 'Maximum power', a: '350 kW', b: '350 kW' },
              { label: 'Maximum torque', a: '740 N·m', b: '740 N·m' },
              { label: 'Front 3-in-1 high-efficiency e-drive system', a: 'Power: 150 kW · Torque: 340 N·m', b: 'Power: 150 kW · Torque: 340 N·m' },
              { label: 'Rear 3-in-1 high-efficiency e-drive system', a: 'Power: 200 kW · Torque: 400 N·m', b: 'Power: 200 kW · Torque: 400 N·m' },
              { label: 'Battery capacity', a: '56.01 kWh', b: '56.01 kWh' },
              { label: 'Battery type', a: 'CATL ternary lithium battery (using flame retardant materials and thermal runaway protection technology)', b: 'CATL ternary lithium battery (using flame retardant materials and thermal runaway protection technology)' },
              { label: 'Combined range(WLTC*)', a: '1226 km', b: '1226 km' },
              { label: 'EV range (WLTC*)', a: '235 km', b: '235 km' },
              { label: 'AC charging time (0-100%)', a: '8.8h (7 kW)', b: '8.8h (7 kW)' },
              { label: 'External Power Output', a: '5.7 kW (3.5 kW V2L + 2.2 kW 220 V)', b: '5.7 kW (3.5 kW V2L + 2.2 kW 220 V)' },
              { label: 'Curb weight', a: '2745 kg', b: '2745 kg' }
            ]
          }
        ]
      },
      {
        title: 'Chassis system',
        sections: [
          {
            rows: [
              { label: 'Front suspension type', a: 'All-aluminum double-wishbone suspension', b: 'All-aluminum double-wishbone suspension' },
              { label: 'Rear suspension type', a: 'All-aluminum H-arm multi-link suspension', b: 'All-aluminum H-arm multi-link suspension' },
              { label: 'Material of front and rear subframes', a: 'All aluminum alloy', b: 'All aluminum alloy' },
              { label: 'Closed-chamber air suspension', a: 'S (7-level height adjustment)', b: 'S (7-level height adjustment)' },
              { label: 'Maximum travel of air suspension', a: '140 mm', b: '140 mm' },
              { label: 'High Speed Mode*', a: 'Lowered by 15/25 mm', b: 'Lowered by 15/25 mm' },
              { label: 'Access Assist/Basement Parking Garage Mode*', a: 'Lowered by 50 mm', b: 'Lowered by 50 mm' },
              { label: 'Easy Trunk Loading mode*', a: 'Rear axle lowered by 60 mm', b: 'Rear axle lowered by 60 mm' },
              { label: 'Dynamic damping control (DCC)', a: 'S', b: 'S' },
              { label: 'DCC mode', a: 'Comfort, Standard, Sport, All-terrain, Smart', b: 'Comfort, Standard, Sport, All-terrain, Smart' },
              { label: 'Front and rear ventilated disc brakes', a: 'S', b: 'S' },
              { label: 'Regenerative coasting', a: '3-position adjustment', b: '3-position adjustment' },
              { label: 'Electric power steering (EPS)', a: 'S', b: 'S' },
              { label: 'Electric power-assisted brake', a: 'S', b: 'S' }
            ]
          }
        ]
      },
      {
        title: 'Off-road performance',
        sections: [
          {
            title: 'Recovery Mode',
            rows: [
              { label: 'Ride height*', a: 'Raised by 80 mm', b: 'Raised by 80 mm' },
              { label: 'Battery pack ground clearance', a: '324 mm', b: '324 mm' },
              { label: 'Minimum ground clearance', a: '272 mm', b: '272 mm' },
              { label: 'Approach angle', a: '27.5°', b: '27.5°' },
              { label: 'Departure angle', a: '27.9°', b: '27.9°' },
              { label: 'Ramp angle', a: '24.6°', b: '24.6°' },
              { label: 'Maximum climbing grade', a: '100% (45° slope)', b: '100% (45° slope)' },
              { label: 'Maximum wading depth*', a: '770 mm', b: '770 mm' }
            ]
          }
        ]
      },
      {
        title: 'Interior configuration',
        sections: [
          {
            title: 'Comfortable and luxurious configuration',
            rows: [
              { label: 'Heated steering wheel', a: 'S', b: 'S' },
              { label: 'Four-way adjustable steering wheel', a: 'S', b: 'S' },
              { label: 'Electrically controlled rear door child safety lock', a: 'S', b: 'S' },
              { label: 'Memory function', a: 'S', b: 'S' }
            ]
          }
        ]
      }
    ]
  },

  /* ---- dealer network --------------------------------------------------- */
  dealers: [
    {
      name: 'Sky Motors',
      region: 'Middle East',
      type: 'Experience Center',
      address: '69 Street 352, Lusail, Qatar',
      email: 'Info@rox.qa',
      phone: '+974 800 0769',
      hours: 'Monday to Friday  08:00 - 18:00\nSaturday to Sunday  09:00 - 18:00',
      pin: null
    },
    {
      name: 'Sky Motors',
      region: 'Middle East',
      type: 'Auto City',
      address: 'Sheikh Zayed Road, Dubai, United Arab Emirates',
      email: 'Info@rox.qa',
      phone: '+971 800 0769',
      hours: 'Monday to Friday  08:00 - 18:00\nSaturday to Sunday  09:00 - 18:00',
      pin: null
    },
    {
      name: 'ROX Shanghai Experience Center',
      region: 'Asia',
      type: 'Experience Center',
      address: 'No. 66 Jiujiang Road, Huangpu District, Shanghai',
      email: 'Info@roxmotor.com',
      phone: '+86 21 8000 0769',
      hours: 'Monday to Friday  09:00 - 18:00\nSaturday to Sunday  09:00 - 18:00',
      pin: { x: 69.56, y: 58.59 }
    },
    {
      name: 'ROX Chengdu Auto City',
      region: 'Asia',
      type: 'Auto City',
      address: 'No. 18 Shuxi Road, Jinniu District, Chengdu',
      email: 'Info@roxmotor.com',
      phone: '+86 28 8000 0769',
      hours: 'Monday to Friday  09:00 - 18:00\nSaturday to Sunday  09:00 - 18:00',
      pin: { x: 51.62, y: 59.99 }
    },
    {
      name: 'ROX Munich Experience Center',
      region: 'Europe',
      type: 'Experience Center',
      address: 'Leopoldstrasse 100, 80802 Munich, Germany',
      email: 'Info@roxmotor.eu',
      phone: '+49 89 8000 0769',
      hours: 'Monday to Friday  08:00 - 18:00\nSaturday to Sunday  09:00 - 18:00',
      pin: null
    }
  ],

  /* ---- 首页 Public Relations News 三张卡片（顺序对应 MORE 按钮）---- */
  articleCards: ['ON THE TRAIL', 'TERRAIN INSIGHTS', 'PRODUCT STORIES'],

  /* ---- 文章详情稿（sketch「文章详情」）---- */
  articleDetail: {
    title: 'ROX Begins Production at New Manufacturing Centre, Expands Global Footprint',
    bullets: [
      'First vehicles roll off the line as ROX moves production closer to key markets; with customer deliveries expected to commence as production ramps up.',
      'New AI Lab and Design Studio integrated into the centre, embedding product development and customer insights into the production process.',
      'ROX and Etihad sign MoU to explore collaboration across travel and mobility, beginning with the Africa Grand Tour S2.'
    ],
    blocks: [
      { img: 'images/article/a-1.webp' },
      { p: 'ABU DHABI, UAE, September 03, 2026 – ROX has started vehicle production at its newly completed manufacturing centre, marking a step forward in the company’s global expansion. The first production units have rolled off the line, with deliveries to customers set to begin shortly.' },
      { img: 'images/article/a-2.webp' },
      { p: 'The facility brings together manufacturing, AI development and design under one operation. The newly-established ROX AI Lab will serve as the base for the company’s outdoor AI platform, ROX AGENT, while the Design Studio will integrate regional customer insights and cultural perspectives into future vehicle development.' },
      { p: '“We are building a manufacturing and innovation base that allows us to respond faster to our customers and scale our presence around the world,” said Jarvis, Founder and CEO of ROX. “This is about making our global operations more agile, and more connected to the markets we serve.”' },
      { img: 'images/article/a-3.webp' },
      { p: 'ROX also announced the signing of a Memorandum of Understanding with Etihad Airways to explore future collaboration across travel, mobility and lifestyle experiences. The partnership will begin with the Africa Grand Tour S2, an overland expedition across Africa featuring the first production vehicles. Etihad’s brand will be displayed on the vehicles, with both companies developing co-branded content around the journey.' },
      { p: 'Antonoaldo Neves, Chief Executive Officer of Etihad Airways, said: “The Africa Grand Tour brings together travel, mobility and storytelling in a way that creates natural opportunities for both brands. We look forward to exploring where a future collaboration could lead.”' },
      { p: 'The Africa Grand Tour S2 will cross 12 countries, taking the vehicles through desert, tropical and mountainous terrain before reaching Casablanca, Morocco. The expedition builds on the first GRAND TOUR, which covered more than 25,000 kilometres along the historic Silk Road.' }
    ]
  }
};
