import React from 'react';
import { FiPrinter } from 'react-icons/fi';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const PrintButton = () => {
  const handlePrintPDF = () => {
    const input = document.getElementById('cv-content');
    
    html2canvas(input, {
      scale: 2,
      useCORS: true,
      logging: false
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 190;
      const pageHeight = pdf.internal.pageSize.height;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 10;
      
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save('My_E-Portfolio_CV.pdf');
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="print-section">
      <button onClick={handlePrintPDF} className="btn btn-primary" style={{ marginRight: '10px' }}>
        <FiPrinter /> Download as PDF
      </button>
      <button onClick={handlePrint} className="btn btn-secondary">
        <FiPrinter /> Print CV
      </button>
    </div>
  );
};

export default PrintButton;