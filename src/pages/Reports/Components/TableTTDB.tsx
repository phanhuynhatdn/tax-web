import React, { useMemo, useState, useEffect } from 'react';
import { Divider, Table, Dropdown, Menu, Input, Select } from 'antd';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { v4 as uuidv4 } from 'uuid';
import { MdDeleteOutline, MdOutlinePlaylistAdd } from 'react-icons/md';
import { PiSealWarningBold } from 'react-icons/pi';
import type { ColumnsType, TableProps } from 'antd/es/table';
import type {
  SpecialTaxDeclarationsDetail,
  SpecialTaxProduct,
  SpecialTaxProductPayload,
} from 'src/types/tax.type';
import { taxSpecialUnits } from 'src/common/constant';

interface DataType {
  key: string;
  numerical_order: string;
  name: string;
  taxCode: string;
  unit: string;
  revenue: number;
  taxRate: string;
  total_tax: number;
}

export interface InitData extends SpecialTaxDeclarationsDetail {}

interface TableTTDBProps {
  specialTaxProducts: SpecialTaxProduct[];
  initData: InitData[];
  onDataCreate: (data: SpecialTaxProductPayload[]) => void;
  editMode: boolean;
}

const createEmptyRow = (index: number): DataType => ({
  key: uuidv4(),
  numerical_order: `${index + 1}`,
  name: '',
  taxCode: '',
  unit: '',
  revenue: 0,
  taxRate: '',
  total_tax: 0,
});

