import React, { type JSX } from 'react';
import { Col, Row } from 'antd';

interface FormActionProps {
  col1?: JSX.Element;
  col2?: JSX.Element;
  col3?: JSX.Element;
}

const FormRow: React.FC<FormActionProps> = ({ col1, col2, col3 }) => {
  return (
    <Row gutter={16}>
      <Col className="flex items-center" span={6}>
        <div>{col1}</div>
      </Col>
      <Col className="flex items-center w-full" span={9}>
        <div className="w-full">{col2}</div>
      </Col>
      <Col className="flex items-center" span={9}>
        <div>{col3}</div>
      </Col>
    </Row>
  );
};

export default FormRow;
