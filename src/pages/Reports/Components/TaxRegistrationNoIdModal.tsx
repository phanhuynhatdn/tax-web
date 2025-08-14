import React from 'react';
import CustomModal from 'src/components/core/Modal';
import type {
  Control,
  FieldErrors,
  UseFormSetValue,
  UseFormTrigger,
} from 'react-hook-form';
import type { TaxDeclarationPayload } from 'src/validate/taxDeclarationScheme';
import FormInput from 'src/components/form/FormInput';
import { Col, Row } from 'antd';
import FormDate from 'src/components/form/FormDate';
import { formatNumber, handleNumericKeyDown } from 'src/utils/utils';
interface TaxRegistrationModalProps {
  onClose: () => void;
  onConfirm: () => void;
  isOpen: boolean;
  loading?: boolean;
  control: Control<TaxDeclarationPayload>;
  errors: FieldErrors<TaxDeclarationPayload>;
  setValue: UseFormSetValue<TaxDeclarationPayload>;
  trigger: UseFormTrigger<TaxDeclarationPayload>;
}

type LabelProps = {
  text: string;
  required?: boolean;
};

const Label: React.FC<LabelProps> = ({ text, required }) => (
  <p className="text-nowrap">
    {text}
    {required && <span style={{ color: 'red' }}> *</span>}
  </p>
);

