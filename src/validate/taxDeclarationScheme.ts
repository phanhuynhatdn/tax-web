import * as yup from 'yup';

export const taxDeclarationScheme = yup.object({
  name: yup.string().default('').notRequired(),
  isSelfDeclaredTaxpayer: yup.boolean().required().default(true), //HKD, CNKD nộp thuế theo phương pháp kê khai
  isFirstTime: yup.boolean().required(),
  taxPeriod: yup.string().default('').notRequired(),
  numberOfTaxDeclaration: yup.number().default(0),
  taxpayer: yup.string().required('Vui lòng nhập người nộp thuế '),
  storeName: yup.string().required('Vui lòng nhập cửa hàng/thương hiệu '),
  bankAccount: yup.string().default('').notRequired(),
  taxCode: yup
    .string()
    .required('Vui lòng nhập mã số thuế')
    .matches(/^(\d{10}|\d{10}-\d{3})$/, 'Nhập đúng định dạng 10 hoặc 13 số'),
  businessSector: yup.string().required('Ngành nghề kinh doanh là bắt buộc'),
  isBusinessChanged: yup.boolean().required().default(false),
  businessArea: yup.number().required('Diện tích kinh doanh là bắt buộc'),
  isRented: yup.boolean().required().default(false),
  numberOfRegularEmployees: yup.number().notRequired().default(0),
  dailyOperatingTimeFrom: yup.string().notRequired().default('08:00'),
  dailyOperatingTimeTo: yup.string().notRequired().default('17:00'),
  businessAddress: yup.string().notRequired().default(''),

  isLumpSumTaxpayer: yup.boolean().required().default(false),
  isOccasionalTaxpayer: yup.boolean().required().default(false),
  isTaxDeclaredByRepresentative: yup.boolean().required().default(false),
  isConvertedTaxpayer: yup.boolean().required().default(false),

  isOperatingAtBorderMarket: yup.boolean().required().default(false),
  hasChangedBusinessAddress: yup.boolean().required().default(false),

  residentialAddress: yup.string().notRequired().default(''),
  taxAuthorizationDocument: yup.string().notRequired().default(''),
  isIndividualNotRegisteredForTax: yup.boolean().required().default(false),
  isIndividualWithoutIdInVietnam: yup.boolean().required().default(false),

  taxAgentName: yup.string().default('').notRequired(),
  taxCodeIfNotAvailable: yup
    .string()
    .default('')
    .notRequired()
    .test('is-valid-tax', 'Nhập đúng định dạng 10 hoặc 13 số', (value) => {
      if (!value) return true;
      return /^(\d{10}|\d{10}-\d{3})$/.test(value);
    }),
  taxAgentContractNumber: yup.string().default('').notRequired(),
  taxAgentContractDate: yup.string().default(null).notRequired(),

  nameOfRepresentativeOrganization: yup.string().default('').notRequired(),
  taxCodeOfRepresentativeOrganization: yup
    .string()
    .default('')
    .notRequired()
    .test('is-valid-tax', 'Nhập đúng định dạng 10 hoặc 13 số', (value) => {
      if (!value) return true;
      return /^(\d{10}|\d{10}-\d{3})$/.test(value);
    }),
  addressOfRepresentativeOrganization: yup.string().default('').notRequired(),
  phoneOfRepresentativeOrganization: yup.string().default('').notRequired(),
  faxOfRepresentativeOrganization: yup.string().default('').notRequired(),
  emailOfRepresentativeOrganization: yup
    .string()
    .email()
    .default('')
    .notRequired(),

  taxPersonName: yup.string().default('').notRequired(),
  taxPersonSign: yup.string().required('Vui lòng nhập người ký'),
  license: yup.string().default('').notRequired(),
  signDate: yup.string().default('').notRequired(),

  // // CMND/CCCD, Hộ chiếu...
  dateOfBirth: yup
    .string()
    .default(null)
    .nullable()
    .transform((value, originalValue) => {
      return originalValue === '' ? null : value;
    })
    .when('isIndividualNotRegisteredForTax', {
      is: true,
      then: (schema) => schema.required('Vui lòng nhập ngày sinh'),
      otherwise: (schema) => schema.notRequired(),
    }),

  nationality: yup
    .string()
    .default('')
    .when('isIndividualNotRegisteredForTax', {
      is: true,
      then: (schema) => schema.required('Vui lòng nhập quốc tịch'),
      otherwise: (schema) => schema.notRequired(),
    }),

  idNumber: yup
    .string()
    .default('')
    .when('isIndividualNotRegisteredForTax', {
      is: true,
      then: (schema) => schema.required('Vui lòng nhập số CMND/CCCD'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),

  idIssuedDate: yup
    .string()
    .nullable()
    .default(null)
    .transform((value, originalValue) => {
      return originalValue === '' ? null : value;
    })
    .when('isIndividualNotRegisteredForTax', {
      is: true,
      then: (schema) => schema.required('Vui lòng nhập ngày cấp'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),

  idIssuedBy: yup
    .string()
    .default('')
    .when('isIndividualNotRegisteredForTax', {
      is: true,
      then: (schema) => schema.required('Vui lòng nhập nơi cấp'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),

  // TaxRegistrationNoIdModal
  // --------------START------------------
  passportNumber: yup
    .string()
    .default('')
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) => schema.required('Vui lòng nhập số hộ chiếu'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),
  passportIssuedDate: yup
    .string()
    .nullable()
    .default(null)
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) => schema.required('Vui lòng nhập ngày cấp hộ chiếu'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),
  passportIssuedBy: yup
    .string()
    .default('')
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) => schema.required('Vui lòng nhập nơi cấp hộ chiếu'),
      otherwise: (schema) => schema.notRequired(),
    }),

  // Địa chỉ thường trú
  permanentStreet: yup
    .string()
    .default('')
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) =>
        schema.required('Vui lòng nhập số nhà/thôn xóm (thường trú)'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),
  permanentWard: yup
    .string()
    .default('')
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) => schema.required('Vui lòng chọn phường/xã (thường trú)'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),
  permanentCity: yup
    .string()
    .default('')
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) =>
        schema.required('Vui lòng chọn tỉnh/thành (thường trú)'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),
  permanentProvince: yup
    .string()
    .default('')
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) =>
        schema.required('Vui lòng chọn tỉnh/thành (thường trú)'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),

  // Địa chỉ hiện tại
  currentStreet: yup
    .string()
    .default('')
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) =>
        schema.required('Vui lòng nhập số nhà/thôn xóm (hiện tại)'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),
  currentWard: yup
    .string()
    .default('')
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) => schema.required('Vui lòng chọn phường/xã (hiện tại)'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),
  currentDistrict: yup
    .string()
    .default('')
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) => schema.required('Vui lòng chọn quận/huyện (hiện tại)'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),
  currentProvince: yup
    .string()
    .default('')
    .when('isIndividualWithoutIdInVietnam', {
      is: true,
      then: (schema) => schema.required('Vui lòng chọn tỉnh/thành (hiện tại)'),
      otherwise: (schema) => schema.nullable().notRequired(),
    }),

  travelDocumentNumber: yup.string().default('').notRequired(),
  travelDocumentIssuedDate: yup.string().default(null).notRequired(),
  travelDocumentIssuedBy: yup.string().default('').notRequired(),
  borderIdNumber: yup.string().default('').notRequired(),
  borderIdIssuedDate: yup.string().default(null).notRequired(),
  borderIdIssuedBy: yup.string().default('').notRequired(),
  otherIdNumber: yup.string().default('').notRequired(),
  otherIdIssuedDate: yup.string().default(null).notRequired(),
  otherIdIssuedBy: yup.string().default('').notRequired(),

  // Đăng ký kinh doanh
  businessRegistrationNumber: yup.string().default('').notRequired(),
  businessRegistrationDate: yup.string().default(null).notRequired(),
  businessRegistrationAgency: yup.string().default('').notRequired(),
  businessCapital: yup.number().default(0).notRequired(),

  businessStreet: yup
    .string()
    .required('Số nhà, đường phố/xóm/ấp/thôn là bắt buộc'),
  businessWard: yup.string().required('Phường/Xã/Thị trấn là bắt buộc'),
  businessDistrict: yup
    .string()
    .required('Quận/Huyện/Thị xã/ Thành phố thuộc tỉnh là bắt buộc'),
  businessProvince: yup.string().required('Tỉnh/Thành phố là bắt buộc'),
  // --------------END------------------

  // Cửa hàng
  storeStreet: yup.string().default('').notRequired(), //[13a]
  storeWard: yup.string().default('').notRequired(), //[13b]
  storeDistrict: yup.string().default('').notRequired(), //[13c]
  storeProvince: yup.string().default('').notRequired(), //[13d]

  // Liên hệ
  phoneNumber: yup.string().default('').required('Số điện thoại là bắt buộc'), //[14]
  faxNumber: yup.string().default('').notRequired(), //[15]
  email: yup.string().email().default('').notRequired(), //[16]

  // Ngành nghề
  businessIds: yup.array().of(yup.string().uuid()).required(),
  isRevenueConfirmedByAuthority: yup.boolean().required().default(false),
});

