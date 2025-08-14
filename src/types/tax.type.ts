import type { Key } from 'react';

export interface Tax {
  id: string;
  createdAt: string | null;
  createdBy: string | null;
  name: string;
  isFirstTime: boolean;
}

export type PeriodFilterValue = {
  text: string;
  fromDate: string;
  toDate: string;
};

export type SectorTotal = {
  distribute: number | 0;
  produce: number | 0;
  others: number | 0;
  construction: number | 0;
};

export interface SpecialTaxProduct {
  id: string;
  createdAt: string;
  name: string;
  taxCode: string;
  taxRate: number;
  isParent: boolean;
  unit: string;
  subsectionCode: string;
  subsectionName: string;
}

export interface SpecialTaxProductPayload {
  name: string;
  code: string;
  unit: string;
  revenue: number;
  tax: number;
  total: number;
}

export interface Business {
  id: string;
  businessName: string;
  businessCode: string;
}

export interface EnvironmentTaxProduct {
  id: string;
  createdAt: string;
  name: string;
  code: string;
  taxRate: number;
  taxPrice: number;
  taxAblePrice: number;
  unit: string;
  type: string;
}

export interface EnvironmentTaxProductPayload {
  name: string;
  code: string;
  unit: string;
  quantity: number;
  environment: number;
  tax: number;
  total: number;
  type: string | undefined;
}

export interface TaxDeclarationPayLoad {
  name: string;
  fromDate: string | null | undefined;
  toDate: string | null | undefined;
  isLumpSumTaxpayer: boolean;
  isOccasionalTaxpayer: boolean;
  isTaxDeclaredByRepresentative: boolean;
  isRevenueConfirmedByAuthority: boolean;
  isSelfDeclaredTaxpayer: boolean;
  isConvertedTaxpayer: boolean;
  taxPeriod: string;
  isFirstTime: boolean;
  numberOfTaxDeclaration: number;
  taxpayer: string;
  storeName: string;
  bankAccount: string | null;
  taxCode: string;
  businessSector: string;
  isBusinessChanged: boolean;
  businessArea: number;
  isRented: boolean;
  numberOfRegularEmployees: number | null;
  dailyOperatingTimeFrom: string | null;
  dailyOperatingTimeTo: string | null;
  businessAddress: string | null;
  isOperatingAtBorderMarket: boolean;
  hasChangedBusinessAddress: boolean;
  residentialAddress: string | null;
  taxAuthorizationDocument: string | null;
  // isNotRegisteredForTax: boolean;
  taxAgentName: string | null;
  taxCodeIfNotAvailable: string | null;
  taxAgentContractNumber: string | null;
  taxAgentContractDate: string | null | undefined;
  nameOfRepresentativeOrganization: string | null;
  taxCodeOfRepresentativeOrganization: string | null;
  addressOfRepresentativeOrganization: string | null;
  phoneOfRepresentativeOrganization: string | null;
  faxOfRepresentativeOrganization: string | null;
  emailOfRepresentativeOrganization: string | null;
  isIndividualNotRegisteredForTax: boolean;
  isIndividualWithoutIdInVietnam: boolean;
  distributionRevenue: number;
  constructionRevenue: number;
  produceRevenue: number;
  otherRevenue: number;
  taxPersonName: string | null;
  taxPersonSign: string;
  license: string | null;
  signDate: string | null | undefined;

  specialTaxDeclarations: SpecialTaxProductPayload[];

  environmentTaxDeclarations: EnvironmentTaxProductPayload[];

  dateOfBirth: string | null | undefined;
  nationality: string;
  idNumber: string;
  idIssuedDate: string | null | undefined;
  idIssuedBy: string;
  passportNumber: string;
  passportIssuedDate: string | null | undefined;
  passportIssuedBy: string;
  travelDocumentNumber: string | null;
  travelDocumentIssuedDate: string | null | undefined;
  travelDocumentIssuedBy: string | null;
  borderIdNumber: string | null;
  borderIdIssuedDate: string | null | undefined;
  borderIdIssuedBy: string | null;
  otherIdNumber: string | null;
  otherIdIssuedDate: string | null | undefined;
  otherIdIssuedBy: string | null;

  permanentStreet: string;
  permanentWard: string;
  permanentCity: string;

  currentStreet: string;
  currentWard: string;
  currentDistrict: string;
  currentProvince: string;

  businessRegistrationNumber: string | null;
  businessRegistrationDate: string | null | undefined;
  businessRegistrationAgency: string | null;
  businessCapital: number | null;

