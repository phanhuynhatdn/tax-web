import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Divider,
  Table,
  Dropdown,
  Menu,
  Typography,
  Input,
  Select,
} from 'antd';
import type { ColumnsType, TableProps } from 'antd/es/table';
import { MdDeleteOutline, MdOutlinePlaylistAdd } from 'react-icons/md';
import { PiSealWarningBold } from 'react-icons/pi';
import { v4 as uuidv4 } from 'uuid';
import { useForm, Controller } from 'react-hook-form';
import type {
  EnvironmentTaxDeclarationsDetail,
  EnvironmentTaxProduct,
  EnvironmentTaxProductPayload,
} from 'src/types/tax.type';

const { Text } = Typography;

interface DataType {
  key: React.Key;
  numerical_order: string;
  name: string;
  taxCode: string;
  unit: string;
  quantity: number;
  taxAblePrice: number;
  taxRate: number;
  total_tax: number;
  type?: string;
  children?: DataType[];
}

interface InitData extends EnvironmentTaxDeclarationsDetail {}

const createEmptyRow = (
  parentNumericalOrder: string,
  index: number
): DataType => ({
  key: uuidv4(),
  numerical_order: `${parentNumericalOrder}.${index + 1}`,
  name: '',
  taxCode: '',
  unit: '',
  quantity: 0,
  taxAblePrice: 0,
  taxRate: 0,
  total_tax: 0,
});

const dataTable: DataType[] = [
  {
    key: 'resource_tax',
    numerical_order: '1',
    name: 'Khai thác tài nguyên',
    taxCode: '',
    unit: '',
    quantity: 0,
    taxAblePrice: 0,
    taxRate: 0,
    total_tax: 0,
    type: 'resource_tax',
    children: [createEmptyRow('1', 0)],
  },
  {
    key: 'environment_tax',
    numerical_order: '2',
    name: 'Khai thác nước dưới đất',
    taxCode: '',
    unit: '',
    quantity: 0,
    taxAblePrice: 0,
    taxRate: 0,
    total_tax: 0,
    type: 'environment_tax',
    children: [createEmptyRow('2', 0)],
  },
  {
    key: 'environment_fee',
    numerical_order: '3',
    name: 'Khai thác tài nguyên không tái tạo',
    taxCode: '',
    unit: '',
    quantity: 0,
    taxAblePrice: 0,
    taxRate: 0,
    total_tax: 0,
    type: 'environment_fee',
    children: [createEmptyRow('3', 0)],
  },
];
interface TableTNMTProps {
  environmentTaxProducts: EnvironmentTaxProduct[];
  initData?: InitData[];
  onDataCreate: (data: EnvironmentTaxProductPayload[]) => void;
  editMode: boolean;
}

interface FormValues {
  [key: string]: number;
}

