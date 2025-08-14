import React from 'react';
import { Button, Dropdown } from 'antd';
import { FaArrowLeft } from 'react-icons/fa';
import { FiEye } from 'react-icons/fi';
import { IoCheckmarkSharp, IoReload } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import type { MenuProps } from 'antd';
import { IoIosArrowDown } from 'react-icons/io';
import { RiFileEditLine } from 'react-icons/ri';
export interface FormActionProps {
  title?: string;
  editMode?: boolean;
  loading?: boolean;
  onSave?: () => void;
  onEdit?: () => void;
  onLoad?: () => void;
  onExportPDF?: () => void;
  // onExportXML?: () => void;
  onPreview?: () => void;
}

const FormAction: React.FC<FormActionProps> = ({
  title = 'Quay lại',
  editMode = false,
  loading = false,
  onSave,
  onEdit,
  onLoad,
  onExportPDF,
  // onExportXML,
  onPreview,
}) => {
  const navigate = useNavigate();

  const items: MenuProps['items'] = [
    {
      key: '1',
      label: (
        <a type="text" onClick={onExportPDF}>
          Xuất PDF
        </a>
      ),
    },
    // {
    //   key: '2',
    //   label: (
    //     <a type="text" onClick={onExportXML}>
    //       Xuất XML
    //     </a>
    //   ),
    // },
  ];

  return (
    <div className="flex items-center justify-between m-h-[60px]">
      <button onClick={() => navigate(-1)} className="flex items-center gap-4">
        <FaArrowLeft size={18} />
        <h3 className="font-semibold text-sm text-left">{title}</h3>
      </button>
      {!loading && (
        <div className="flex items-center gap-4">
          {editMode && onPreview && (
            <Button onClick={onPreview} iconPosition="end" icon={<FiEye />}>
              Xem trước (PDF)
            </Button>
          )}
          {!editMode && (
            <Dropdown menu={{ items }} placement="bottomRight">
              <Button iconPosition="end" icon={<IoIosArrowDown />}>
                Xuất báo cáo
              </Button>
            </Dropdown>
          )}
          {editMode && (
            <>
              {onLoad && (
                <Button onClick={onLoad} iconPosition="end" icon={<IoReload />}>
                  Tải dữ liệu
                </Button>
              )}
              {onSave && (
                <Button
                  onClick={onSave}
                  type="primary"
                  iconPosition="start"
                  icon={<IoCheckmarkSharp />}
                >
                  Lưu báo cáo
                </Button>
              )}
            </>
          )}
          {!editMode && onEdit && (
            <Button
              type="primary"
              onClick={onEdit}
              iconPosition="start"
              icon={<RiFileEditLine />}
            >
              Chỉnh sửa báo cáo
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default FormAction;
