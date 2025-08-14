import React from 'react';
import CustomModal from 'src/components/core/Modal';
import { useWatch, type Control, type FieldErrors } from 'react-hook-form';
import type { TaxDeclarationPayload } from 'src/validate/taxDeclarationScheme';
import FormInput from 'src/components/form/FormInput';
import { Col, Row } from 'antd';
interface TaxRegistrationModalProps {
  onClose: () => void;
  onConfirm: (text: string) => void;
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

const BusinessAddressModal: React.FC<TaxRegistrationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  control,
  errors,
}) => {
  const businessStreet = useWatch({ control, name: 'businessStreet' });
  const businessWard = useWatch({ control, name: 'businessWard' });
  const businessDistrict = useWatch({ control, name: 'businessDistrict' });
  const businessProvince = useWatch({ control, name: 'businessProvince' });

  return (
    <CustomModal
      confirmLabel="Lưu thông tin"
      cancelLabel="Hủy"
      isOpen={isOpen}
      title={'Thay đổi thông tin địa chỉ kinh doanh'}
      onClose={onClose}
      onConfirm={() => {
        if (
          businessStreet &&
          businessWard &&
          businessDistrict &&
          businessProvince
        ) {
          onConfirm(
            `${businessStreet?.trim()}, ${businessWard?.trim()}, ${businessDistrict?.trim()}, ${businessProvince?.trim()}`
          );
        } else {
          onConfirm('');
        }
      }}
      loading={false}
      width={800}
      textColorIcon="#005FAB"
    >
      <div className="w-full h-full max-h-[50vh] space-y-2 py-4">
        <Row gutter={16}>
          <Col className="flex items-center" span={12}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[12b] Số nhà, đường phố/xóm/ấp/thôn:" required />
            </div>
          </Col>
          <Col className="flex items-center" span={12}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="businessStreet"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={12}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[12c] Phường/Xã/Thị trấn:" required />
            </div>
          </Col>
          <Col className="flex items-center" span={12}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="businessWard"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={12}>
            <div className="flex gap-2 items-center w-full">
              <Label
                text="[12d] Quận/Huyện/Thị xã/ Thành phố thuộc tỉnh:"
                required
              />
            </div>
          </Col>
          <Col className="flex items-center" span={12}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="businessDistrict"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col className="flex items-center" span={12}>
            <div className="flex gap-2 items-center w-full">
              <Label text="[12đ] Tỉnh/Thành phố:" required />
            </div>
          </Col>
          <Col className="flex items-center" span={12}>
            <div className="flex gap-2 items-center w-full">
              <FormInput
                control={control}
                errors={errors}
                name="businessProvince"
                showTextError={false}
              />
            </div>
          </Col>
        </Row>
      </div>
    </CustomModal>
  );
};
export default BusinessAddressModal;
