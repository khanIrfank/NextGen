// src/utils/pdfGenerator.js
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generateReferralPDF = async (elementId, filename = 'referral-member.pdf') => {
  const inputElement = document.getElementById(elementId);
  if (!inputElement) {
    console.error("Target element for PDF generation not found!");
    return;
  }

  try {
    // 1. Take a canvas snapshot of the HTML element
    const canvas = await html2canvas(inputElement, {
      scale: 2, // Increases quality/resolution
      useCORS: true,
    });

    const imgData = canvas.toDataURL('image/png');

    // 2. Initialize jsPDF instance
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    // 3. Add image data to the PDF document and trigger save
    pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
    pdf.save(filename);
  } catch (error) {
    console.error("Error generating PDF:", error);
  }
};