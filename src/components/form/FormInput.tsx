import type { JSX, ReactElement } from 'react';
import type {
  Control,
  FieldValues,
  Path,
  FieldErrors,
  ControllerRenderProps,
} from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { EyeTwoTone, EyeInvisibleOutlined } from '@ant-design/icons';
import type { InputProps, TextAreaProps } from 'antd/lib/input';
import BaseInput from '../core/Input';

interface FormInputProps<T extends FieldValues>
  extends Omit<InputProps & TextAreaProps, 'name' | 'type'> {
  control: Control<T>;
  name: Path<T>;
  type?: 'text' | 'password' | 'number' | 'textarea';
  rows?: number;
  errors?: FieldErrors<T>;
  size?: 'large' | 'middle' | 'small';
  showTextError?: boolean;
}
const FormInput = <T extends FieldValues>({
  control,
  name,
  type = 'text',
  rows,
  errors,
  size = 'middle',
  showTextError = true,
  ...props
}: FormInputProps<T>): JSX.Element => {
  const computedStatus = errors?.[name] ? 'error' : '';

  const components: Record<
    string,
    (field: ControllerRenderProps<T, Path<T>>) => ReactElement
  > = {
    text: (field) => (
      <BaseInput {...field} {...props} size={size} status={computedStatus} />
    ),
    password: (field) => (
      <BaseInput.Password
        {...field}
        {...props}
        iconRender={(visible: boolean) =>
          visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
        }
        size={size}
        status={computedStatus}
      />
    ),
    number: (field) => (
      <BaseInput
        {...field}
        {...props}
        type="number"
        size={size}
        status={computedStatus}
      />
    ),
    textarea: (field) => (
      <BaseInput.TextArea
        {...field}
        {...props}
        rows={rows || 4}
        size={size}
        status={computedStatus}
      />
    ),
  };

  return (
    <div className="w-full">
      <Controller
        name={name}
        control={control}
        render={({ field }) => components[type](field)}
      />
      {showTextError && (
        <>
          {(errors?.[name]?.message || errors?.message) && (
            <p className="text-red-500 text-sm ml-[7px] h-6">
              {String(errors?.[name]?.message || errors?.message || ' ')}
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default FormInput;
