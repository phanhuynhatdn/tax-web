import { Spin } from 'antd';
import React, { type ReactNode } from 'react';

type OverlayLoaderProps = {
  spinning: boolean;
  children: ReactNode;
  text?: string;
  className?: string;
};

const OverlayLoader: React.FC<OverlayLoaderProps> = ({
  spinning,
  children,
  text = 'Đang tải dữ liệu...',
  className,
}) => {
  return (
    <div className={`relative w-full h-full ${className ?? ''}`}>
      {spinning && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-25 z-50">
          <div className="flex flex-col space-y-4">
            <Spin size="large" tip="Đang tải dữ liệu..." />
            <span className="text-gray-600">{text}</span>
          </div>
        </div>
      )}
      <div className={spinning ? 'opacity-50 pointer-events-none' : ''}>
        {children}
      </div>
    </div>
  );
};

export default OverlayLoader;
