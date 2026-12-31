import type { CheatNumberItem, DemeritEntry } from '../types/g1';

export const CHEAT_NUMBERS: CheatNumberItem[] = [
  // Licensing
  {
    id: 'num-pass',
    value: '16 / 20',
    label: 'G1 Pass Mark (Each Section)',
    detail: '80% required independently in Road Signs (20 Q) AND Rules of the Road (20 Q).',
    category: 'Licensing',
    mtoSection: 'G1 Knowledge Test',
  },
  {
    id: 'num-accomp',
    value: '4 yrs / <0.05%',
    label: 'G1 Accompanying Driver',
    detail: 'Full Class G (or higher) in the front passenger seat, at least 4 years experience, BAC under 0.05%.',
    category: 'Licensing',
    mtoSection: 'G1 Restrictions',
  },
  {
    id: 'num-bac',
    value: '0.00% BAC',
    label: 'Novice Zero Tolerance',
    detail: 'Zero alcohol and zero cannabis/drugs for all G1, G2 drivers and anyone aged 21 or under.',
    category: 'Licensing',
    mtoSection: 'G1 & G2 Rules',
  },
  {
    id: 'num-curfew',
    value: '12 a.m. – 5 a.m.',
    label: 'G1 Nighttime Curfew',
    detail: 'G1 drivers cannot drive between midnight and 5:00 a.m. (G2 drivers 19 & under have teen passenger limits).',
    category: 'Licensing',
    mtoSection: 'G1 Restrictions',
  },
  {
    id: 'num-wait',
    value: '12 mo (8 mo BDE)',
    label: 'G1 Waiting Period',
    detail: 'Hold G1 for 12 months before G2 road test (reduced to 8 months with an MTO-approved driving course).',
    category: 'Licensing',
    mtoSection: 'Graduated Licensing',
  },
  {
    id: 'num-g2-teens',
    value: '1 then 3',
    label: 'G2 (≤19) Late-Night Passengers',
    detail: 'Between 12 a.m.–5 a.m., first 6 months: max 1 teen passenger; after 6 months: max 3 (family/accompanied exempt).',
    category: 'Licensing',
    mtoSection: 'G2 Restrictions',
  },

  // Distances
  {
    id: 'num-bus',
    value: '20 metres',
    label: 'Behind a Stopped School Bus',
    detail: 'Stop at least 20 m behind a school bus with flashing upper red lights. Wait until lights stop and bus moves.',
    category: 'Distances',
    mtoSection: 'Stopping',
  },
  {
    id: 'num-rail-stop',
    value: '5 metres',
    label: 'Stop at Railway Crossing',
    detail: 'Stop at least 5 m from the nearest rail or gate when a train approaches or signals activate.',
    category: 'Distances',
    mtoSection: 'Stopping',
  },
  {
    id: 'num-beams-oncoming',
    value: '150 metres',
    label: 'Dim High Beams (Oncoming)',
    detail: 'Switch to low beams within 150 m of an oncoming car. Also turn headlights on whenever visibility < 150 m.',
    category: 'Distances',
    mtoSection: 'Night Driving',
  },
  {
    id: 'num-beams-follow',
    value: '60 metres',
    label: 'Dim High Beams (Following)',
    detail: 'Switch to low beams when following within 60 m behind another vehicle.',
    category: 'Distances',
    mtoSection: 'Night Driving',
  },
  {
    id: 'num-hydrant',
    value: '3 metres',
    label: 'Parking From Fire Hydrant',
    detail: 'Never park within 3 m of a fire hydrant.',
    category: 'Distances',
    mtoSection: 'Parking',
  },
  {
    id: 'num-park-inter',
    value: '9 m / 15 m',
    label: 'Parking From Intersection',
    detail: 'Never park within 9 m of an intersection, or 15 m if it has traffic lights (and 15 m from railway tracks).',
    category: 'Distances',
    mtoSection: 'Parking',
  },
  {
    id: 'num-streetcar',
    value: '2 metres',
    label: 'Behind Streetcar Doors',
    detail: 'Stop at least 2 m behind rear doors of a stopped streetcar (where there is no safety island).',
    category: 'Distances',
    mtoSection: 'Sharing the Road',
  },
  {
    id: 'num-cyclist',
    value: '1 metre',
    label: 'Passing a Cyclist',
    detail: 'Leave at least 1 m clearance when passing a bicycle wherever practicable.',
    category: 'Distances',
    mtoSection: 'Sharing the Road',
  },
  {
    id: 'num-uturn',
    value: '150 m / 30 m',
    label: 'U-Turn Sightline & Crossings',
    detail: 'Need 150 m clear view in both directions; never U-turn or pass within 30 m of a railway or pedestrian crossover.',
    category: 'Distances',
    mtoSection: 'Changing Directions',
  },

  // Speed & Stopping
  {
    id: 'num-speeds',
    value: '50 / 80 km/h',
    label: 'Default Unposted Speeds',
    detail: '50 km/h in cities, towns, and villages; 80 km/h outside urban areas unless posted otherwise.',
    category: 'Speed & Stopping',
    mtoSection: 'Driving Along',
  },
  {
    id: 'num-2sec',
    value: '2 seconds',
    label: 'Minimum Following Distance',
    detail: 'Maintain at least a 2-second cushion under ideal dry conditions; 3+ seconds in rain, snow, or darkness.',
    category: 'Speed & Stopping',
    mtoSection: 'Driving Along',
  },
  {
    id: 'num-slow-veh',
    value: '40 km/h or less',
    label: 'Slow-Moving Vehicle Sign',
    detail: 'Fluorescent orange triangle with red border marks farm/road vehicles travelling at 40 km/h or less.',
    category: 'Speed & Stopping',
    mtoSection: 'Signs',
  },
  {
    id: 'num-headlight-time',
    value: '30 min',
    label: 'Headlight Sunset / Sunrise Rule',
    detail: 'Turn full headlights on from 30 minutes before sunset to 30 minutes after sunrise.',
    category: 'Speed & Stopping',
    mtoSection: 'Night Driving',
  },

  // Penalties & Reporting
  {
    id: 'num-demerit-life',
    value: '2 years',
    label: 'Demerit Point Lifespan',
    detail: 'Points stay on your driving record for 2 years from the date of the offence.',
    category: 'Penalties & Reporting',
    mtoSection: 'Demerit Points',
  },
  {
    id: 'num-novice-pts',
    value: '2 / 6 / 9 pts',
    label: 'Novice Demerit Ladder',
    detail: '2–5 pts = warning letter; 6–8 pts = 2nd letter/interview; 9+ pts = 60-day licence suspension.',
    category: 'Penalties & Reporting',
    mtoSection: 'Demerit Points',
  },
  {
    id: 'num-escalating',
    value: '30d / 90d / Cancel',
    label: 'Novice Escalating Sanctions',
    detail: 'Triggered by any 4+ pt conviction OR G1/G2 breach: 1st = 30d, 2nd = 90d, 3rd = licence cancelled!',
    category: 'Penalties & Reporting',
    mtoSection: 'Novice Sanctions',
  },
  {
    id: 'num-address',
    value: '6 days',
    label: 'Address / Name Change Notice',
    detail: 'Notify ServiceOntario / MTO within 6 days of changing your address or legal name.',
    category: 'Penalties & Reporting',
    mtoSection: 'Keeping Your Licence',
  },
  {
    id: 'num-collision',
    value: '$5,000',
    label: 'Collision Police Report Threshold',
    detail: 'Report immediately to police if anyone is injured OR combined damage exceeds $5,000 (updated Jan 2025).',
    category: 'Penalties & Reporting',
    mtoSection: 'Collisions',
  },
];