export type TaxDeclarationPayload = yup.InferType<typeof taxDeclarationScheme>;

export const taxDeclarationDefaultValues: TaxDeclarationPayload = {
  name: '',

  isSelfDeclaredTaxpayer: true,
  isFirstTime: true,
  taxPeriod: '',

  numberOfTaxDeclaration: 0,
  taxpayer: '',
  storeName: '',

  bankAccount: '',

  taxCode: '',
  businessSector: '',

  isBusinessChanged: false,
  businessArea: 0,
  isRented: false,
  numberOfRegularEmployees: 0,
  dailyOperatingTimeFrom: '08:00',
  dailyOperatingTimeTo: '17:00',
  businessAddress: '',

  isLumpSumTaxpayer: false,
  isOccasionalTaxpayer: false,
  isTaxDeclaredByRepresentative: false,
  isConvertedTaxpayer: false,
  isOperatingAtBorderMarket: false,
  hasChangedBusinessAddress: false,

  residentialAddress: '',
  taxAuthorizationDocument: '',

  isIndividualNotRegisteredForTax: false,
  isIndividualWithoutIdInVietnam: false,

  taxAgentName: '',
  taxCodeIfNotAvailable: '',
  taxAgentContractNumber: '',
  taxAgentContractDate: null,
  nameOfRepresentativeOrganization: '',

  taxCodeOfRepresentativeOrganization: '',
  addressOfRepresentativeOrganization: '',
  phoneOfRepresentativeOrganization: '',

  faxOfRepresentativeOrganization: '',

  emailOfRepresentativeOrganization: '',

  taxPersonName: '',

  taxPersonSign: '',

  license: '',

  signDate: '',

  dateOfBirth: null,
  nationality: '',

  idNumber: '',

  idIssuedDate: null,
  idIssuedBy: '',

  passportNumber: '',

  passportIssuedDate: null,
  passportIssuedBy: '',

  travelDocumentNumber: '',

  travelDocumentIssuedDate: null,
  travelDocumentIssuedBy: '',

  borderIdNumber: '',

  borderIdIssuedDate: null,
  borderIdIssuedBy: '',

  otherIdNumber: '',

  otherIdIssuedDate: null,
  otherIdIssuedBy: '',

  permanentStreet: '',

  permanentWard: '',

  permanentCity: '',

  permanentProvince: '',

  currentStreet: '',

  currentWard: '',

  currentDistrict: '',

  currentProvince: '',

  businessRegistrationNumber: '',

  businessRegistrationDate: null,
  businessRegistrationAgency: '',

  businessCapital: 0,

  businessStreet: '',

  businessWard: '',

  businessDistrict: '',

  businessProvince: '',

  storeStreet: '',

  storeWard: '',

  storeDistrict: '',

  storeProvince: '',

  phoneNumber: '',

  faxNumber: '',

  email: '',

  businessIds: [],

  isRevenueConfirmedByAuthority: false,
};
