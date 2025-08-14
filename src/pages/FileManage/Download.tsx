import { useEffect } from 'react';
import TaxPdfTemplate from '../Reports/Components/TaxPdfTemplate';
import { pdf } from '@react-pdf/renderer';

export default function Download() {
  const handleExportPDF = async () => {
    try {
      const detail = localStorage.getItem('exportData');
      if (!detail) return;
      const detailParsed = JSON.parse(detail);
      const { taxCode, taxPeriod, numberOfTaxDeclaration } = detailParsed;
      const blob = await pdf(<TaxPdfTemplate data={detailParsed} />).toBlob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `${taxCode}_CNKD-TT40-${taxPeriod}-${numberOfTaxDeclaration < 10 ? `L0${numberOfTaxDeclaration}` : `L${numberOfTaxDeclaration}`}.pdf`;
      a.click();

      URL.revokeObjectURL(url);
      localStorage.removeItem('exportData');

      setTimeout(() => {
        window.close();
      }, 300);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    handleExportPDF();
  }, []);

  return <div></div>;
}
