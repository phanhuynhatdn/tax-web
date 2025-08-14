import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { notification } from 'antd';
import './App.css';
import { ThemeProvider } from './provider/ThemeContext';
import 'antd/dist/reset.css';

function App() {
  notification.config({
    placement: 'bottomRight',
    duration: 3,
  });
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
