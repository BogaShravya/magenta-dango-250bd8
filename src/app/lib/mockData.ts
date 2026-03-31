export interface Vehicle {
  id: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  color: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'delivered';
  photos: string[];
  ownerName?: string;
  ownerContact?: string;
  addedDate: string;
}

export interface Inspection {
  id: string;
  vehicleId: string;
  inspectorId: string;
  status: 'pending' | 'in_progress' | 'completed' | 'approved' | 'rejected';
  scheduledDate: string;
  completedDate?: string;
  location: string;
  checkpoints: CheckpointSection[];
  overallResult?: 'pass' | 'fail' | 'needs_attention';
  inspectorNotes?: string;
  inspectorSignature?: string;
  gpsCoordinates?: { lat: number; lng: number };
  adminNotes?: string;
}

export interface CheckpointSection {
  id: string;
  name: string;
  checkpoints: Checkpoint[];
}

export interface Checkpoint {
  id: string;
  label: string;
  status?: 'pass' | 'fail' | 'needs_attention';
  photos: string[];
  notes: string;
  severity?: 'low' | 'medium' | 'high';
  timestamp?: string;
}

export interface Task {
  id: string;
  inspectionId: string;
  vehicleId: string;
  inspectorId: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed' | 'overdue';
}

export const mockVehicles: Vehicle[] = [
  {
    id: 'v1',
    vin: '1HGBH41JXMN109186',
    make: 'Toyota',
    model: 'Camry',
    year: 2024,
    color: 'Silver',
    status: 'pending',
    photos: [],
    ownerName: 'Jane Smith',
    ownerContact: '+1234567890',
    addedDate: '2026-03-15',
  },
  {
    id: 'v2',
    vin: '2HGFA16578H123456',
    make: 'Honda',
    model: 'Accord',
    year: 2024,
    color: 'Blue',
    status: 'in_progress',
    photos: [],
    ownerName: 'John Doe',
    ownerContact: '+1234567891',
    addedDate: '2026-03-16',
  },
  {
    id: 'v3',
    vin: '3VWFE21C04M000001',
    make: 'Ford',
    model: 'F-150',
    year: 2024,
    color: 'Black',
    status: 'completed',
    photos: [],
    ownerName: 'Mike Johnson',
    ownerContact: '+1234567892',
    addedDate: '2026-03-10',
  },
  {
    id: 'v4',
    vin: '5YJSA1E14HF100001',
    make: 'Tesla',
    model: 'Model S',
    year: 2024,
    color: 'White',
    status: 'assigned',
    photos: [],
    ownerName: 'Sarah Williams',
    ownerContact: '+1234567893',
    addedDate: '2026-03-18',
  },
  {
    id: 'v5',
    vin: '1G1YY22G965100001',
    make: 'Chevrolet',
    model: 'Silverado',
    year: 2024,
    color: 'Red',
    status: 'delivered',
    photos: [],
    ownerName: 'David Brown',
    ownerContact: '+1234567894',
    addedDate: '2026-03-05',
  },
];