  businessStreet: string;
  businessWard: string;
  businessDistrict: string;
  businessProvince: string;

  storeStreet: string | null;
  storeWard: string | null;
  storeDistrict: string | null;
  storeProvince: string | null;

  phoneNumber: string;
  faxNumber: string | null;
  email: string | null;

  businessIds: Key[] | undefined;
  domain: string;
}

export interface SpecialTaxDeclarationsDetail {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string | null;
  updatedBy: string | null;
  name: string;
  code: string;
  unit: string;
  revenue: number;
  tax: number;
  total: number;
  businessTaxDeclarationId: string;
  partnerId: string | null;
}

export interface EnvironmentTaxDeclarationsDetail {
  id: string;
  businessTaxDeclarationId: string;
  code: string;
  name: string;
  type: string;
  unit: string;
  quantity: number;
  environment: number;
  tax: number;
  total: number;
  partnerId: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string | null;
  updatedBy: string | null;
}
export interface BusinessItem {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string | null;
  updatedBy: string | null;
  businessName: string;
  businessCode: string;
}

export interface TaxDeclarationDetails {
  id: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
  name: string;
  fromDate: string;
  toDate: string;
  isLumpSumTaxpayer: boolean;
  isOccasionalTaxpayer: boolean;
  isTaxDeclaredByRepresentative: boolean;
  isRevenueConfirmedByAuthority: boolean;
  isSelfDeclaredTaxpayer: boolean;
  isOperatingAtBorderMarket: boolean;
  isConvertedTaxpayer: boolean;
  taxPeriod: string;
  isFirstTime: boolean;
  numberOfTaxDeclaration: number;
  taxpayer: string;
  storeName: string;
  bankAccount: string;
  taxCode: string;
  businessSector: string;
  isBusinessChanged: boolean;
  businessArea: number;
  isRented: boolean;
  numberOfRegularEmployees: number;
  dailyOperatingTimeFrom: string;
  dailyOperatingTimeTo: string;
  businessAddress: string;
  hasChangedBusinessAddress: boolean;
  residentialAddress: string;
  taxAuthorizationDocument: string | null;
  isIndividualNotRegisteredForTax: boolean;
  isIndividualWithoutIdInVietnam: boolean;
  taxAgentName: string;
  taxCodeIfNotAvailable: string;
  taxAgentContractNumber: string;
  taxAgentContractDate: string;
  nameOfRepresentativeOrganization: string;
  taxCodeOfRepresentativeOrganization: string | null;
  addressOfRepresentativeOrganization: string;
  phoneOfRepresentativeOrganization: string;
  faxOfRepresentativeOrganization: string;
  emailOfRepresentativeOrganization: string;

  distributionRevenue: number;
  constructionRevenue: number;
  produceRevenue: number;
  otherRevenue: number;

  taxPersonName: string;
  taxPersonSign: string;
  license: string;
  signDate: string;

  partnerId: string | null;

  dateOfBirth: string | null;
  nationality: string | null;
  idNumber: string | null;
  idIssuedDate: string | null;
  idIssuedBy: string | null;

  passportNumber: string | null;
  passportIssuedDate: string | null;
  passportIssuedBy: string | null;

  travelDocumentNumber: string | null;
  travelDocumentIssuedDate: string | null;
  travelDocumentIssuedBy: string | null;

  borderIdNumber: string | null;
  borderIdIssuedDate: string | null;
  borderIdIssuedBy: string | null;

  otherIdNumber: string | null;
  otherIdIssuedDate: string | null;
  otherIdIssuedBy: string | null;

  permanentStreet: string | null;
  permanentWard: string | null;
  permanentCity: string | null;
  permanentProvince: string | null;

  currentStreet: string | null;
  currentWard: string | null;
  currentDistrict: string | null;
  currentProvince: string | null;

  businessRegistrationNumber: string | null;
  businessRegistrationDate: string | null;
  businessRegistrationAgency: string | null;
  businessCapital: string;
  businessStreet: string;
  businessWard: string;
  businessDistrict: string;
  businessProvince: string;
  business: BusinessItem[];

  storeStreet: string;
  storeWard: string;
  storeDistrict: string;
  storeProvince: string;

  phoneNumber: string;
  faxNumber: string;
  email: string;

  specialTaxDeclarations: SpecialTaxDeclarationsDetail[];
  environmentTaxDeclarations: EnvironmentTaxDeclarationsDetail[];
}
