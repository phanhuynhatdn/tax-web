import React from 'react';
import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormSetValue,
  type UseFormTrigger,
} from 'react-hook-form';
import { Checkbox, TimePicker } from 'antd';
import type { TaxDeclarationPayload } from 'src/validate/taxDeclarationScheme';
import FormRow from './FormRow';
import FormInput from 'src/components/form/FormInput';
import dayjs from 'dayjs';
import FormDate from 'src/components/form/FormDate';
import { useWatch } from 'react-hook-form';
import PopoverMessage from './PopoverMessage';
import {
  formatNumber,
  formatTaxCode,
  handleNumericKeyDown,
} from 'src/utils/utils';
import { usePeriodStore } from 'src/store/usePeriodStore';
interface FormBodyProps {
  control: Control<TaxDeclarationPayload>;
  errors: FieldErrors<TaxDeclarationPayload>;
  setValue: UseFormSetValue<TaxDeclarationPayload>;
  trigger: UseFormTrigger<TaxDeclarationPayload>;
  taxPeriodText: string;
  hasChangedBusinessAddress: () => void;
  isBusinessChanged: () => void;
  isIndividualWithoutIdInVietnam: (check: boolean) => void;
  isIndividualNotRegisteredForTax: (check: boolean) => void;
  editMode: boolean;
}

type LabelProps = {
  text: string;
  required?: boolean;
};

const Label: React.FC<LabelProps> = ({ text, required }) => (
  <p>
    {text}
    {required && <span style={{ color: 'red' }}> *</span>}
  </p>
);