export const DEMERIT_POINTS_TABLE: DemeritEntry[] = [
  {
    points: 7,
    offence: 'Failing to remain at the scene of a collision',
    noviceEscalating: true,
  },
  {
    points: 7,
    offence: 'Failing to stop when signalled or requested by a police officer',
    noviceEscalating: true,
  },
  {
    points: 6,
    offence: 'Careless driving',
    noviceEscalating: true,
  },
  {
    points: 6,
    offence: 'Racing / stunt driving',
    noviceEscalating: true,
    note: 'Also triggers immediate roadside licence suspension & vehicle impoundment',
  },
  {
    points: 6,
    offence: 'Exceeding speed limit by 50 km/h or more (or 40+ km/h on roads under 80 km/h)',
    noviceEscalating: true,
  },
  {
    points: 6,
    offence: 'Failing to stop for a school bus with flashing red lights',
    noviceEscalating: true,
  },
  {
    points: 5,
    offence: 'Driver of a bus failing to stop at an unprotected railway crossing',
    noviceEscalating: true,
  },
  {
    points: 4,
    offence: 'Exceeding speed limit by 30 to 49 km/h',
    noviceEscalating: true,
  },
  {
    points: 4,
    offence: 'Following too closely (tailgating)',
    noviceEscalating: true,
  },
  {
    points: 4,
    offence: 'Failing to stop at a pedestrian crossover',
    noviceEscalating: true,
  },
  {
    points: 3,
    offence: 'Exceeding speed limit by 16 to 29 km/h',
    noviceEscalating: false,
  },
  {
    points: 3,
    offence: 'Failing to obey a stop sign, traffic light, traffic control Stop/Slow paddle, or railway signal',
    noviceEscalating: false,
  },
  {
    points: 3,
    offence: 'Failing to yield right-of-way or improper passing',
    noviceEscalating: false,
  },
  {
    points: 3,
    offence: 'Driving through, around, or under a railway crossing barrier',
    noviceEscalating: false,
  },
  {
    points: 3,
    offence: 'Distracted driving (using a handheld electronic device)',
    noviceEscalating: true,
    note: 'Novice drivers face an automatic 30-day suspension on 1st distracted driving conviction!',
  },
  {
    points: 3,
    offence: 'Driving the wrong way on a divided or one-way road',
    noviceEscalating: false,
  },
  {
    points: 3,
    offence: 'Failing to move over / slow down for stopped emergency vehicle or tow truck',
    noviceEscalating: false,
  },
  {
    points: 3,
    offence: 'Failing to report a collision',
    noviceEscalating: false,
  },
  {
    points: 2,
    offence: 'Driver failing to wear a seatbelt (or failing to secure child under 16)',
    noviceEscalating: false,
  },
  {
    points: 2,
    offence: 'Prohibited or improper turns / failing to obey signs / failing to signal',
    noviceEscalating: false,
  },
  {
    points: 2,
    offence: 'Improper opening of a vehicle door',
    noviceEscalating: false,
  },
  {
    points: 2,
    offence: 'Towing people on toboggans, bicycles, skis, etc.',
    noviceEscalating: false,
  },
];