const TaxRegistrationNoIdModal: React.FC<TaxRegistrationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  control,
  errors,
  setValue,
  trigger,
}) => {
  return (
    <CustomModal
      confirmLabel="Lưu thông tin"
      cancelLabel="Hủy"
      isOpen={isOpen}
      title={
        'Trường hợp cá nhân kinh doanh thuộc đối tượng không có CMND/CCCD tại Việt Nam thì kê khai thông tin tại một trong các thông tin sau:'
      }
      onClose={onClose}
      onConfirm={onConfirm}
      loading={false}
      width={1100}
      textColorIcon="#005FAB"
    >
      <div className="w-full h-full max-h-[60vh] space-y-2 overflow-y-scroll overflow-x-hidden py-4">
        <Row gutter={16}>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18d] Số hộ chiếu:" required />
              <FormInput
                control={control}
                errors={errors}
                name="passportNumber"
                showTextError={false}
                onChange={(e) => {
                  const value = formatNumber(e.target.value);
                  setValue('passportNumber', value, {
                    shouldDirty: true,
                  });
                }}
                onKeyDown={handleNumericKeyDown}
                onBlur={() => {
                  trigger('passportNumber');
                }}
              />
            </div>
          </Col>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18d.1] Ngày cấp:" required />
              <FormDate
                control={control}
                errors={errors}
                name="passportIssuedDate"
                placeholder="Chọn ngày"
                format="DD/MM/YYYY"
                allowClear={true}
                showTextError={false}
              />
            </div>
          </Col>
          <Col className="flex items-center " span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18d.2] Nơi cấp:" required />
              <FormInput
                control={control}
                errors={errors}
                name="passportIssuedBy"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={24}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18đ] Số giấy thông hành (đối với thương nhân nước ngoài):" />
              <div className="w-[200px]">
                <FormInput
                  control={control}
                  errors={errors}
                  name="travelDocumentNumber"
                />
              </div>
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18đ.1] Ngày cấp:" />
              <FormDate
                control={control}
                errors={errors}
                name="travelDocumentIssuedDate"
                placeholder="Chọn ngày"
                format="DD/MM/YYYY"
                allowClear={true}
              />
            </div>
          </Col>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18đ.2] Nơi cấp:" />
              <FormInput
                control={control}
                errors={errors}
                name="travelDocumentIssuedBy"
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={24}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18e] Số CMND biên giới (đối với thương nhân nước ngoài):" />
              <div className="w-[200px]">
                <FormInput
                  control={control}
                  errors={errors}
                  name="borderIdNumber"
                />
              </div>
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18e.1] Ngày cấp:" />
              <FormDate
                control={control}
                errors={errors}
                name="borderIdIssuedDate"
                placeholder="Chọn ngày"
                format="DD/MM/YYYY"
                allowClear={true}
              />
            </div>
          </Col>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18e.2] Nơi cấp:" />
              <FormInput
                control={control}
                errors={errors}
                name="borderIdIssuedBy"
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={10}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18f] Số Giấy tờ chứng thực cá nhân khác:" />
              <FormInput
                control={control}
                errors={errors}
                name="otherIdNumber"
              />
            </div>
          </Col>
          <Col className="flex items-center" span={7}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18f.1] Ngày cấp:" />
              <FormDate
                control={control}
                errors={errors}
                name="otherIdIssuedDate"
                placeholder="Chọn ngày"
                format="DD/MM/YYYY"
                allowClear={true}
              />
            </div>
          </Col>
          <Col className="flex items-center " span={7}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18f.2] Nơi cấp:" />
              <FormInput
                control={control}
                errors={errors}
                name="otherIdIssuedBy"
              />
            </div>
          </Col>
        </Row>
        <div className="text-sm font-semibold mt-4">
          [18g] Nơi đăng ký thường trú:
        </div>
        <Row gutter={16}>
          <Col className="flex items-center" span={10}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18g.1] Số nhà, đường phố/xóm/ấp/thôn:" required />
            </div>
          </Col>
          <Col className="flex items-center" span={14}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="permanentStreet"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={10}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18g.2] Phường/Xã/ Thị trấn*:" required />
            </div>
          </Col>
          <Col className="flex items-center" span={14}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="permanentWard"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={10}>
            <div className="flex gap-2 items-center w-full">
              <Label
                text="[18g.3] Quận/Huyện/Thị xã/Thành phố thuộc tỉnh:"
                required
              />
            </div>
          </Col>
          <Col className="flex items-center" span={14}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="permanentCity"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={10}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18g.4] Tỉnh/Thành phố:" required />
            </div>
          </Col>
          <Col className="flex items-center" span={14}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="permanentProvince"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <div className="text-sm font-semibold mt-4">[18h] Chỗ ở hiện tại:</div>
        <Row gutter={16}>
          <Col className="flex items-center" span={10}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18h.1] Số nhà, đường phố/xóm/ấp/thôn:" required />
            </div>
          </Col>
          <Col className="flex items-center" span={14}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="currentStreet"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={10}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18h.2] Phường/xã/Thị trấn:" required />
            </div>
          </Col>
          <Col className="flex items-center" span={14}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="currentWard"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={10}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18h.3] Thị xã/Thành phố thuộc tỉnh:" required />
            </div>
          </Col>
          <Col className="flex items-center" span={14}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="currentDistrict"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={10}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18h.4] Tỉnh/Thành phố:" required />
            </div>
          </Col>
          <Col className="flex items-center" span={14}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="currentProvince"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={10}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18i] Giấy chứng nhận đăng ký hộ kinh doanh (nếu có):  Số:" />
            </div>
          </Col>
          <Col className="flex items-center" span={14}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="businessRegistrationNumber"
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18i.1] Ngày cấp:" />
              <FormDate
                control={control}
                errors={errors}
                name="businessRegistrationDate"
                placeholder="Chọn ngày"
                format="DD/MM/YYYY"
                allowClear={true}
              />
            </div>
          </Col>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18i.2] Cơ quan cấp:" />
              <FormInput
                control={control}
                errors={errors}
                name="businessRegistrationAgency"
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={12}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18k] Vốn kinh doanh (đồng): " />
              <FormInput
                control={control}
                errors={errors}
                name="businessCapital"
                onChange={(e) => {
                  const value = formatNumber(e.target.value);
                  setValue('businessCapital', Number(value), {
                    shouldDirty: true,
                  });
                }}
                onKeyDown={handleNumericKeyDown}
                onBlur={() => {
                  trigger('businessCapital');
                }}
              />
            </div>
          </Col>
        </Row>
      </div>
    </CustomModal>
  );
};
export default TaxRegistrationNoIdModal;