const FormBody: React.FC<FormBodyProps> = ({
  control,
  errors,
  hasChangedBusinessAddress,
  isBusinessChanged,
  isIndividualWithoutIdInVietnam,
  isIndividualNotRegisteredForTax,
  editMode,
  setValue,
  trigger,
}) => {
  const { periodType } = usePeriodStore();
  const isFirstTime = useWatch({ control, name: 'isFirstTime' });
  const taxPeriod = useWatch({ control, name: 'taxPeriod' });
  const businessSector = useWatch({
    control,
    name: 'businessSector',
  });
  const isChangedBusinessAddress = useWatch({
    control,
    name: 'hasChangedBusinessAddress',
  });
  const businessAddress = useWatch({
    control,
    name: 'businessAddress',
  });

  const isTaxRegistration = useWatch({
    control,
    name: 'isIndividualNotRegisteredForTax',
  });

  const isTaxRegistrationNoId = useWatch({
    control,
    name: 'isIndividualWithoutIdInVietnam',
  });

  const businessFields: (keyof typeof errors)[] = [
    'businessStreet',
    'businessWard',
    'businessDistrict',
    'businessProvince',
  ];

  const taxRegistrationFields: (keyof typeof errors)[] = [
    'dateOfBirth',
    'nationality',
    'idNumber',
    'idIssuedDate',
    'idIssuedBy',
  ];

  const taxRegistrationNoIdFields: (keyof typeof errors)[] = [
    'passportNumber',
    'passportIssuedDate',
    'passportIssuedBy',
    'permanentStreet',
    'permanentWard',
    'permanentCity',
    'permanentProvince',
    'currentStreet',
    'currentWard',
    'currentDistrict',
    'currentProvince',
  ];

  const hasTaxRegistrationError = taxRegistrationFields.some(
    (field) => !!errors?.[field]?.message
  );

  const hasTaxRegistrationNoIdError = taxRegistrationNoIdFields.some(
    (field) => !!errors?.[field]?.message
  );

  const hasBusinessError = businessFields.some(
    (field) => !!errors?.[field]?.message
  );

  const checkAddress = () => {
    if (!hasBusinessError) {
      return false;
    }

    if (businessAddress) {
      return false;
    }
    if (isChangedBusinessAddress && !hasBusinessError) {
      return false;
    }
    return true;
  };

  
  return (
    <>
      <div className="bg-white p-4 rounded-md shadow-sm flex flex-col space-y-2">
        <Controller
          name="isLumpSumTaxpayer"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-2">
              <Checkbox
                disabled={true}
                checked={field.value}
                className="pointer-events-none"
              />
              <p>HKD, CNKD nộp thuế theo phương pháp khoán</p>
            </div>
          )}
        />
        <Controller
          name="isOccasionalTaxpayer"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-2">
              <Checkbox
                disabled={true}
                checked={field.value}
                className="pointer-events-none"
              />
              <p>CNKD nộp thuế theo từng lần phát sinh</p>
            </div>
          )}
        />
        <Controller
          name="isTaxDeclaredByRepresentative"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-2">
              <Checkbox
                disabled={true}
                checked={field.value}
                className="pointer-events-none"
              />
              <p>Tổ chức, cá nhân khai thuế thay, nộp thuế thay</p>
            </div>
          )}
        />
        <Controller
          name="isSelfDeclaredTaxpayer"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-2">
              <Checkbox checked={field.value} className="pointer-events-none" />
              <p>HKD, CNKD nộp thuế theo phương pháp kê khai</p>
            </div>
          )}
        />
        <Controller
          name="isRevenueConfirmedByAuthority"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-2">
              <Checkbox
                disabled={true}
                checked={field.value}
                className="pointer-events-none"
              />
              <p>
                HKD, CNKD trong lĩnh vực ngành nghề có căn cứ xác định được
                doanh thu theo xác nhận của cơ quan chức năng
              </p>
            </div>
          )}
        />
        <Controller
          name="isConvertedTaxpayer"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-2">
              <Checkbox
                disabled={true}
                checked={field.value}
                className="pointer-events-none"
              />
              <p>Hộ khoán chuyển đổi phương pháp tính thuế</p>
            </div>
          )}
        />
      </div>
      <div className="bg-white p-4 rounded-md shadow-sm space-y-2">
        <FormRow
          col1={<Label text="[01] Kỳ tính thuế:" required />}
          col2={
            <p>
              {periodType === 'MONTH' ? '[01b]' : '[01c]'} {taxPeriod}
            </p>
          }
        />
        <FormRow
          col1={
            <div className="flex items-center gap-2">
              <p>[02] Lần đầu</p>
              <Controller
                name="isFirstTime"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    checked={field.value}
                    disabled={!editMode}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                )}
              />
            </div>
          }
          col2={
            <div className="flex items-center gap-2">
              <p>[03] Bổ sung lần thứ:</p>
              <div className="w-[70px]">
                <FormInput
                  control={control}
                  errors={errors}
                  name="numberOfTaxDeclaration"
                  type="number"
                  showTextError={false}
                  disabled={!editMode || isFirstTime}
                  min={isFirstTime ? 0 : 1}
                />
              </div>
            </div>
          }
        />
        <FormRow
          col1={<Label text="[04] Người nộp thuế:" required />}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="taxpayer"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<Label text="[05] Tên cửa hàng/thương hiệu:" required />}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="storeName"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[06] Tài khoản ngân hàng:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="bankAccount"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<Label text="[07] Mã số thuế:" required />}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="taxCode"
                onChange={(e) => {
                  const value = formatTaxCode(e.target.value);
                  setValue('taxCode', value, { shouldDirty: true });
                }}
                onKeyDown={handleNumericKeyDown}
                onBlur={() => {
                  trigger('taxCode');
                }}
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<Label text="[08] Ngành nghề kinh doanh:" required />}
          col2={<div className="w-[100%]">{businessSector}</div>}
          col3={
            <div className="flex items-center gap-2">
              <Controller
                name="isBusinessChanged"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    checked={field.value}
                    className="scale-125 !border-red"
                    disabled={!editMode}
                    onChange={(e) => {
                      if (e.target.checked) {
                        isBusinessChanged();
                      }
                      field.onChange(e.target.checked);
                    }}
                  />
                )}
              />
              <PopoverMessage
                visible={!businessSector && !!errors?.businessSector?.message}
                content={errors?.businessSector?.message}
              >
                <p
                  className={`${!businessSector && errors?.businessSector?.message ? 'text-red-600' : ''}`}
                >
                  [08a] Thay đổi ngành nghề kinh doanh
                </p>
              </PopoverMessage>
            </div>
          }
        />
        <FormRow
          col1={<Label text="[09] Diện tích kinh doanh:" required />}
          col2={
            <div className="flex items-center gap-2">
              <div className="w-[100px]">
                <FormInput
                  control={control}
                  errors={errors}
                  name="businessArea"
                  showTextError={false}
                  disabled={!editMode}
                  onChange={(e) => {
                    const value = formatNumber(e.target.value);
                    setValue('businessArea', Number(value), {
                      shouldDirty: true,
                    });
                  }}
                  onKeyDown={handleNumericKeyDown}
                  onBlur={() => {
                    trigger('businessArea');
                  }}
                />
              </div>
              <p>m²</p>
            </div>
          }
          col3={
            <div className="flex items-center gap-2">
              <Controller
                name="isRented"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    checked={field.value}
                    className="scale-125"
                    disabled={!editMode}
                    onChange={(e) => {
                      field.onChange(e.target.checked);
                    }}
                  />
                )}
              />
              <p>[09a] Đi thuê</p>
            </div>
          }
        />
        <FormRow
          col1={<p>[10] Số lượng lao động sử dụng thường xuyên:</p>}
          col2={
            <div className="flex items-center gap-2">
              <div className="w-[100px]">
                <FormInput
                  control={control}
                  errors={errors}
                  name="numberOfRegularEmployees"
                  disabled={!editMode}
                  onChange={(e) => {
                    const value = formatNumber(e.target.value);
                    setValue('numberOfRegularEmployees', Number(value), {
                      shouldDirty: true,
                    });
                  }}
                  onKeyDown={handleNumericKeyDown}
                  onBlur={() => {
                    trigger('numberOfRegularEmployees');
                  }}
                />
              </div>
              <span>Người</span>
            </div>
          }
        />
        <FormRow
          col1={<p>[11] Thời gian hoạt động trong ngày từ</p>}
          col2={
            <div className="flex items-center gap-2">
              <div className="w-[100px]">
                <Controller
                  name="dailyOperatingTimeFrom"
                  control={control}
                  render={({ field }) => (
                    <TimePicker
                      {...field}
                      format="HH:mm"
                      showSecond={false}
                      allowClear={false}
                      onChange={(time) => {
                        const formatted = time ? time.format('HH:mm') : '';
                        field.onChange(formatted);
                      }}
                      inputReadOnly
                      disabled={!editMode}
                      value={field.value ? dayjs(field.value, 'HH:mm') : null}
                    />
                  )}
                />
              </div>
              <p>giờ đến</p>
              <div className="w-[100px]">
                <Controller
                  name="dailyOperatingTimeTo"
                  control={control}
                  render={({ field }) => (
                    <TimePicker
                      {...field}
                      format="HH:mm"
                      showSecond={false}
                      allowClear={false}
                      inputReadOnly
                      onChange={(time) => {
                        const formatted = time ? time.format('HH:mm') : '';
                        field.onChange(formatted);
                      }}
                      disabled={!editMode}
                      value={field.value ? dayjs(field.value, 'HH:mm') : null}
                    />
                  )}
                />
              </div>
              <p>giờ</p>
            </div>
          }
        />
        <FormRow
          col1={<Label text="[12] Địa chỉ kinh doanh" required />}
          col2={<p>{businessAddress || ''}</p>}
          col3={
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Controller
                  name="isOperatingAtBorderMarket"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      checked={field.value}
                      className="scale-125"
                      onChange={(e) => {
                        field.onChange(e.target.checked);
                      }}
                      disabled={!editMode}
                    />
                  )}
                />
                <p>[12e] Kinh doanh tại chợ biên giới</p>
              </div>
              <div className="flex items-center gap-2">
                <Controller
                  name="hasChangedBusinessAddress"
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      checked={field.value}
                      className="scale-125"
                      onChange={(e) => {
                        if (e.target.checked) {
                          hasChangedBusinessAddress();
                        }
                        field.onChange(e.target.checked);
                      }}
                      disabled={!editMode}
                    />
                  )}
                />
                <PopoverMessage
                  visible={checkAddress()}
                  content={'Địa chỉ kinh doanh là bắt buộc'}
                >
                  <p className={`${checkAddress() ? 'text-red-600' : ''}`}>
                    [12a] Thay đổi địa chỉ kinh doanh
                  </p>
                </PopoverMessage>
              </div>
            </div>
          }
        />
        <FormRow
          col1={<p>[13] Địa chỉ cư trú:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="residentialAddress"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[13a] Số nhà, đường phố/xóm/ấp/thôn:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="storeStreet"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[13b] Phường/Xã/Thị trấn:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="storeWard"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[13c] Quận/Huyện/Thị xã/ Thành phố thuộc tính:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="storeDistrict"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<Label text="[13d] Tỉnh/ Thành phố:" />}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="storeProvince"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<Label text="[14] Điện thoại:" required />}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="phoneNumber"
                disabled={!editMode}
                onChange={(e) => {
                  const value = formatNumber(e.target.value);
                  setValue('phoneNumber', value, {
                    shouldDirty: true,
                  });
                }}
                onKeyDown={handleNumericKeyDown}
                onBlur={() => {
                  trigger('phoneNumber');
                }}
              />
            </div>
          }
        />
        <FormRow
          col1={<Label text="[15] Fax:" />}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="faxNumber"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<Label text="[16] Email:" />}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="email"
                showTextError={false}
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[17] Văn bản ủy quyền khai thuế (nếu có):</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="taxAuthorizationDocument"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={
            <p>
              [18] Trường hợp cá nhân kinh doanh chưa đăng ký thuế thì khai thêm
              các thông tin sau:
            </p>
          }
          col2={
            <div className="flex items-center gap-2">
              <Controller
                name="isIndividualNotRegisteredForTax"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    checked={field.value}
                    className="scale-125"
                    onChange={(e) => {
                      isIndividualNotRegisteredForTax(e.target.checked);
                      field.onChange(e.target.checked);
                    }}
                    disabled={!editMode}
                  />
                )}
              />
              <PopoverMessage
                visible={isTaxRegistration && hasTaxRegistrationError}
                content={'Vui lòng nhập các thông tin bắt buộc'}
              >
                <p
                  className={`${isTaxRegistration && hasTaxRegistrationError ? 'text-red-600' : ''}`}
                >
                  Là cá nhân kinh doanh chưa đăng ký thuế
                </p>
              </PopoverMessage>
            </div>
          }
          col3={
            <div className="flex items-center gap-2">
              <Controller
                name="isIndividualWithoutIdInVietnam"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    className="scale-125"
                    checked={field.value}
                    onChange={(e) => {
                      isIndividualWithoutIdInVietnam(e.target.checked);
                      field.onChange(e.target.checked);
                    }}
                    disabled={!editMode}
                  />
                )}
              />
              <PopoverMessage
                visible={isTaxRegistrationNoId && hasTaxRegistrationNoIdError}
                content={'Vui lòng nhập các thông tin bắt buộc'}
              >
                <p
                  className={`${isTaxRegistrationNoId && hasTaxRegistrationNoIdError ? 'text-red-600' : ''}`}
                >
                  Là cá nhân kinh doanh thuộc đối tượng không có CMND/CCCD tại
                  Việt Nam
                </p>
              </PopoverMessage>
            </div>
          }
        />
        <FormRow
          col1={<p>[19] Tên đại lý thuế (nếu có):</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="taxAgentName"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[20] Mã số thuế:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="taxCodeIfNotAvailable"
                onChange={(e) => {
                  const value = formatTaxCode(e.target.value);
                  setValue('taxCodeIfNotAvailable', value, {
                    shouldDirty: true,
                  });
                }}
                onKeyDown={handleNumericKeyDown}
                onBlur={() => {
                  trigger('taxCodeIfNotAvailable');
                }}
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[21] Hợp đồng đại lý thuế:</p>}
          col2={
            <div className="w-[80%] flex items-center gap-4 ">
              <div className="flex items-center gap-2 flex-1">
                <p>Số:</p>
                <FormInput
                  control={control}
                  errors={errors}
                  name="taxAgentContractNumber"
                  disabled={!editMode}
                  onChange={(e) => {
                    const value = formatNumber(e.target.value);
                    setValue('taxAgentContractNumber', value, {
                      shouldDirty: true,
                    });
                  }}
                  onKeyDown={handleNumericKeyDown}
                  onBlur={() => {
                    trigger('taxAgentContractNumber');
                  }}
                />
              </div>
              <div className="flex items-center gap-2 flex-1">
                <p>Ngày:</p>
                <FormDate
                  control={control}
                  errors={errors}
                  name="taxAgentContractDate"
                  format="DD/MM/YYYY"
                  allowClear={true}
                  disabled={!editMode}
                />
              </div>
            </div>
          }
        />
        <FormRow
          col1={<p>[22] Tên của tổ chức khai thay (nếu có):</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="nameOfRepresentativeOrganization"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[23] Mã số thuế:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="taxCodeOfRepresentativeOrganization"
                disabled={!editMode}
                onChange={(e) => {
                  const value = formatTaxCode(e.target.value);
                  setValue('taxCodeOfRepresentativeOrganization', value, {
                    shouldDirty: true,
                  });
                }}
                onKeyDown={handleNumericKeyDown}
                onBlur={() => {
                  trigger('taxCodeOfRepresentativeOrganization');
                }}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[24] Địa chỉ:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="addressOfRepresentativeOrganization"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[25] Điện thoại:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="phoneOfRepresentativeOrganization"
                disabled={!editMode}
                onChange={(e) => {
                  const value = formatNumber(e.target.value);
                  setValue('phoneOfRepresentativeOrganization', value, {
                    shouldDirty: true,
                  });
                }}
                onKeyDown={handleNumericKeyDown}
                onBlur={() => {
                  trigger('phoneOfRepresentativeOrganization');
                }}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[26] Fax:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="faxOfRepresentativeOrganization"
                disabled={!editMode}
              />
            </div>
          }
        />
        <FormRow
          col1={<p>[27] Email:</p>}
          col2={
            <div className="w-[80%]">
              <FormInput
                control={control}
                errors={errors}
                name="emailOfRepresentativeOrganization"
                showTextError={false}
                disabled={!editMode}
              />
            </div>
          }
        />
      </div>
    </>
  );
};

export default FormBody;
