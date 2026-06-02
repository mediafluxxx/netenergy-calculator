/**
 * Validation Service
 * Centralized validation logic for all form inputs
 */

import type {
  PropertyDetails,
  BuildingEnvelope,
  ExistingEquipment,
  ValidationResult,
} from '../types';

export class ValidationService {
  /**
   * Validate property details
   */
  static validateProperty(property: Partial<PropertyDetails>): ValidationResult {
    const errors: Array<{ field: string; message: string }> = [];
    const warnings: Array<{ field: string; message: string }> = [];

    // Required fields
    if (!property.type) {
      errors.push({ field: 'type', message: 'Property type is required' });
    }

    if (!property.squareFootage || property.squareFootage <= 0) {
      errors.push({ field: 'squareFootage', message: 'Square footage must be greater than 0' });
    } else if (property.squareFootage < 500) {
      warnings.push({ field: 'squareFootage', message: 'Square footage seems unusually small' });
    } else if (property.squareFootage > 10000) {
      warnings.push({ field: 'squareFootage', message: 'Large properties may need custom analysis' });
    }

    if (!property.yearBuilt || property.yearBuilt < 1800) {
      errors.push({ field: 'yearBuilt', message: 'Please enter a valid year built' });
    } else if (property.yearBuilt > new Date().getFullYear()) {
      errors.push({ field: 'yearBuilt', message: 'Year built cannot be in the future' });
    } else if (property.yearBuilt < 1900) {
      warnings.push({ field: 'yearBuilt', message: 'Historic homes may need specialized assessment' });
    }

    if (!property.zipCode || !/^\d{5}$/.test(property.zipCode)) {
      errors.push({ field: 'zipCode', message: 'Please enter a valid 5-digit ZIP code' });
    }

    if (!property.occupants || property.occupants < 1) {
      errors.push({ field: 'occupants', message: 'Number of occupants must be at least 1' });
    } else if (property.occupants > 20) {
      warnings.push({ field: 'occupants', message: 'Large households may need custom analysis' });
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }

  /**
   * Validate building envelope
   */
  static validateEnvelope(envelope: Partial<BuildingEnvelope>): ValidationResult {
    const errors: Array<{ field: string; message: string }> = [];
    const warnings: Array<{ field: string; message: string }> = [];

    // Insulation R-values
    if (envelope.insulationRValue) {
      const { attic, walls, basement } = envelope.insulationRValue;

      if (attic < 0 || attic > 100) {
        errors.push({ field: 'attic', message: 'Attic R-value must be between 0-100' });
      } else if (attic < 30) {
        warnings.push({ field: 'attic', message: 'Attic insulation below recommended R-49' });
      }

      if (walls < 0 || walls > 50) {
        errors.push({ field: 'walls', message: 'Wall R-value must be between 0-50' });
      } else if (walls < 13) {
        warnings.push({ field: 'walls', message: 'Wall insulation could be improved' });
      }

      if (basement < 0 || basement > 50) {
        errors.push({ field: 'basement', message: 'Basement R-value must be between 0-50' });
      }
    }

    // Windows
    if (envelope.windows) {
      const { uFactor, count } = envelope.windows;

      if (uFactor < 0.15 || uFactor > 1.2) {
        errors.push({ field: 'uFactor', message: 'U-Factor must be between 0.15-1.2' });
      } else if (uFactor > 0.30) {
        warnings.push({ field: 'uFactor', message: 'Windows have high heat loss - consider upgrades' });
      }

      if (count < 1) {
        errors.push({ field: 'count', message: 'Window count must be at least 1' });
      } else if (count > 100) {
        warnings.push({ field: 'count', message: 'High window count - verify accuracy' });
      }
    }

    // Air leakage
    if (envelope.airLeakage) {
      const { ach50 } = envelope.airLeakage;

      if (ach50 < 0 || ach50 > 30) {
        errors.push({ field: 'ach50', message: 'ACH50 must be between 0-30' });
      } else if (ach50 > 7) {
        warnings.push({ field: 'ach50', message: 'High air leakage - air sealing recommended before equipment upgrades' });
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }

  /**
   * Validate existing equipment
   */
  static validateExisting(existing: Partial<ExistingEquipment>): ValidationResult {
    const errors: Array<{ field: string; message: string }> = [];
    const warnings: Array<{ field: string; message: string }> = [];

    // Heating system
    if (existing.heating) {
      const { age, efficiency, annualCost } = existing.heating;

      if (age < 0 || age > 100) {
        errors.push({ field: 'heating.age', message: 'Heating system age must be between 0-100 years' });
      } else if (age > 20) {
        warnings.push({ field: 'heating.age', message: 'Heating system may be nearing end of life' });
      }

      if (efficiency < 0 || efficiency > 100) {
        errors.push({ field: 'heating.efficiency', message: 'Efficiency must be between 0-100' });
      } else if (efficiency < 80) {
        warnings.push({ field: 'heating.efficiency', message: 'Low efficiency - upgrade recommended' });
      }

      if (annualCost < 0) {
        errors.push({ field: 'heating.annualCost', message: 'Annual cost cannot be negative' });
      }
    }

    // Cooling system
    if (existing.cooling) {
      const { age, seer, annualCost } = existing.cooling;

      if (age < 0 || age > 100) {
        errors.push({ field: 'cooling.age', message: 'Cooling system age must be between 0-100 years' });
      } else if (age > 15) {
        warnings.push({ field: 'cooling.age', message: 'Cooling system may be nearing end of life' });
      }

      if (seer < 8 || seer > 30) {
        errors.push({ field: 'cooling.seer', message: 'SEER must be between 8-30' });
      } else if (seer < 14) {
        warnings.push({ field: 'cooling.seer', message: 'Low SEER rating - upgrade recommended' });
      }

      if (annualCost < 0) {
        errors.push({ field: 'cooling.annualCost', message: 'Annual cost cannot be negative' });
      }
    }

    // Water heating
    if (existing.waterHeating) {
      const { age, size, efficiency, annualCost } = existing.waterHeating;

      if (age < 0 || age > 50) {
        errors.push({ field: 'waterHeating.age', message: 'Water heater age must be between 0-50 years' });
      } else if (age > 12) {
        warnings.push({ field: 'waterHeating.age', message: 'Water heater may be nearing end of life' });
      }

      if (size < 10 || size > 200) {
        errors.push({ field: 'waterHeating.size', message: 'Water heater size must be between 10-200' });
      }

      if (efficiency < 0 || efficiency > 5) {
        errors.push({ field: 'waterHeating.efficiency', message: 'Efficiency must be between 0-5' });
      } else if (efficiency < 0.90) {
        warnings.push({ field: 'waterHeating.efficiency', message: 'Low efficiency - consider heat pump water heater' });
      }

      if (annualCost < 0) {
        errors.push({ field: 'waterHeating.annualCost', message: 'Annual cost cannot be negative' });
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }

  /**
   * Validate all audit data
   */
  static validateAudit(
    property: Partial<PropertyDetails>,
    envelope: Partial<BuildingEnvelope>,
    existing: Partial<ExistingEquipment>
  ): ValidationResult {
    const propertyResult = this.validateProperty(property);
    const envelopeResult = this.validateEnvelope(envelope);
    const existingResult = this.validateExisting(existing);

    return {
      valid: propertyResult.valid && envelopeResult.valid && existingResult.valid,
      errors: [
        ...propertyResult.errors,
        ...envelopeResult.errors,
        ...existingResult.errors,
      ],
      warnings: [
        ...propertyResult.warnings,
        ...envelopeResult.warnings,
        ...existingResult.warnings,
      ],
    };
  }

  /**
   * Check if solar system size is feasible for roof
   */
  static validateSolarSystem(systemSize: number, roofArea: number): ValidationResult {
    const errors: Array<{ field: string; message: string }> = [];
    const warnings: Array<{ field: string; message: string }> = [];

    // Assume 17 sq ft per 400W panel, need ~42.5 sq ft per kW (with spacing)
    const requiredArea = systemSize * 42.5;

    if (requiredArea > roofArea) {
      errors.push({
        field: 'systemSize',
        message: `${systemSize}kW system requires ~${Math.round(requiredArea)} sq ft, but only ${roofArea} sq ft available`,
      });
    } else if (requiredArea > roofArea * 0.8) {
      warnings.push({
        field: 'systemSize',
        message: 'System will use most of available roof space - verify shading and orientation',
      });
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }
}
