import React, { useState } from 'react';
import { Layout, Menu, Breadcrumb } from 'antd';
import { BarChartOutlined } from '@ant-design/icons';
import { posLogo } from 'src/assets/images';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../types/router';
import { RiMenuUnfold2Line, RiMenuUnfoldLine } from 'react-icons/ri';
const { Header, Sider, Content } = Layout;

const AdminLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    {
      key: ROUTES.TAX_DECLARATION,
      icon: <BarChartOutlined />,
      label: 'Tờ khai thuế',
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const getBreadcrumbItems = () => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const breadcrumbItems = [
      {
        title: 'Báo cáo',
      },
    ];

    if (pathSegments.includes('tax-declaration')) {
      breadcrumbItems.push({
        title: 'Tờ khai thuế',
      });
    }

    return breadcrumbItems;
  };

  return (
    <Layout className="min-h-screen ">
      <Header className="bg-white px-4 shadow-sm z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => setCollapsed(!collapsed)} className="p-4">
            {collapsed ? (
              <RiMenuUnfoldLine size={22} />
            ) : (
              <RiMenuUnfold2Line size={22} />
            )}
          </button>
          <div className="flex items-center justify-center ">
            <img src={posLogo} alt="" className="w-[100px] h-auto" />
          </div>
        </div>
      </Header>
      <Layout>
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={280}
          className="bg-white shadow-sm relative z-20"
          theme="light"
        >
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            items={menuItems}
            onClick={handleMenuClick}
            className="border-none"
          />
        </Sider>
        <Content
          className="p-6 bg-[#f5f5f5] box-content overflow-y-auto"
          style={{ height: 'calc(100vh - 64px)' }}
        >
          <Breadcrumb className="mb-2" items={getBreadcrumbItems()} />
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