const TableTNMT: React.FC<TableTNMTProps> = ({
  environmentTaxProducts,
  initData,
  onDataCreate,
  editMode,
}) => {
  const { control, setValue, reset } = useForm<FormValues>({
    mode: 'onChange',
    defaultValues: {},
  });
  const dataWithTotal = useMemo(() => {
    const newDataTable = dataTable.map((group) => ({
      ...group,
      children: initData?.length
        ? [...(group.children || [])]
        : [createEmptyRow(group.numerical_order, 0)],
    }));

    if (initData?.length) {
      initData.forEach((item: InitData) => {
        const parentGroup = newDataTable.find(
          (group) => group.type === item.type
        );
        if (parentGroup && parentGroup.children) {
          if (
            parentGroup.children.length === 1 &&
            parentGroup.children[0].name === ''
          ) {
            parentGroup.children = [];
          }

          parentGroup.children.push({
            key: item.id || uuidv4(),
            numerical_order: `${parentGroup.numerical_order}.${parentGroup.children.length + 1}`,
            name: item.name,
            taxCode: item.code,
            unit: item.unit,
            quantity: item.quantity,
            taxAblePrice: item.environment,
            taxRate: item.tax,
            total_tax: item.total,
          });
        }
      });
    }

    return newDataTable.map((group) => ({
      ...group,
      children: group.children
        ? [
            ...group.children,
            {
              key: `${group.key}.total`,
              numerical_order: '',
              name: 'Tổng cộng',
              taxCode: '',
              unit: '',
              quantity: 0,
              taxAblePrice: 0,
              taxRate: 0,
              total_tax: group.children.reduce(
                (acc, child) => acc + (child.total_tax || 0),
                0
              ),
            },
          ]
        : group.children,
    }));
  }, [initData]);

  const [dataSource, setDataSource] = useState<DataType[]>(dataWithTotal);

  useEffect(() => {
    const defaultValues: FormValues = {};
    dataWithTotal.forEach((group) => {
      group.children?.forEach((child) => {
        if (child.name !== 'Tổng cộng') {
          defaultValues[`quantity_${child.key}`] = child.quantity;
          defaultValues[`taxAblePrice_${child.key}`] = child.taxAblePrice;
        }
      });
    });
    reset(defaultValues);
  }, [dataWithTotal, reset]);

  const updateDataSource = useCallback(
    <K extends keyof DataType>(
      parentIndex: number,
      childIndex: number,
      field: K,
      value: DataType[K],
      selectedProduct?: EnvironmentTaxProduct
    ) => {
      setDataSource((prevData) => {
        const newData = [...prevData];
        const parent = newData[parentIndex];
        const child = parent.children![childIndex];

        // Update field trực tiếp
        child[field] = value;

        const product = environmentTaxProducts.find(
          (p) => p.name === child.name
        );

        // Nếu thay đổi tên sản phẩm
        if (field === 'name' && selectedProduct) {
          child.taxCode = selectedProduct.code;
          child.unit = selectedProduct.unit;
          child.taxAblePrice = selectedProduct.taxAblePrice;

          setValue(`taxAblePrice_${child.key}`, selectedProduct.taxAblePrice);
          setValue(`quantity_${child.key}`, selectedProduct.taxAblePrice);

          child.taxRate = selectedProduct.taxRate;
          child.total_tax = selectedProduct.taxPrice * child.quantity;
        }

        // Tính lại total_tax dựa trên quantity và taxAblePrice
        if (child.name && product) {
          const quantity = Number(child.quantity) || 0;
          const price = Number(child.taxAblePrice) || 0;
          child.total_tax = quantity * price;
        }

        const totalRow = parent.children!.find((c) => c.name === 'Tổng cộng');
        if (totalRow) {
          totalRow.total_tax = parent.children!.reduce((acc, c) => {
            if (c.name === 'Tổng cộng') return acc;
            return acc + (c.total_tax || 0);
          }, 0);
        }
        return newData;
      });
    },
    [environmentTaxProducts, setValue]
  );

  useEffect(() => {
    const formattedData: EnvironmentTaxProductPayload[] = dataSource
      .flatMap((group) => {
        return (group.children || []).map((child) => ({
          ...child,
          parentType: group.type,
        }));
      })
      .filter((child) => child.name !== 'Tổng cộng' && child.name)
      .map((child) => ({
        name: child.name,
        code: child.taxCode,
        unit: child.unit,
        quantity: Number(child.quantity) || 0,
        environment: Number(child.taxAblePrice) || 0,
        tax: Number(child.taxRate) || 0,
        total: Number(child.total_tax) || 0,
        type: child.parentType,
      }));
    onDataCreate(formattedData);
  }, [dataSource]);

  const columns: ColumnsType<DataType> = [
    {
      title: (
        <div className="text-center">
          STT
          <Divider className="my-2" />
          <span className="text-xs text-gray-500">(1)</span>
        </div>
      ),
      dataIndex: 'numerical_order',
      width: 60,
      render: (value, record) =>
        record.children
          ? {
              children: <Text strong>{value}</Text>,
              props: { align: 'center' },
            }
          : value,
    },
    {
      title: (
        <div className="text-center">
          Tài nguyên, hàng hóa, sản phẩm
          <Divider className="my-2" />
          <span className="text-xs text-gray-500">(2)</span>
        </div>
      ),
      dataIndex: 'name',
      width: 500,
      render: (text, record) => {
        if (record.children)
          return {
            children: <Text strong>{text}</Text>,
            props: { colSpan: 8 },
          };
        if (text === 'Tổng cộng') return <Text strong>{text}</Text>;
        const parentIndex = dataSource.findIndex((item) =>
          item.children?.some((child) => child.key === record.key)
        );
        const parentType = dataSource[parentIndex].type;

        const filteredOptions = environmentTaxProducts
          .filter((product) => product.type === parentType)
          .map((product) => ({
            value: product.name,
            label: product.name,
          }));

        return (
          <div className="w-[500px]">
            <Select
              value={text}
              style={{ width: '100%' }}
              onChange={(value) => {
                const selectedProduct = environmentTaxProducts.find(
                  (product) => product.name === value
                );
                if (!selectedProduct) {
                  return;
                }
                updateDataSource(
                  parentIndex,
                  dataSource[parentIndex].children!.findIndex(
                    (child) => child.key === record.key
                  ),
                  'name',
                  value,
                  selectedProduct
                );
              }}
              showSearch
              options={filteredOptions}
              disabled={!editMode}
            />
          </div>
        );
      },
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
      align: 'center',
      render: (value, record) =>
        record.children ? (
          { props: { colSpan: 0 } }
        ) : (
          <Text strong={record.name === 'Tổng cộng'}>{value}</Text>
        ),
    },
    {
      title: (
        <div className="text-center">
          Đơn vị tính
          <Divider className="my-2" />
          <span className="text-xs text-gray-500">(6)</span>
        </div>
      ),
      dataIndex: 'unit',
      align: 'center',
      render: (value, record) =>
        record.children ? (
          { props: { colSpan: 0 } }
        ) : (
          <Text strong={record.name === 'Tổng cộng'}>{value}</Text>
        ),
    },
    {
      title: (
        <div className="text-center">
          Sản lượng / Số lượng
          <Divider className="my-2" />
          <span className="text-xs text-gray-500">(4)</span>
        </div>
      ),
      dataIndex: 'quantity',
      align: 'right',
      render: (value, record) => {
        if (record.children) return { props: { colSpan: 0 } };
        if (record.name === 'Tổng cộng') return '';
        const parentIndex = dataSource.findIndex((item) =>
          item.children?.some((child) => child.key === record.key)
        );
        const childIndex = dataSource[parentIndex].children!.findIndex(
          (child) => child.key === record.key
        );
        return (
          <Controller
            name={`quantity_${record.key}`}
            control={control}
            defaultValue={value}
            render={({ field }) => (
              <Input
                {...field}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^\d]/g, '');
                  field.onChange(cleaned ? Number(cleaned) : 0);
                }}
                style={{ textAlign: 'right' }}
                onBlur={(e) => {
                  updateDataSource(
                    parentIndex,
                    childIndex,
                    'quantity',
                    Number(e.target.value),
                    undefined
                  );
                }}
                disabled={!editMode}
              />
            )}
          />
        );
      },
    },
    {
      title: (
        <div className="text-center">
          Giá tính thuế tài nguyên/ mức thuế hoặc phí BVMT
          <Divider className="my-2" />
          <span className="text-xs text-gray-500">(5)</span>
        </div>
      ),
      dataIndex: 'taxAblePrice',
      align: 'right',
      render: (value, record) => {
        if (record.children) return { props: { colSpan: 0 } };
        if (record.name === 'Tổng cộng') return '';
        const parentIndex = dataSource.findIndex((item) =>
          item.children?.some((child) => child.key === record.key)
        );
        const childIndex = dataSource[parentIndex].children!.findIndex(
          (child) => child.key === record.key
        );
        return (
          <Controller
            name={`taxAblePrice_${record.key}`}
            control={control}
            defaultValue={value}
            render={({ field }) => (
              <Input
                {...field}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^\d]/g, '');
                  field.onChange(cleaned ? Number(cleaned) : 0);
                }}
                onBlur={(e) => {
                  updateDataSource(
                    parentIndex,
                    childIndex,
                    'taxAblePrice',
                    Number(e.target.value),
                    undefined
                  );
                }}
                style={{ textAlign: 'right' }}
                disabled={!editMode}
              />
            )}
          />
        );
      },
    },
    {
      title: (
        <div className="text-center">
          Thuế suất
          <Divider className="my-2" />
          <span className="text-xs text-gray-500">(7)</span>
        </div>
      ),
      dataIndex: 'taxRate',
      align: 'right',
      render: (value, record) => {
        if (record.children) return { props: { colSpan: 0 } };
        if (record.name === 'Tổng cộng') return '';
        return <Text strong={record.name === 'Tổng cộng'}>{value}</Text>;
      },
    },
    {
      title: (
        <div className="text-center">
          Số Thuế
          <Divider className="my-2" />
          <span className="text-xs text-gray-500">(8)</span>
        </div>
      ),
      dataIndex: 'total_tax',
      align: 'right',
      render: (value, record) =>
        record.children ? (
          { props: { colSpan: 0 } }
        ) : (
          <Text strong={record.name === 'Tổng cộng'}>{value}</Text>
        ),
    },
  ];

  const handleMenuClick = (
    key: string,
    parentIndex: number,
    childIndex: number
  ) => {
    const newData = [...dataSource];
    const children = newData[parentIndex].children!;

    if (key === 'delete') {
      children.splice(childIndex, 1);

      if (children.length === 1 && children[0].name === 'Tổng cộng') {
        newData[parentIndex].children = [
          {
            key: uuidv4(),
            numerical_order: `${newData[parentIndex].numerical_order}.1`,
            name: '',
            taxCode: '',
            unit: '',
            quantity: 0,
            taxAblePrice: 0,
            taxRate: 0,
            total_tax: 0,
          },
          {
            key: `${newData[parentIndex].key}.total`,
            numerical_order: '',
            name: 'Tổng cộng',
            taxCode: '',
            unit: '',
            quantity: 0,
            taxAblePrice: 0,
            taxRate: 0,
            total_tax: 0,
          },
        ];
      } else {
        children.pop();
      }
    }

    if (key === 'add-below') {
      children.splice(childIndex + 1, 0, {
        key: uuidv4(),
        numerical_order: '',
        name: '',
        taxCode: '',
        unit: '',
        quantity: 0,
        taxAblePrice: 0,
        taxRate: 0,
        total_tax: 0,
      });
      children.pop();
    }

    const childrenWithoutTotal = children.filter((c) => c.name !== 'Tổng cộng');
    const totalRow = {
      key: `${newData[parentIndex].key}.total`,
      numerical_order: '',
      name: 'Tổng cộng',
      taxCode: '',
      unit: '',
      quantity: childrenWithoutTotal.reduce(
        (sum, c) => sum + (Number(c.quantity) || 0),
        0
      ),
      taxAblePrice: childrenWithoutTotal.reduce(
        (sum, c) => sum + (Number(c.taxAblePrice) || 0),
        0
      ),
      taxRate: 0,
      total_tax: childrenWithoutTotal.reduce(
        (sum, c) => sum + (c.total_tax || 0),
        0
      ),
    };
    children.push(totalRow);

    children.forEach((child, i) => {
      if (child.name !== 'Tổng cộng') {
        child.numerical_order = `${newData[parentIndex].numerical_order}.${i + 1}`;
      }
    });

    setDataSource(newData);
  };

  const menu = (record: DataType, parentIndex: number, childIndex: number) =>
    record.name !== 'Tổng cộng' && parentIndex !== -1 ? (
      <Menu
        onClick={(e) => handleMenuClick(e.key, parentIndex, childIndex)}
        items={[
          {
            key: 'delete',
            label: 'Xoá dòng',
            icon: <MdDeleteOutline className="text-red-500" size={18} />,
            className: 'text-red-500',
          },
          {
            key: 'add-below',
            label: 'Thêm dòng',
            icon: <MdOutlinePlaylistAdd className="text-primary" size={18} />,
            className: 'text-primary',
          },
        ]}
      />
    ) : (
      <Menu />
    );

  const components = useMemo<TableProps<DataType>['components']>(
    () => ({
      body: {
        row: (props: any) => {
          const rowKey = props['data-row-key'];
          let record: DataType | null = null;
          let parentIndex = -1;
          let childIndex = -1;

          dataSource.some((item, i) => {
            if (item.key === rowKey) {
              record = item;
              return true;
            }
            const idx =
              item.children?.findIndex((child) => child.key === rowKey) ?? -1;
            if (idx !== -1) {
              record = item.children![idx];
              parentIndex = i;
              childIndex = idx;
              return true;
            }
            return false;
          });

          return record && editMode ? (
            <Dropdown
              overlay={menu(record, parentIndex, childIndex)}
              trigger={['contextMenu']}
            >
              <tr {...props} />
            </Dropdown>
          ) : (
            <tr {...props} />
          );
        },
      },
    }),
    [dataSource]
  );

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      className="bg-white p-4 rounded-md space-y-2"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-base uppercase">
          C. KÊ KHAI THUẾ/PHÍ BẢO VỆ MÔI TRƯỜNG HOẶC THUẾ TÀI NGUYÊN
        </h3>
        <div className="text-green-500 flex items-center gap-2">
          <PiSealWarningBold size={20} />
          <p className="italic">
            Nhấp chuột phải tại các hàng để Thêm dòng / Xóa dòng
          </p>
        </div>
      </div>
      <Table
        columns={columns}
        dataSource={dataSource}
        bordered
        pagination={false}
        size="small"
        defaultExpandedRowKeys={dataWithTotal.map((item) => item.key)}
        expandIcon={() => null}
        components={components}
        rowKey="key"
      />
    </div>
  );
};

export default TableTNMT;
