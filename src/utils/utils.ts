import axios, { AxiosError, HttpStatusCode } from 'axios';
import dayjs from 'dayjs';
import type { ErrorResponse } from 'src/types/utils.type';

export function isAxiosError<T>(error: unknown): error is AxiosError<T> {
  return axios.isAxiosError(error);
}

export function isAxiosUnprocessableEntityError<FormError>(
  error: unknown
): error is AxiosError<FormError> {
  return (
    isAxiosError(error) &&
    error.response?.status === HttpStatusCode.UnprocessableEntity
  );
}

export function isAxiosUnauthorizedError<UnauthorizedError>(
  error: unknown
): error is AxiosError<UnauthorizedError> {
  return (
    isAxiosError(error) &&
    error.response?.status === HttpStatusCode.Unauthorized
  );
}

export function isAxiosExpiredTokenError<UnauthorizedError>(
  error: unknown
): error is AxiosError<UnauthorizedError> {
  return (
    isAxiosUnauthorizedError<ErrorResponse<{ name: string; message: string }>>(
      error
    ) && error.response?.data?.data?.name === 'EXPIRED_TOKEN'
  );
}

export const formatDate = (
  date: string | null | undefined,
  withTime?: boolean
) => {
  if (!date) return '';
  let format = 'DD/MM/YYYY';
  if (withTime) format += ' HH:mm:ss';
  return dayjs(date).format(format);
};

// format tiền
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('vi-VN').format(value);
};

export const exportXML = (xmlString: string, fileName: string) => {
  const blob = new Blob([xmlString], { type: 'application/xml;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const formatTaxCode = (raw: string) => {
  const digits = raw.replace(/\D/g, '');
  return digits.length > 10
    ? `${digits.slice(0, 10)}-${digits.slice(10, 13)}`
    : digits;
};

export const formatNumber = (raw: string) => {
  return raw.replace(/\D/g, '');
};

export const handleNumericKeyDown = (e: React.KeyboardEvent) => {
  const allowedKeys = [
    'Backspace',
    'Delete',
    'Tab',
    'Enter',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
  ];

  if (!allowedKeys.includes(e.key) && !/^[0-9]$/.test(e.key)) {
    e.preventDefault();
  }
};
