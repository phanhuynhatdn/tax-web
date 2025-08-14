import React from "react";
import { Table, type TableProps } from "antd";
import type { ColumnsType, TableRowSelection } from "antd/es/table/interface";

interface BaseRecord {
  key?: React.Key;
  [key: string]: unknown;
}

interface BaseTableProps<T extends BaseRecord = BaseRecord>
  extends Omit<TableProps<T>, "columns"> {
  columns: ColumnsType<T>;
  dataSource?: T[];
  loading?: boolean;
  rowSelection?: TableRowSelection<T>;
  onRow?: (record: T, index?: number) => React.HTMLAttributes<HTMLElement>;
  scroll?: {
    x?: string | number | true;
    y?: string | number;
  };
  pagination?: TableProps<T>["pagination"];
  size?: "large" | "middle" | "small";
  bordered?: boolean;
  showHeader?: boolean;
  title?: (currentPageData: readonly T[]) => React.ReactNode;
  footer?: (currentPageData: readonly T[]) => React.ReactNode;
  expandable?: TableProps<T>["expandable"];
  rowKey?: string | ((record: T) => string);
  className?: string;
  style?: React.CSSProperties;
}

const BaseTable = <T extends BaseRecord = BaseRecord>({
  columns,
  dataSource = [],
  loading = false,
  rowSelection,
  onRow,
  scroll,
  pagination = {
    showSizeChanger: true,
    showQuickJumper: true,
    showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} mục`,
    pageSize: 10,
    pageSizeOptions: ["10", "20", "50", "100"],
  },
  size = "small",
  bordered = true,
  showHeader = true,
  title,
  footer,
  expandable,
  rowKey = "key",
  className,
  style,
  ...restProps
}: BaseTableProps<T>) => {
  return (
    <Table<T>
      columns={columns}
      dataSource={dataSource}
      loading={loading}
      rowSelection={rowSelection}
      onRow={onRow}
      scroll={scroll}
      pagination={pagination}
      size={size}
      bordered={bordered}
      showHeader={showHeader}
      title={title}
      footer={footer}
      expandable={expandable}
      rowKey={rowKey}
      className={className}
      style={style}
      {...restProps}
    />
  );
};

export type { BaseTableProps, BaseRecord, ColumnsType };
export default BaseTable;
