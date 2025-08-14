import { useState, useEffect } from 'react';
import { PDFViewer } from '@react-pdf/renderer';
import TaxPdfTemplate from '../Reports/Components/TaxPdfTemplate';

export default function Preview() {
  const [data, setData] = useState(null);
  useEffect(() => {
    const stored = localStorage.getItem('previewData');
    if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  if (!data) {
    return (
      <div className="w-full h-[100vh] flex justify-center items-center">
        <p>Không thể hiển thị file</p>
      </div>
    );
  }

  return (
    <PDFViewer className="w-full h-[100vh]">
      <TaxPdfTemplate data={data} />
    </PDFViewer>
  );
}