export const SHAPE_DECODER = [
  {
    shape: 'Octagon (8 sides)',
    color: 'Red',
    meaning: 'STOP — reserved exclusively for Stop signs.',
    exampleSignId: 'stop',
  },
  {
    shape: 'Inverted Triangle',
    color: 'White & Red',
    meaning: 'YIELD — slow down and let cross traffic go first.',
    exampleSignId: 'yield',
  },
  {
    shape: 'White Rectangle / Square',
    color: 'White, Black, Red/Green Ring',
    meaning: 'REGULATORY — legal rules you must obey. Red slash = prohibited; Green ring = allowed/mandatory.',
    exampleSignId: 'no-stopping',
  },
  {
    shape: 'Yellow Diamond',
    color: 'Yellow & Black',
    meaning: 'WARNING — permanent hazards or road layout changes ahead.',
    exampleSignId: 'sharp-curve-right',
  },
  {
    shape: 'Orange Diamond',
    color: 'Orange & Black',
    meaning: 'TEMPORARY / CONSTRUCTION — road work, detours, flagpersons. Speeding fines double!',
    exampleSignId: 'construction-workers',
  },
  {
    shape: '5-Sided Pentagon',
    color: 'Fluorescent Yellow-Green',
    meaning: 'SCHOOL ZONE — children crossing ahead.',
    exampleSignId: 'school-zone',
  },
  {
    shape: 'Upright Orange Triangle',
    color: 'Orange Centre, Red Border',
    meaning: 'SLOW-MOVING VEHICLE — travels at 40 km/h or less.',
    exampleSignId: 'slow-moving-vehicle',
  },
  {
    shape: 'Blue / Green Square',
    color: 'Blue or Green & White',
    meaning: 'INFORMATION & SERVICES — hospitals, fuel, highways, destinations.',
    exampleSignId: 'hospital',
  },
];

export const TEST_DAY_CHECKLIST = [
  {
    id: 'age',
    title: 'Age Requirement (16+)',
    detail: 'You must be at least 16 years old on the day you apply at DriveTest.',
  },
  {
    id: 'id',
    title: 'Original Government ID',
    detail: 'Bring original, valid ID showing legal name, date of birth, and signature (e.g., Passport, PR Card, Citizenship Card, or Ontario Photo Card). Photocopies are NOT accepted.',
  },
  {
    id: 'vision',
    title: 'Glasses or Contact Lenses',
    detail: 'A quick vision screening is done before the written test. Wear your corrective lenses if you need them to read road signs.',
  },
  {
    id: 'walkin',
    title: 'Walk-In Timing',
    detail: 'No appointment is needed for the G1 knowledge test, but arrive at least 60–90 minutes before the DriveTest centre closes.',
  },
  {
    id: 'fee',
    title: 'Application Package Fee',
    detail: 'Bring debit, credit, or cash for the initial G1 package (covers the G1 written test, 5-year licence, and your future G2 road test).',
  },
  {
    id: 'rules',
    title: 'Independent 16/20 Rule',
    detail: 'No time limit! Pass BOTH Part 1 (Road Signs: ≥16/20) and Part 2 (Rules of the Road: ≥16/20). If you miss only one section, you only retake that section.',
  },
];
