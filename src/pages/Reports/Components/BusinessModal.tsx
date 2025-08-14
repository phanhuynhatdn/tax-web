import { Table, type TableColumnsType } from 'antd';
import React, { useEffect, useState } from 'react';
import CustomModal from 'src/components/core/Modal';
import SearchInput from 'src/components/core/Search';
import useTaxDeclaration from 'src/store/useTaxDeclaration';
import type { Filter } from 'src/store/useTaxDeclaration';
import type { Business } from 'src/types/tax.type';

interface BusinessModalProps {
  onClose: () => void;
  onConfirm: (data: {
    selectedRowKeys: React.Key[];
    selectedRow: Business[];
  }) => void;
  isOpen: boolean;
  loading?: boolean;
}

const PAGE_SIZE = 5;

const BusinessModal: React.FC<BusinessModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const { fetchBusiness, business, businessLoading, total } =
    useTaxDeclaration();
  const [filters, setFilters] = useState<Filter>({
    search: undefined,
    limit: PAGE_SIZE,
    page: 1,
  });

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [selectedRows, setSelectedRows] = useState<Business[]>([]);

  const handleFetch = () => {
    fetchBusiness(filters);
  };

  useEffect(() => {
    if (!isOpen) return;

    if (!business.length || filters) {
      handleFetch();
    }
  }, [isOpen, business.length, filters]);

  useEffect(() => {
    if (isOpen) {
      setSelectedRowKeys([]);
      setSelectedRows([]);
    }
  }, [isOpen]);

  const handleRowSelectionChange = (
    newSelectedRowKeys: React.Key[],
    newSelectedRows: Business[]
  ) => {
    // Merge new selections with existing ones, avoiding duplicates
    const currentPageIds = newSelectedRows.map((item) => item.id);
    const prevRowsOtherPages = selectedRows.filter(
      (item) => !currentPageIds.includes(item.id)
    );

    const mergedKeys = [
      ...new Set([...selectedRowKeys, ...newSelectedRowKeys]),
    ];
    const mergedRows = [...prevRowsOtherPages, ...newSelectedRows];

    setSelectedRowKeys(mergedKeys);
    setSelectedRows(mergedRows);
  };

  const columns: TableColumnsType<Business> = [
    { title: 'Mã ngành nghề kinh doanh', dataIndex: 'businessCode' },
    {
      title: 'Tên ngành nghề kinh doanh',
      dataIndex: 'businessName',
      width: 700,
    },
  ];

  return (
    <CustomModal
      confirmLabel="Lưu thông tin"
      cancelLabel="Hủy"
      isOpen={isOpen}
      title={'Ngành nghề kinh doanh'}
      onClose={onClose}
      onConfirm={() =>
        onConfirm({ selectedRowKeys, selectedRow: selectedRows })
      }
      loading={false}
      width={1000}
      textColorIcon="#005FAB"
    >
      <div className="w-full h-full space-y-2 py-4">
        <div className="flex items-center justify-between">
          <div>
            {!!selectedRowKeys?.length && (
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>Đã chọn {selectedRowKeys?.length} dòng</span>
                <button
                  onClick={() => {
                    setSelectedRowKeys([]);
                    setSelectedRows([]);
                  }}
                  className="text-primary"
                >
                  Bỏ chọn
                </button>
              </div>
            )}
          </div>
          <SearchInput
            defaultValue={filters.search}
            onSearch={(value) => {
              setFilters((prev) => ({ ...prev, search: value, page: 1 }));
            }}
            placeholder="Tìm kiếm ngành nghề"
            className="max-w-96 flex-1"
          />
        </div>
        <Table<Business>
          rowKey="id"
          columns={columns}
          loading={businessLoading}
          dataSource={business}
          pagination={{
            total: total,
            pageSize: filters.limit,
            current: filters.page,
            showSizeChanger: false,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} của ${total} mục`,
            pageSizeOptions: ['10', '20', '50', '100'],
            onChange: (page) => setFilters((prev) => ({ ...prev, page })),
          }}
          rowSelection={{
            selectedRowKeys,
            onChange: handleRowSelectionChange,
            type: 'checkbox',
          }}
          scroll={{ x: 'max-content' }}
        />
      </div>
    </CustomModal>
  );
};

export default BusinessModal;
