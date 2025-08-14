import { createBrowserRouter } from 'react-router-dom';
import AdminLayout from '../components/layout/AdminLayout';
import TaxDeclarationPage from '../pages/Reports/TaxDeclarationPage';
import NotFound from '../pages/NotFound';
import { Navigate } from 'react-router-dom';
import Download from 'src/pages/FileManage/Download';
import TaxDeclarationDetail from 'src/pages/Reports/TaxDeclarationDetail';
import Preview from 'src/pages/FileManage/Preview';

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AdminLayout />,
      children: [
        {
          index: true,
          element: <Navigate to="/tax-declaration" replace />,
        },
        {
          path: 'tax-declaration',
          children: [
            {
              index: true,
              element: <TaxDeclarationPage />,
            },
            {
              path: 'create',
              element: <TaxDeclarationDetail />,
            },
            {
              path: ':id',
              element: <TaxDeclarationDetail />,
            },
          ],
        },
      ],
    },
    {
      path: '*',
      element: <NotFound />,
    },
    {
      path: 'download',
      element: <Download />,
    },
    {
      path: 'preview',
      element: <Preview />,
    },
  ],
  {
    basename: import.meta.env.VITE_BASE_URL || '/',
  }
);
