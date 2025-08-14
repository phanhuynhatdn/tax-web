import React, { useState, useEffect } from 'react';
import { Table } from 'antd';
import type { SectorTotal } from 'src/types/tax.type';
import { formatCurrency } from 'src/utils/utils';

const { Column, ColumnGroup } = Table;

interface TableTNCNProps {
  sectorTotal: SectorTotal;
}

interface DataType {
  key: React.Key;
  stt: string;
  name: string;
  targetCode: string;

  revenue1Raw: number;
  totalTax1Raw: number;
  revenue2Raw: number;
  totalTax2Raw: number;

  revenue1: string;
  totalTax1: string;
  revenue2: string;
  totalTax2: string;
}

const taxRates = {
  distribute: { gtgt: 0.01, tncn: 0.005 },
  construction: { gtgt: 0.05, tncn: 0.02 },
  produce: { gtgt: 0.03, tncn: 0.015 },
  others: { gtgt: 0.02, tncn: 0.01 },
};

const TableTNCN: React.FC<TableTNCNProps> = ({ sectorTotal }) => {
  const [dataTable, setDataTable] = useState<DataType[]>([]);

  useEffect(() => {
    const {
      distribute = 0,
      construction = 0,
      produce = 0,
      others = 0,
    } = sectorTotal;

    const filledTable: DataType[] = [
      {
        key: 'distribute',
        stt: '1',
        name: 'Phân phối, cung cấp hàng hóa (GTGT 1%, TNCN 0.5%)',
        targetCode: '[28]',
        revenue1Raw: distribute,
        totalTax1Raw: distribute * taxRates.distribute.gtgt,
        revenue2Raw: distribute,
        totalTax2Raw: distribute * taxRates.distribute.tncn,
        revenue1: formatCurrency(distribute),
        totalTax1: formatCurrency(distribute * taxRates.distribute.gtgt),
        revenue2: formatCurrency(distribute),
        totalTax2: formatCurrency(distribute * taxRates.distribute.tncn),
      },
      {
        key: 'construction',
        stt: '2',
        name: 'Dịch vụ, xây dựng không bao thầu NVL (GTGT 5%, TNCN 2%)',
        targetCode: '[29]',
        revenue1Raw: construction,
        totalTax1Raw: construction * taxRates.construction.gtgt,
        revenue2Raw: construction,
        totalTax2Raw: construction * taxRates.construction.tncn,
        revenue1: formatCurrency(construction),
        totalTax1: formatCurrency(construction * taxRates.construction.gtgt),
        revenue2: formatCurrency(construction),
        totalTax2: formatCurrency(construction * taxRates.construction.tncn),
      },
      {
        key: 'produce',
        stt: '3',
        name: 'Sản xuất, vận tải, xây dựng có NVL (GTGT 3%, TNCN 1.5%)',
        targetCode: '[30]',
        revenue1Raw: produce,
        totalTax1Raw: produce * taxRates.produce.gtgt,
        revenue2Raw: produce,
        totalTax2Raw: produce * taxRates.produce.tncn,
        revenue1: formatCurrency(produce),
        totalTax1: formatCurrency(produce * taxRates.produce.gtgt),
        revenue2: formatCurrency(produce),
        totalTax2: formatCurrency(produce * taxRates.produce.tncn),
      },
      {
        key: 'others',
        stt: '4',
        name: 'Hoạt động kinh doanh khác (GTGT 2%, TNCN 1%)',
        targetCode: '[31]',
        revenue1Raw: others,
        totalTax1Raw: others * taxRates.others.gtgt,
        revenue2Raw: others,
        totalTax2Raw: others * taxRates.others.tncn,
        revenue1: formatCurrency(others),
        totalTax1: formatCurrency(others * taxRates.others.gtgt),
        revenue2: formatCurrency(others),
        totalTax2: formatCurrency(others * taxRates.others.tncn),
      },
    ];

    setDataTable(filledTable);
  }, [sectorTotal]);

  const total = (
    field: 'revenue1Raw' | 'revenue2Raw' | 'totalTax1Raw' | 'totalTax2Raw'
  ) => {
    return formatCurrency(
      dataTable.reduce((sum, row) => sum + (row[field] || 0), 0)
    );
  };

  return (
    <div className="bg-white p-4 rounded-md space-y-2">
      <h3 className="font-bold text-base">
        A. KÊ KHAI THUẾ GIÁ TRỊ GIA TĂNG (GTGT), THUẾ THU NHẬP CÁ NHÂN (TNCN)
      </h3>
      <Table<DataType>
        pagination={false}
        bordered
        dataSource={dataTable}
        summary={() => (
          <Table.Summary.Row className="font-bold">
            <Table.Summary.Cell index={0}></Table.Summary.Cell>
            <Table.Summary.Cell index={1}>Tổng cộng</Table.Summary.Cell>
            <Table.Summary.Cell index={2}>[32]</Table.Summary.Cell>
            <Table.Summary.Cell index={3}>
              {total('revenue1Raw')}
            </Table.Summary.Cell>
            <Table.Summary.Cell index={4}>
              {total('totalTax1Raw')}
            </Table.Summary.Cell>
            <Table.Summary.Cell index={5}>
              {total('revenue2Raw')}
            </Table.Summary.Cell>
            <Table.Summary.Cell index={6}>
              {total('totalTax2Raw')}
            </Table.Summary.Cell>
          </Table.Summary.Row>
        )}
      >
        <Column title="STT" dataIndex="stt" key="stt" />
        <Column title="Nhóm ngành nghề" dataIndex="name" key="name" />
        <Column title="Mã chi tiêu" dataIndex="targetCode" key="targetCode" />
        <ColumnGroup title="Thuế GTGT">
          <Column title="Doanh thu(a)" dataIndex="revenue1" key="revenue1" />
          <Column title="Số thuế(b)" dataIndex="totalTax1" key="totalTax1" />
        </ColumnGroup>
        <ColumnGroup title="Thuế TNCN">
          <Column title="Doanh thu(a)" dataIndex="revenue2" key="revenue2" />
          <Column title="Số thuế(b)" dataIndex="totalTax2" key="totalTax2" />
        </ColumnGroup>
      </Table>
    </div>
  );
};

export default TableTNCN;
