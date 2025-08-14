import React from 'react';
import { Space } from 'antd';
import BaseButton from 'src/components/core/Button';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';

interface TableActionProps {
  onAddNew: () => void;
  onDelete: () => void;
  selectedRowKeys: React.Key[];
  onCancel: () => void;
}

const TableAction: React.FC<TableActionProps> = ({
  selectedRowKeys,
  onAddNew,
  onDelete,
  onCancel,
}) => {
  return (
    <div className="flex items-center justify-between">
      <div>
        {!!selectedRowKeys?.length && (
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>Đã chọn {selectedRowKeys?.length} dòng</span>
            <button onClick={onCancel} className="text-primary">
              Bỏ chọn
            </button>
          </div>
        )}
      </div>
      <Space>
        <BaseButton icon={<PlusOutlined />} onClick={onAddNew}>
          Tạo mới
        </BaseButton>
        <BaseButton
          icon={<DeleteOutlined />}
          disabled={selectedRowKeys.length === 0}
          color="danger"
          onClick={onDelete}
        >
          Xóa báo cáo
        </BaseButton>
      </Space>
    </div>
  );
};

export default TableAction;