const TableTTDB: React.FC<TableTTDBProps> = ({
  specialTaxProducts,
  initData,
  onDataCreate,
  editMode,
}) => {
  const { control, setValue, getValues } = useForm<{ rows: DataType[] }>({
    defaultValues: {
      rows: [createEmptyRow(0)],
    },
  });
  const [refreshTable, setRefreshTable] = useState(false);

  const { fields, remove, update, insert } = useFieldArray({
    control,
    name: 'rows',
  });

  useEffect(() => {
    if (initData?.length) {
      const mapped = initData.map((item, index) => ({
        key: uuidv4(),
        numerical_order: `${index + 1}`,
        name: item.name,
        taxCode: item.code,
        unit: item.unit,
        revenue: item.revenue,
        taxRate: item.tax.toString(),
        total_tax: item.total,
      }));

      setValue('rows', mapped);
    }
  }, [initData, setValue]);

  const updateTotalTax = (index: number) => {
    const row = getValues(`rows.${index}`);
    const revenue = Number(row.revenue) || 0;
    const taxRate = parseFloat(row.taxRate || '0') || 0;
    const totalTax = (revenue * taxRate) / 100;
    setRefreshTable(true);
    setValue(`rows.${index}.total_tax`, totalTax, { shouldValidate: true });
  };

  const handleChangeName = (value: string, index: number) => {
    const selected = specialTaxProducts.find((item) => item.name === value);
    if (!selected) return;

    const row = getValues(`rows.${index}`);
    const revenue = Number(row.revenue) || 0;
    const taxRate = selected.taxRate;

    const unit = taxSpecialUnits.find((u) => u.value === selected.unit)
      ? selected.unit
      : '';

    const totalTax = (revenue * taxRate) / 100;

    update(index, {
      ...row,
      name: selected.name,
      taxCode: selected.taxCode,
      unit, // chỉ gán nếu hợp lệ
      taxRate: taxRate.toString(),
      total_tax: totalTax,
    });
    setValue(`rows.${index}.unit`, unit);
  };

  useEffect(() => {
    fields.forEach((_, i) => {
      setValue(`rows.${i}.numerical_order`, `${i + 1}`);
    });
  }, [fields, setValue]);

  useEffect(() => {
    const rows = getValues('rows');

    const formatted = rows
      .filter((row) => row.name)
      .map((row) => ({
        name: row.name,
        code: row.taxCode,
        unit: row.unit,
        revenue: Number(row.revenue) || 0,
        tax: parseFloat(row.taxRate || '0'),
        total: Number(row.total_tax) || 0,
      }));

    onDataCreate(formatted);
  }, [fields, refreshTable]);

  const columns: ColumnsType<DataType> = useMemo(
    () => [
      {
        title: (
          <div className="text-center">
            STT
            <Divider className="my-2" />
            <span className="text-xs text-gray-500">(1)</span>
          </div>
        ),
        dataIndex: 'numerical_order',
        key: 'numerical_order',
        align: 'center',
        render: (_, __, i) => i + 1,
      },
      {
        title: (
          <div className="text-center">
            Hàng hóa, dịch vụ chịu thuế TTĐB
            <Divider className="my-2" />
            <span className="text-xs text-gray-500">(2)</span>
          </div>
        ),
        dataIndex: 'name',
        key: 'name',
        width: 500,
        render: (_, __, index) => (
          <div className="w-[500px]">
            <Controller
              control={control}
              name={`rows.${index}.name`}
              render={({ field }) => (
                <Select
                  {...field}
                  style={{ width: '100%' }}
                  options={specialTaxProducts.map((item) => ({
                    label: item.name,
                    value: item.name,
                  }))}
                  onChange={(value) => {
                    field.onChange(value);
                    handleChangeName(value, index);
                  }}
                  showSearch
                  disabled={!editMode}
                />
              )}
            />
          </div>
        ),
      },
      {
        title: (
          <div className="text-center">
            Mã chi tiêu
            <Divider className="my-2" />
            <span className="text-xs text-gray-500">(3)</span>
          </div>
        ),
        dataIndex: 'taxCode',
        key: 'taxCode',
        align: 'center',
      },
      {
        title: (
          <div className="text-center">
            Đơn vị tính
            <Divider className="my-2" />
            <span className="text-xs text-gray-500">(4)</span>
          </div>
        ),
        dataIndex: 'unit',
        key: 'unit',
        align: 'center',
        render: (_, __, index) => (
          <Controller
            control={control}
            name={`rows.${index}.unit`}
            render={({ field }) => (
              <Select
                {...field}
                style={{ width: '100%' }}
                options={taxSpecialUnits}
                disabled={!editMode}
              />
            )}
          />
        ),
      },
      {
        title: (
          <div className="text-center">
            Doanh thu tính thuế TTĐB
            <Divider className="my-2" />
            <span className="text-xs text-gray-500">(5)</span>
          </div>
        ),
        dataIndex: 'revenue',
        key: 'revenue',
        align: 'right',
        render: (_, __, index) => (
          <Controller
            control={control}
            name={`rows.${index}.revenue`}
            render={({ field }) => (
              <Input
                {...field}
                value={
                  field.value ? Number(field.value).toLocaleString('vi-VN') : ''
                }
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^\d]/g, '');
                  field.onChange(cleaned ? Number(cleaned) : 0);
                }}
                onFocus={() => {
                  setRefreshTable(false);
                }}
                onBlur={() => updateTotalTax(index)}
                style={{ textAlign: 'right' }}
                disabled={!editMode}
              />
            )}
          />
        ),
      },
      {
        title: (
          <div className="text-center">
            Thuế suất
            <Divider className="my-2" />
            <span className="text-xs text-gray-500">(6)</span>
          </div>
        ),
        dataIndex: 'taxRate',
        key: 'taxRate',
        align: 'center',
      },
      {
        title: (
          <div className="text-center">
            Số thuế (b)
            <Divider className="my-2" />
            <span className="text-xs text-gray-500">(7) = (5) * (6)</span>
          </div>
        ),
        dataIndex: 'total_tax',
        key: 'total_tax',
        align: 'right',
        render: (_, __, index) => {
          const value = getValues(`rows.${index}.total_tax`);
          return Number(value || 0).toLocaleString('vi-VN');
        },
      },
    ],
    [control, getValues, specialTaxProducts]
  );

  const menu = (index: number) => (
    <Menu
      onClick={({ key }) => {
        if (key === 'delete') {
          if (fields.length === 1) {
            // Nếu chỉ còn 1 dòng, thì reset về 1 dòng rỗng
            setValue('rows', [createEmptyRow(0)]);
          } else {
            remove(index);
          }
        } else if (key === 'add-below') {
          insert(index + 1, createEmptyRow(index + 1));
        }
      }}
    >
      <Menu.Item
        key="delete"
        icon={<MdDeleteOutline className="text-red-500" />}
      >
        <span className="text-red-500">Xoá dòng</span>
      </Menu.Item>
      <Menu.Item
        key="add-below"
        icon={<MdOutlinePlaylistAdd className="text-primary" />}
      >
        <span className="text-primary">Thêm dòng</span>
      </Menu.Item>
    </Menu>
  );

  const components: TableProps<DataType>['components'] = {
    body: {
      row: (props: any) => {
        const index = fields.findIndex(
          (field) => field.id === props['data-row-key']
        );
        if (!editMode) {
          return <tr {...props} />;
        }
        return (
          <Dropdown overlay={menu(index)} trigger={['contextMenu']}>
            <tr {...props} />
          </Dropdown>
        );
      },
    },
  };

  const dataSource = useMemo(
    () =>
      fields.map((field) => ({
        ...field,
        key: field.id || field.key,
      })),
    [fields, refreshTable]
  );

  const totalRevenue = fields.reduce(
    (sum, _, i) => sum + Number(getValues(`rows.${i}.revenue`) || 0),
    0
  );
  const totalTax = fields.reduce(
    (sum, _, i) => sum + Number(getValues(`rows.${i}.total_tax`) || 0),
    0
  );

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="bg-white p-4 rounded-md space-y-2"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-base uppercase">
          B. Kê khai thuế tiêu thụ đặc biệt (TTĐB)
        </h3>
        <div className="text-green-500 flex items-center gap-2">
          <PiSealWarningBold size={20} />
          <p className="italic">
            Nhấp chuột phải tại các hàng để Thêm dòng / Xoá dòng
          </p>
        </div>
      </div>
      <Table
        pagination={false}
        bordered
        dataSource={dataSource}
        columns={columns}
        components={components}
        rowKey="key"
        summary={() => (
          <Table.Summary.Row className="font-bold">
            <Table.Summary.Cell index={0}></Table.Summary.Cell>
            <Table.Summary.Cell index={1}>Tổng cộng</Table.Summary.Cell>
            <Table.Summary.Cell index={2}></Table.Summary.Cell>
            <Table.Summary.Cell index={3}></Table.Summary.Cell>
            <Table.Summary.Cell index={4} className="text-right">
              {totalRevenue.toLocaleString('vi-VN')}
            </Table.Summary.Cell>
            <Table.Summary.Cell index={5}></Table.Summary.Cell>
            <Table.Summary.Cell index={6} className="text-right">
              {totalTax.toLocaleString('vi-VN')}
            </Table.Summary.Cell>
          </Table.Summary.Row>
        )}
      />
    </div>
  );
};

export default TableTTDB;
