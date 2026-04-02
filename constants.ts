import { Sample, SampleStatus, SampleType } from './types';

export const MOCK_SAMPLES: Sample[] = [
  {
    id: 'SMP-2023-001',
    clientName: 'Nusantara Mining Corp',
    equipmentId: 'DT-104',
    equipmentType: 'Komatsu HD785 Dump Truck',
    sampleType: SampleType.ENGINE_OIL,
    dateSampled: '2023-10-25',
    dateReceived: '2023-10-26',
    status: SampleStatus.COMPLETED,
    priority: 'Normal',
    results: {
      viscosity40: 105.2,
      viscosity100: 14.5,
      tbn: 8.5,
      waterContent: 100,
      iron: 15,
      copper: 2,
      lead: 5,
      silicon: 8,
      aluminum: 3
    },
    aiAnalysis: "Oil condition is normal. Wear metals are within acceptable limits for the operating hours. Continue scheduled maintenance.",
    aiStatus: 'Normal'
  },
  {
    id: 'SMP-2023-002',
    clientName: 'Offshore Drilling Inc',
    equipmentId: 'GEN-02',
    equipmentType: 'Caterpillar 3516B Generator',
    sampleType: SampleType.ENGINE_OIL,
    dateSampled: '2023-10-27',
    dateReceived: '2023-10-28',
    status: SampleStatus.REVIEWED,
    priority: 'Urgent',
    results: {
      viscosity40: 95.0,
      viscosity100: 12.1,
      tbn: 3.2,
      waterContent: 450,
      iron: 85,
      copper: 12,
      lead: 25,
      silicon: 45,
      aluminum: 10
    },
    aiAnalysis: "CRITICAL: Low TBN and high water content indicate potential coolant leak or extended drain interval. Elevated Iron and Silicon suggests dust entry and increased wear. Recommend immediate resample and inspection of air intake and cooling system.",
    aiStatus: 'Critical'
  },
  {
    id: 'SMP-2023-003',
    clientName: 'Pacific Logistics',
    equipmentId: 'HYD-PUMP-01',
    equipmentType: 'Rexroth A10VSO Pump',
    sampleType: SampleType.HYDRAULIC_FLUID,
    dateSampled: '2023-10-28',
    dateReceived: '2023-10-29',
    status: SampleStatus.IN_PROGRESS,
    priority: 'Normal',
    results: {
      viscosity40: 67.5,
      waterContent: 50,
      tan: 0.8
    }
  },
  {
    id: 'SMP-2023-004',
    clientName: 'Nusantara Mining Corp',
    equipmentId: 'EX-205',
    equipmentType: 'Hitachi EX2600 Excavator',
    sampleType: SampleType.GEAR_OIL,
    dateSampled: '2023-10-29',
    dateReceived: '2023-10-30',
    status: SampleStatus.REGISTERED,
    priority: 'Urgent',
    results: {}
  }
];

export const SAMPLE_TYPES = Object.values(SampleType);