export const checkpointTemplate: CheckpointSection[] = [
  {
    id: 'documents',
    name: 'Documents & Keys',
    checkpoints: [
      { id: 'doc1', label: 'Registration documents present', status: undefined, photos: [], notes: '' },
      { id: 'doc2', label: 'Owner\'s manual present', status: undefined, photos: [], notes: '' },
      { id: 'doc3', label: 'Spare keys available', status: undefined, photos: [], notes: '' },
      { id: 'doc4', label: 'Service history verified', status: undefined, photos: [], notes: '' },
    ],
  },
  {
    id: 'exterior',
    name: 'Exterior Inspection',
    checkpoints: [
      { id: 'ext1', label: 'Front bumper condition', status: undefined, photos: [], notes: '' },
      { id: 'ext2', label: 'Rear bumper condition', status: undefined, photos: [], notes: '' },
      { id: 'ext3', label: 'Hood alignment and condition', status: undefined, photos: [], notes: '' },
      { id: 'ext4', label: 'Roof condition (no dents/scratches)', status: undefined, photos: [], notes: '' },
      { id: 'ext5', label: 'Trunk/tailgate condition', status: undefined, photos: [], notes: '' },
      { id: 'ext6', label: 'Front left door condition', status: undefined, photos: [], notes: '' },
      { id: 'ext7', label: 'Front right door condition', status: undefined, photos: [], notes: '' },
      { id: 'ext8', label: 'Rear left door condition', status: undefined, photos: [], notes: '' },
      { id: 'ext9', label: 'Rear right door condition', status: undefined, photos: [], notes: '' },
      { id: 'ext10', label: 'Paint quality and uniformity', status: undefined, photos: [], notes: '' },
      { id: 'ext11', label: 'No rust or corrosion', status: undefined, photos: [], notes: '' },
      { id: 'ext12', label: 'Windshield condition', status: undefined, photos: [], notes: '' },
      { id: 'ext13', label: 'Rear window condition', status: undefined, photos: [], notes: '' },
      { id: 'ext14', label: 'Side mirrors condition', status: undefined, photos: [], notes: '' },
      { id: 'ext15', label: 'Headlights operation', status: undefined, photos: [], notes: '' },
      { id: 'ext16', label: 'Tail lights operation', status: undefined, photos: [], notes: '' },
      { id: 'ext17', label: 'Turn signals operation', status: undefined, photos: [], notes: '' },
      { id: 'ext18', label: 'Brake lights operation', status: undefined, photos: [], notes: '' },
      { id: 'ext19', label: 'Fog lights operation', status: undefined, photos: [], notes: '' },
      { id: 'ext20', label: 'License plate mounting', status: undefined, photos: [], notes: '' },
    ],
  },
  {
    id: 'wheels',
    name: 'Wheels & Tires',
    checkpoints: [
      { id: 'whl1', label: 'Front left tire condition and tread depth', status: undefined, photos: [], notes: '' },
      { id: 'whl2', label: 'Front right tire condition and tread depth', status: undefined, photos: [], notes: '' },
      { id: 'whl3', label: 'Rear left tire condition and tread depth', status: undefined, photos: [], notes: '' },
      { id: 'whl4', label: 'Rear right tire condition and tread depth', status: undefined, photos: [], notes: '' },
      { id: 'whl5', label: 'Spare tire condition', status: undefined, photos: [], notes: '' },
      { id: 'whl6', label: 'All wheel rims undamaged', status: undefined, photos: [], notes: '' },
      { id: 'whl7', label: 'Tire pressure correct (all tires)', status: undefined, photos: [], notes: '' },
      { id: 'whl8', label: 'Wheel alignment check', status: undefined, photos: [], notes: '' },
    ],
  },
  {
    id: 'interior',
    name: 'Interior Inspection',
    checkpoints: [
      { id: 'int1', label: 'Dashboard condition', status: undefined, photos: [], notes: '' },
      { id: 'int2', label: 'Instrument cluster functioning', status: undefined, photos: [], notes: '' },
      { id: 'int3', label: 'Odometer reading (photo required)', status: undefined, photos: [], notes: '' },
      { id: 'int4', label: 'Driver seat condition', status: undefined, photos: [], notes: '' },
      { id: 'int5', label: 'Passenger seat condition', status: undefined, photos: [], notes: '' },
      { id: 'int6', label: 'Rear seats condition', status: undefined, photos: [], notes: '' },
      { id: 'int7', label: 'Seat belts functioning (all)', status: undefined, photos: [], notes: '' },
      { id: 'int8', label: 'Carpets and floor mats clean', status: undefined, photos: [], notes: '' },
      { id: 'int9', label: 'Headliner condition', status: undefined, photos: [], notes: '' },
      { id: 'int10', label: 'Door panels condition', status: undefined, photos: [], notes: '' },
      { id: 'int11', label: 'Center console condition', status: undefined, photos: [], notes: '' },
      { id: 'int12', label: 'Glove box functioning', status: undefined, photos: [], notes: '' },
      { id: 'int13', label: 'Sun visors functioning', status: undefined, photos: [], notes: '' },
      { id: 'int14', label: 'Interior lights functioning', status: undefined, photos: [], notes: '' },
      { id: 'int15', label: 'No unpleasant odors', status: undefined, photos: [], notes: '' },
    ],
  },
  {
    id: 'engine',
    name: 'Engine Compartment',
    checkpoints: [
      { id: 'eng1', label: 'Engine oil level correct', status: undefined, photos: [], notes: '' },
      { id: 'eng2', label: 'Engine oil condition good', status: undefined, photos: [], notes: '' },
      { id: 'eng3', label: 'Coolant level correct', status: undefined, photos: [], notes: '' },
      { id: 'eng4', label: 'Brake fluid level correct', status: undefined, photos: [], notes: '' },
      { id: 'eng5', label: 'Power steering fluid level', status: undefined, photos: [], notes: '' },
      { id: 'eng6', label: 'Windshield washer fluid level', status: undefined, photos: [], notes: '' },
      { id: 'eng7', label: 'Battery condition and charge', status: undefined, photos: [], notes: '' },
      { id: 'eng8', label: 'Battery terminals clean and tight', status: undefined, photos: [], notes: '' },
      { id: 'eng9', label: 'Belts condition (no cracks/wear)', status: undefined, photos: [], notes: '' },
      { id: 'eng10', label: 'Hoses condition (no leaks)', status: undefined, photos: [], notes: '' },
      { id: 'eng11', label: 'No visible oil leaks', status: undefined, photos: [], notes: '' },
      { id: 'eng12', label: 'No visible coolant leaks', status: undefined, photos: [], notes: '' },
      { id: 'eng13', label: 'Air filter condition', status: undefined, photos: [], notes: '' },
      { id: 'eng14', label: 'Engine bay cleanliness', status: undefined, photos: [], notes: '' },
    ],
  },
  {
    id: 'electrical',
    name: 'Electrical & Electronics',
    checkpoints: [
      { id: 'elec1', label: 'Infotainment system functioning', status: undefined, photos: [], notes: '' },
      { id: 'elec2', label: 'Radio/audio system working', status: undefined, photos: [], notes: '' },
      { id: 'elec3', label: 'Bluetooth connectivity', status: undefined, photos: [], notes: '' },
      { id: 'elec4', label: 'USB ports functioning', status: undefined, photos: [], notes: '' },
      { id: 'elec5', label: 'Climate control system working', status: undefined, photos: [], notes: '' },
      { id: 'elec6', label: 'Air conditioning cooling properly', status: undefined, photos: [], notes: '' },
      { id: 'elec7', label: 'Heating system working', status: undefined, photos: [], notes: '' },
      { id: 'elec8', label: 'Power windows functioning (all)', status: undefined, photos: [], notes: '' },
      { id: 'elec9', label: 'Power door locks working (all)', status: undefined, photos: [], notes: '' },
      { id: 'elec10', label: 'Power mirrors functioning', status: undefined, photos: [], notes: '' },
      { id: 'elec11', label: 'Mirror defrosters working', status: undefined, photos: [], notes: '' },
      { id: 'elec12', label: 'Rear window defroster working', status: undefined, photos: [], notes: '' },
      { id: 'elec13', label: 'Windshield wipers functioning', status: undefined, photos: [], notes: '' },
      { id: 'elec14', label: 'Horn functioning', status: undefined, photos: [], notes: '' },
      { id: 'elec15', label: 'Backup camera functioning', status: undefined, photos: [], notes: '' },
      { id: 'elec16', label: 'Parking sensors working', status: undefined, photos: [], notes: '' },
    ],
  },
  {
    id: 'underbody',
    name: 'Underbody Inspection',
    checkpoints: [
      { id: 'under1', label: 'Undercarriage condition', status: undefined, photos: [], notes: '' },
      { id: 'under2', label: 'Exhaust system secure', status: undefined, photos: [], notes: '' },
      { id: 'under3', label: 'No exhaust leaks', status: undefined, photos: [], notes: '' },
      { id: 'under4', label: 'Suspension components secure', status: undefined, photos: [], notes: '' },
      { id: 'under5', label: 'No fluid leaks visible', status: undefined, photos: [], notes: '' },
      { id: 'under6', label: 'Drive shaft condition', status: undefined, photos: [], notes: '' },
    ],
  },
  {
    id: 'roadtest',
    name: 'Road Test',
    checkpoints: [
      { id: 'road1', label: 'Engine starts smoothly', status: undefined, photos: [], notes: '' },
      { id: 'road2', label: 'No unusual engine noises', status: undefined, photos: [], notes: '' },
      { id: 'road3', label: 'Transmission shifts smoothly', status: undefined, photos: [], notes: '' },
      { id: 'road4', label: 'Steering responsive and smooth', status: undefined, photos: [], notes: '' },
      { id: 'road5', label: 'Brakes functioning properly', status: undefined, photos: [], notes: '' },
      { id: 'road6', label: 'No brake noise or vibration', status: undefined, photos: [], notes: '' },
      { id: 'road7', label: 'No pulling to one side', status: undefined, photos: [], notes: '' },
      { id: 'road8', label: 'No unusual vibrations', status: undefined, photos: [], notes: '' },
      { id: 'road9', label: 'Cruise control functioning', status: undefined, photos: [], notes: '' },
      { id: 'road10', label: 'All driving modes functioning', status: undefined, photos: [], notes: '' },
    ],
  },
  {
    id: 'safety',
    name: 'Safety Systems',
    checkpoints: [
      { id: 'safe1', label: 'Airbag warning light off', status: undefined, photos: [], notes: '' },
      { id: 'safe2', label: 'ABS functioning', status: undefined, photos: [], notes: '' },
      { id: 'safe3', label: 'Traction control functioning', status: undefined, photos: [], notes: '' },
      { id: 'safe4', label: 'Stability control functioning', status: undefined, photos: [], notes: '' },
      { id: 'safe5', label: 'Lane departure warning (if equipped)', status: undefined, photos: [], notes: '' },
      { id: 'safe6', label: 'Blind spot monitoring (if equipped)', status: undefined, photos: [], notes: '' },
      { id: 'safe7', label: 'Emergency brake assist (if equipped)', status: undefined, photos: [], notes: '' },
    ],
  },
  {
    id: 'final',
    name: 'Final Quality Check',
    checkpoints: [
      { id: 'fin1', label: 'Vehicle exterior cleaned', status: undefined, photos: [], notes: '' },
      { id: 'fin2', label: 'Vehicle interior cleaned', status: undefined, photos: [], notes: '' },
      { id: 'fin3', label: 'All features demonstrated to customer', status: undefined, photos: [], notes: '' },
      { id: 'fin4', label: 'Customer walkthrough completed', status: undefined, photos: [], notes: '' },
      { id: 'fin5', label: 'Final photos taken', status: undefined, photos: [], notes: '' },
      { id: 'fin6', label: 'Overall vehicle condition acceptable', status: undefined, photos: [], notes: '' },
    ],
  },
];

