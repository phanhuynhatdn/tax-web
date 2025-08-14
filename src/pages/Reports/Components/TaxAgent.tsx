import React from 'react';
import type { Control, FieldErrors } from 'react-hook-form';
import FormDate from 'src/components/form/FormDate';
import FormInput from 'src/components/form/FormInput';
import type { TaxDeclarationPayload } from 'src/validate/taxDeclarationScheme';

interface TaxAgentProps {
  control: Control<TaxDeclarationPayload>;
  errors: FieldErrors<TaxDeclarationPayload>;
  editMode: boolean;
}

const TaxAgent: React.FC<TaxAgentProps> = ({ control, errors, editMode }) => {
  return (
    <div className="bg-white p-4 rounded-md shadow-sm">
      <span className="block mb-2 font-semibold">Nhân viên đại lý thuế</span>
      <div className="space-y-4">
        <div className="flex items-center gap-24 flex-wrap">
          <div className="flex items-center gap-2 flex-1">
            <span className="whitespace-nowrap font-semibold min-w-[165px]">
              Họ và tên
            </span>
            <FormInput
              control={control}
              errors={errors}
              name="taxPersonName"
              disabled={!editMode}
            />
          </div>
          <div className="flex items-center gap-2 flex-1">
            <span className="whitespace-nowrap font-semibold min-w-[120px]">
              Ngày ký
            </span>
            <FormDate
              control={control}
              errors={errors}
              name="signDate"
              format="DD/MM/YYYY"
              allowClear={true}
              disabled={!editMode}
            />
          </div>
        </div>
        <div className="flex items-center gap-24 flex-wrap">
          <div className="flex items-center gap-2 flex-1">
            <span className="whitespace-nowrap font-semibold min-w-[165px]">
              Chứng chỉ hành nghề số
            </span>
            <FormInput
              control={control}
              errors={errors}
              name="license"
              disabled={!editMode}
            />
          </div>
          <div className="flex items-center gap-2 flex-1">
            <span className="whitespace-nowrap font-semibold min-w-[120px]">
              Người ký <span style={{ color: 'red' }}> *</span>
            </span>
            <FormInput
              control={control}
              errors={errors}
              name="taxPersonSign"
              showTextError={false}
              disabled={!editMode}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxAgent;
