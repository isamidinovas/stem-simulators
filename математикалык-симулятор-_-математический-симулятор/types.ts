import React from 'react';

export type LocalizedString = {
  ky: string;
  ru: string;
};

export type LocalizedReactNode = {
  ky: React.ReactNode;
  ru: React.ReactNode;
};

export enum ItemType {
  Function = 'FUNCTION',
  Formula = 'FORMULA',
  FormulaList = 'FORMULA_LIST',
}

export interface Parameter {
  name: string;
  label: LocalizedString;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}

export interface Variable {
  name: string;
  label: LocalizedString;
}

// For FormulaList
export interface StaticFormula {
  name: LocalizedString;
  formula: LocalizedReactNode;
}

export interface FormulaGroup {
    title: LocalizedString;
    formulas: StaticFormula[];
}

export interface MathItem {
  id: string;
  name: LocalizedString;
  category: LocalizedString;
  description: LocalizedString;
  formula?: string; // Optional for FormulaList
  formulaComponent?: React.ReactNode; // Optional for FormulaList
  type: ItemType;
  parameters?: Parameter[];
  variables?: Variable[];
  calculate?: (vars: { [key: string]: number }) => { result: number, calculation: string } | null;
  generatePoints?: (params: { [key: string]: number }, range: {min: number, max: number}) => { x: number; y: number }[];
  formulaGroups?: FormulaGroup[]; // For FormulaList type
}
