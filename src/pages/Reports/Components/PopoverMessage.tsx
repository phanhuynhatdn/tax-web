import { Popover } from 'antd';
import React, { type ReactNode } from 'react';
import { MdOutlineErrorOutline } from 'react-icons/md';

interface PopoverMessageProps {
  visible: boolean;
  content?: ReactNode;
  children: ReactNode;
}

const PopoverMessage: React.FC<PopoverMessageProps> = ({
  visible,
  content,
  children,
}) => {
  return visible ? (
    <Popover
      content={
        <div className="flex items-center gap-2">
          <MdOutlineErrorOutline size={20} className="text-red-600" />
          <p>{content} </p>
        </div>
      }
    >
      {children}
    </Popover>
  ) : (
    <>{children}</>
  );
};

export default PopoverMessage;
