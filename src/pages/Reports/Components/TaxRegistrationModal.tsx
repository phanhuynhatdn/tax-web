import React from 'react';
import CustomModal from 'src/components/core/Modal';
import type { Control, FieldErrors } from 'react-hook-form';
import type { TaxDeclarationPayload } from 'src/validate/taxDeclarationScheme';
import FormInput from 'src/components/form/FormInput';
import { Col, Row } from 'antd';
import FormDate from 'src/components/form/FormDate';
interface TaxRegistrationModalProps {
  onClose: () => void;
  onConfirm: () => void;
  isOpen: boolean;
  loading?: boolean;
  control: Control<TaxDeclarationPayload>;
  errors: FieldErrors<TaxDeclarationPayload>;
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

const TaxRegistrationModal: React.FC<TaxRegistrationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  control,
  errors,
}) => {
  return (
    <CustomModal
      confirmLabel="Lưu thông tin"
      cancelLabel="Hủy"
      isOpen={isOpen}
      title={'Thông tin cá nhân kinh doanh đăng ký thuế'}
      onClose={onClose}
      onConfirm={onConfirm}
      loading={false}
      width={1100}
      textColorIcon="#005FAB"
    >
      <div className="w-full h-full max-h-[60vh] space-y-2 py-4">
        <Row gutter={16}>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18a] Ngày sinh:" required />
              <FormDate
                control={control}
                errors={errors}
                name="dateOfBirth"
                placeholder="Chọn ngày"
                format="DD/MM/YYYY"
                allowClear={true}
                showTextError={false}
              />
            </div>
          </Col>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18b] Quốc tịch:" required />
              <FormInput
                control={control}
                errors={errors}
                name="nationality"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18c] Số CMND/CCCD:" required />
              <FormInput
                control={control}
                errors={errors}
                name="idNumber"
                showTextError={false}
              />
            </div>
          </Col>
          <Col className="flex items-center" span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18c.1] Ngày cấp:" required />
              <FormDate
                control={control}
                errors={errors}
                name="idIssuedDate"
                placeholder="Chọn ngày"
                format="DD/MM/YYYY"
                allowClear={true}
                showTextError={false}
              />
            </div>
          </Col>
          <Col className="flex items-center " span={8}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[18c.2] Nơi cấp:" required />
              <FormInput
                control={control}
                errors={errors}
                name="idIssuedBy"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
      </div>
    </CustomModal>
  );
};
export default TaxRegistrationModal;
