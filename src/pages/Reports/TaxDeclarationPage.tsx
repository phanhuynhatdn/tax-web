import React, { useEffect, useState } from 'react';
import { Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTableConfig } from 'src/hooks/useTable';
import { useUrlQuery } from 'src/hooks/useUrlQuery';
import type { TableColumnsType } from 'antd/lib';
import DataTable from 'src/components/table/DataTable';
import TableAction from './Components/TableAction';
import SearchInput from 'src/components/core/Search';
import type { Tax } from 'src/types/tax.type';
import useTaxDeclaration, { type FilterTax } from 'src/store/useTaxDeclaration';
import ModalDelete from 'src/components/Modal/ModalDelete';
import { formatDate } from 'src/utils/utils';
import { usePeriodStore } from 'src/store/usePeriodStore';
import OverlayLoader from 'src/components/Loading/OverlayLoader';
const { Title } = Typography;

const TaxDeclarationPage: React.FC = () => {
  const { getQuery } = useUrlQuery();
  const domainStorage = localStorage.getItem('domain');
  const domain = getQuery('domain');
  const navigate = useNavigate();
  const {
    fetchTaxDeclaration,
    deleteTaxDeclaration,
    isLoading,
    total,
    taxesDeclaration,
    resetData,
    crawlDataForReport,
    crawlLoading,
    setCrawled,
    crawled,
  } = useTaxDeclaration();
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);
  const [filters, setFilters] = useState<FilterTax>({
    search: getQuery('search') || undefined,
    domain: domain || domainStorage || undefined,
  });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const { tableProps, resetToFirstPage } = useTableConfig<Tax, FilterTax>({
    data: taxesDeclaration,
    totalItems: total,
    isLoading,
    fetchData: fetchTaxDeclaration,
    filters,
    isFetch: crawled,
  });

  const { resetFilterBar } = usePeriodStore();
  const handleRowSelectionChange = async (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const handleCreateTaxDeclaration = () => {
    resetFilterBar();
    resetData();
    navigate(`/tax-declaration/create`);
  };

  useEffect(() => {
    if (crawled) return;

    if (domain && domain !== domainStorage) {
      crawlDataForReport(domain).finally(() => {
        localStorage.setItem('domain', domain);
        setCrawled(true);
      });
    }

    if (domainStorage) {
      crawlDataForReport(domainStorage).finally(() => {
        setCrawled(true);
      });
      return;
    }
  }, [domain, domainStorage, crawled]);

  const handleDeleteTaxDeclaration = async () => {
    try {
      await deleteTaxDeclaration(selectedRowKeys);
      await fetchTaxDeclaration(filters);
      setSelectedRowKeys([]);
    } catch (error) {
    } finally {
      setOpenModalDelete(false);
    }
  };

  const handleFiltersChange = (newFilters: FilterTax) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    resetToFirstPage();
  };

  const columns: TableColumnsType<Tax> = [
    { title: 'Tên tạo báo cáo', dataIndex: 'name' },
    { title: 'Người tạo báo cáo', dataIndex: 'createdBy' },
    {
      title: 'Thời gian tạo báo cáo',
      render: (value: Tax) => {
        return <div>{formatDate(value.createdAt, true)}</div>;
      },
    },
  ];

  return (
    <OverlayLoader
      spinning={crawlLoading}
      className="h-fit"
      text="Đang cập nhật dữ liệu"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Title level={4} className="!mb-0">
            Tờ khai thuế đối với hộ kinh doanh, cá nhân kinh doanh
          </Title>
          <SearchInput
            defaultValue={filters.search}
            onSearch={(value) => handleFiltersChange({ search: value })}
            placeholder="Nhập từ khóa cần tìm...."
            className="max-w-96 flex-1"
          />
        </div>
        <div className="bg-white p-4 rounded-md space-y-4">
          {domainStorage && (
            <TableAction
              selectedRowKeys={selectedRowKeys}
              onDelete={() => setOpenModalDelete(true)}
              onAddNew={handleCreateTaxDeclaration}
              onCancel={() => {
                setSelectedRowKeys([]);
              }}
            />
          )}
          <DataTable<Tax>
            rowKey="id"
            columns={columns}
            {...tableProps}
            rowSelectionEnabled
            rowSelectionType="checkbox"
            selectedRowKeys={selectedRowKeys}
            onSelectedRowsChange={(newSelectedRowKeys) => {
              handleRowSelectionChange(newSelectedRowKeys);
            }}
            onRow={(record) => {
              return {
                onClick: () => {
                  navigate(`/tax-declaration/${record?.id}`, {
                    state: {
                      name: record?.name,
                    },
                  });
                },
              };
            }}
            scroll={{ x: 'max-content' }}
          />
        </div>
        <ModalDelete
          isOpen={openModalDelete}
          onClose={() => setOpenModalDelete(false)}
          onConfirm={handleDeleteTaxDeclaration}
        >
          <h2>Bạn muốn xoá những tờ khai thuế này?</h2>
        </ModalDelete>
      </div>
    </OverlayLoader>
  );
};

export default TaxDeclarationPage;
