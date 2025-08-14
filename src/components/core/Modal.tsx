import React from 'react';
import { Modal } from 'antd';
import { twMerge } from 'tailwind-merge';
import BaseButton from './Button';

interface CustomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string | React.ReactNode;
  children?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  icon?: React.ReactNode;
  bgColorIcon?: string;
  textColorIcon?: string;
  width?: number;
  type?: 'primary' | 'default' | 'danger' | 'remade' | undefined;
  buttonClassName?: string;
  showCancel?: boolean;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  button?: React.ReactNode;
  buttonPosition?: 'left' | 'center' | 'right' | undefined;
}

const CustomModal: React.FC<CustomModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  children,
  confirmLabel = 'Xác nhận',
  cancelLabel = 'Đóng',
  icon,
  bgColorIcon = '#ffffff',
  textColorIcon = '#000000',
  width = 510,
  type = 'primary',
  showCancel = true,
  disabled = false,
  loading,
  className = '',
  buttonClassName = '',
  button,
  buttonPosition = 'right',
}) => {
  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      width={width}
      footer={
        <div
          className={`flex align-center ${buttonPosition === 'right' ? 'justify-end' : buttonPosition === 'center' ? 'justify-center' : buttonPosition === 'left' ? 'justify-start' : ''} gap-2`}
        >
          {button}
          {showCancel && (
            <BaseButton
              key="cancel"
              onClick={onClose}
              variant="outlined"
              className="text-sm font-semibold text-gray-700 hover:text-primary"
            >
              {cancelLabel}
            </BaseButton>
          )}
          <BaseButton
            key="confirm"
            className={twMerge(
              `text-sm font-semibold`,
              buttonClassName
                ? buttonClassName
                : type === 'remade'
                  ? 'bg-[#F89734] hover:!bg-[#F89734]/80'
                  : 'bg-primary'
            )}
            {...(type !== 'remade' && { color: type })}
            onClick={onConfirm}
            loading={loading}
            disabled={disabled}
          >
            {confirmLabel}
          </BaseButton>
        </div>
      }
      // centered={true}
      title={
        <div
          className={`flex items-center ${title ? 'justify-between' : 'justify-center'} gap-2`}
        >
          <span className="text-sm font-bold">{title}</span>
          <div
            className={`flex p-3 rounded-full text-2xl`}
            style={{ backgroundColor: bgColorIcon, color: textColorIcon }}
          >
            {icon}
          </div>
        </div>
      }
    >
      <div className={`flex items-center justify-center ${className}`}>
        {children}
      </div>
    </Modal>
  );
};

export default CustomModal;
