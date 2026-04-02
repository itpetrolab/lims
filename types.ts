import React from 'react';

export enum SampleStatus {
  REGISTERED = 'Registered',
  PREPARING = 'Preparing',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  REVIEWED = 'Reviewed'
}

export enum SampleType {
  ENGINE_OIL = 'Engine Oil',
  HYDRAULIC_FLUID = 'Hydraulic Fluid',
  GEAR_OIL = 'Gear Oil',
  DIESEL_FUEL = 'Diesel Fuel',
  COOLANT = 'Coolant'
}

export interface PreparationDetails {
  appearance?: 'Clear' | 'Bright' | 'Hazy' | 'Cloudy' | 'Dark' | 'Black';
  odor?: 'Normal' | 'Fuel' | 'Burnt' | 'Sweet' | 'Chemical';
  sediment?: 'None' | 'Trace' | 'Heavy';
}

export interface TestParameters {
  viscosity40?: number; // cSt
  viscosity100?: number; // cSt
  viscosityIndex?: number;
  tan?: number; // Total Acid Number (mg KOH/g)
  tbn?: number; // Total Base Number (mg KOH/g)
  waterContent?: number; // ppm
  flashPoint?: number; // Celsius
  iron?: number; // ppm
  copper?: number; // ppm
  lead?: number; // ppm
  chromium?: number; // ppm
  aluminum?: number; // ppm
  silicon?: number; // ppm
  pqIndex?: number; // Particle Quantifier
}

export interface Sample {
  id: string;
  labNo?: string; // Internal Laboratory Number assigned during preparation
  clientName: string;
  equipmentId: string;
  equipmentType: string; // e.g., "Caterpillar 793F Engine"
  sampleType: SampleType;
  dateSampled: string;
  dateReceived: string;
  status: SampleStatus;
  priority: 'Normal' | 'Urgent';
  results: TestParameters;
  preparationDetails?: PreparationDetails;
  aiAnalysis?: string;
  aiStatus?: 'Normal' | 'Caution' | 'Critical';
}

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
}