export const mockInspections: Inspection[] = [
  {
    id: 'i1',
    vehicleId: 'v2',
    inspectorId: '2',
    status: 'in_progress',
    scheduledDate: '2026-03-22',
    location: 'Main Dealership',
    checkpoints: checkpointTemplate,
    gpsCoordinates: { lat: 40.7128, lng: -74.006 },
  },
  {
    id: 'i2',
    vehicleId: 'v3',
    inspectorId: '2',
    status: 'completed',
    scheduledDate: '2026-03-20',
    completedDate: '2026-03-20',
    location: 'Service Center A',
    checkpoints: checkpointTemplate,
    overallResult: 'pass',
    inspectorNotes: 'Vehicle in excellent condition. All systems functioning properly.',
  },
  {
    id: 'i3',
    vehicleId: 'v1',
    inspectorId: '2',
    status: 'pending',
    scheduledDate: '2026-03-23',
    location: 'Main Dealership',
    checkpoints: checkpointTemplate,
  },
];

export const mockTasks: Task[] = [
  {
    id: 't1',
    inspectionId: 'i1',
    vehicleId: 'v2',
    inspectorId: '2',
    dueDate: '2026-03-22',
    priority: 'high',
    status: 'in_progress',
  },
  {
    id: 't2',
    inspectionId: 'i3',
    vehicleId: 'v1',
    inspectorId: '2',
    dueDate: '2026-03-23',
    priority: 'medium',
    status: 'pending',
  },
  {
    id: 't3',
    inspectionId: 'i2',
    vehicleId: 'v3',
    inspectorId: '2',
    dueDate: '2026-03-20',
    priority: 'low',
    status: 'completed',
  },
];
