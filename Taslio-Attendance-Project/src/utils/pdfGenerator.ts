import jsPDF from 'jspdf';
import { Employee, LeaveApplication } from '../types/hrms';
import { TASLA_LETTERHEAD_DATA_URL } from '../assets/letterheadBase64';
import { calculatePayroll } from './payrollUtils';

/**
 * Formats ISO date to readable corporate date (e.g., 10 Jan 2023 or 15 Oct, 2026)
 */
function formatCorporateDate(dateStr?: string): string {
  if (!dateStr) return '15 Oct, 2026';
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return dateStr;
  }
}

/**
 * Draws the authentic TASLA SOFT corporate letterhead background on the current jsPDF page.
 * This background contains:
 * 1. Top official TASLA SOFT logo, tagline & dual blue/orange accent bar
 * 2. Authentic central TASLA SOFT watermark emblem + network globe (NO diagonal text)
 * 3. Bottom official footer with Cyber Towers Hyderabad address, www.taslasoft.com & corporate motifs
 */
function applyLetterheadBackground(doc: jsPDF): void {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.addImage(TASLA_LETTERHEAD_DATA_URL, 'PNG', 0, 0, pageWidth, pageHeight, undefined, 'FAST');
}

/**
 * 1. Generates and triggers download of authentic Employment Confirmation Letter PDF
 * Matches the exact reference design with authentic letterhead, central logo watermark, and clean corporate layout.
 */
export function downloadConfirmationLetterPDF(
  employee: Employee, 
  purpose: string = 'official records and verification purposes'
): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const refNumber = 'SAMPLE/HR/001';
  const issueDate = formatCorporateDate(employee.joiningDate || '2026-10-15');
  const joiningDateFormatted = formatCorporateDate(employee.joiningDate);
  const purposeText = purpose || 'official records and verification purposes';

  // Apply authentic corporate letterhead background (Top header, central watermark, bottom footer)
  applyLetterheadBackground(doc);

  // Content area: starts below top header (y = 42mm), left margin = 20mm, printable width = 170mm
  const leftMargin = 20;
  const contentWidth = 170;
  let curY = 42;

  // 1. Reference Line
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42); // slate-900
  doc.text('Reference: ', leftMargin, curY);
  doc.setFont('helvetica', 'normal');
  doc.text(refNumber, leftMargin + 22, curY);
  curY += 6;

  // 2. Date Line
  doc.setFont('helvetica', 'bold');
  doc.text('Date: ', leftMargin, curY);
  doc.setFont('helvetica', 'normal');
  doc.text(issueDate, leftMargin + 12, curY);
  curY += 14;

  // 3. To Addressee Block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('To', leftMargin, curY);
  curY += 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text(employee.name, leftMargin, curY);
  curY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105); // slate-600
  doc.text(`Employee ID: ${employee.id}`, leftMargin, curY);
  curY += 15;

  // 4. Subject Line
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Subject: Employment Confirmation', leftMargin, curY);
  curY += 13;

  // 5. Salutation
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`Dear ${employee.name},`, leftMargin, curY);
  curY += 11;

  // 6. Body Paragraph 1
  const p1 = `This is to confirm that you are employed with Tasla Soft as ${employee.designation} in the ${employee.department} department, effective from ${joiningDateFormatted}.`;
  const splitP1 = doc.splitTextToSize(p1, contentWidth);
  doc.text(splitP1, leftMargin, curY, { maxWidth: contentWidth, lineHeightFactor: 1.5 });
  curY += (splitP1.length * 6) + 7;

  // 7. Body Paragraph 2
  const p2 = 'Your duties and reporting responsibilities will follow your approved employment terms and company policy.';
  const splitP2 = doc.splitTextToSize(p2, contentWidth);
  doc.text(splitP2, leftMargin, curY, { maxWidth: contentWidth, lineHeightFactor: 1.5 });
  curY += (splitP2.length * 6) + 7;

  // 8. Body Paragraph 3
  const p3 = `This letter is issued at your request for ${purposeText}.`;
  const splitP3 = doc.splitTextToSize(p3, contentWidth);
  doc.text(splitP3, leftMargin, curY, { maxWidth: contentWidth, lineHeightFactor: 1.5 });
  curY += (splitP3.length * 6) + 12;

  // 9. Closing
  doc.text('For Tasla Soft,', leftMargin, curY);
  curY += 28;

  // 10. Authorized Signatory Block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Bhargavi', leftMargin, curY);
  curY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text('Lead HRBP & Compliance Head', leftMargin, curY);
  curY += 5;
  doc.text('Tasla Soft', leftMargin, curY);

  const safeName = employee.name.replace(/[^a-zA-Z0-9]/g, '_');
  doc.save(`Employment_Confirmation_${employee.id}_${safeName}.pdf`);
}

/**
 * 2. Generates and triggers download of authentic Appointment Letter PDF
 * Features 2-page corporate layout with authentic letterhead on both pages and Annexure A breakdown.
 */
export function downloadAppointmentLetterPDF(employee: Employee): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const leftMargin = 20;
  const contentWidth = 170;
  const refNumber = `TAS-HR/APT/2026/${employee.id.replace('TS-', '')}`;
  const issueDate = formatCorporateDate(employee.joiningDate || '2026-10-15');
  const joiningDateFormatted = formatCorporateDate(employee.joiningDate);
  const salary = employee.salary || {
    basic: 30000,
    hra: 15000,
    specialAllowance: 12000,
    gross: 57000,
    pf: 1800,
    professionalTax: 200,
    tds: 3000,
    totalDeductions: 5000,
    netSalary: 52000
  };

  // --- PAGE 1: Appointment Terms ---
  applyLetterheadBackground(doc);

  let curY = 40;

  // Header Sub-bar: Ref & Date
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(`REF: ${refNumber}`, leftMargin, curY);
  doc.setFont('helvetica', 'normal');
  doc.text(`Date: ${issueDate}`, pageWidth - leftMargin, curY, { align: 'right' });
  curY += 8;

  // Recipient Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(210, 225, 245);
  doc.roundedRect(leftMargin, curY, contentWidth, 23, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(21, 94, 239);
  doc.text('TO:', leftMargin + 4, curY + 5.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(employee.name, leftMargin + 4, curY + 11);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Employee ID: ${employee.id}   |   Designation: ${employee.designation}`, leftMargin + 4, curY + 16);
  doc.text(`Department: ${employee.department}   |   Location: ${employee.location || 'Cyber Towers, Hitech City, Hyderabad'}`, leftMargin + 4, curY + 20.5);
  curY += 28;

  // Formal Subject Line
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`SUBJECT: FORMAL LETTER OF APPOINTMENT AS ${employee.designation.toUpperCase()}`, leftMargin, curY);
  curY += 7;

  // Salutation & Intro
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 41, 59);
  doc.text(`Dear ${employee.name},`, leftMargin, curY);
  curY += 5;

  const introText = `Following the formal selection process, the Management of TASLA SOFT is pleased to appoint you to the position of ${employee.designation} in our ${employee.department} department, effective from ${joiningDateFormatted}, subject to the terms and conditions outlined below:`;
  const splitIntro = doc.splitTextToSize(introText, contentWidth);
  doc.text(splitIntro, leftMargin, curY, { maxWidth: contentWidth, lineHeightFactor: 1.35 });
  curY += (splitIntro.length * 4.5) + 3;

  // Clause 1
  doc.setFont('helvetica', 'bold');
  doc.text('1. Designation, Role & Reporting', leftMargin, curY);
  curY += 4.5;
  doc.setFont('helvetica', 'normal');
  const c1Text = `You shall serve as ${employee.designation} based out of our office at ${employee.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad'}. You will report directly to ${employee.reportingManager || 'Madhu Saranya (Dept Manager)'} or such other executive as designated by the Company.`;
  const splitC1 = doc.splitTextToSize(c1Text, contentWidth);
  doc.text(splitC1, leftMargin, curY, { maxWidth: contentWidth, lineHeightFactor: 1.35 });
  curY += (splitC1.length * 4.5) + 3;

  // Clause 2
  doc.setFont('helvetica', 'bold');
  doc.text('2. Probation Period & Confirmation', leftMargin, curY);
  curY += 4.5;
  doc.setFont('helvetica', 'normal');
  const c2Text = 'You shall be on probation for a period of six (6) months from your date of joining. Upon successful evaluation of your performance, attendance telemetry, and professional conduct, the Company shall confirm your employment in writing.';
  const splitC2 = doc.splitTextToSize(c2Text, contentWidth);
  doc.text(splitC2, leftMargin, curY, { maxWidth: contentWidth, lineHeightFactor: 1.35 });
  curY += (splitC2.length * 4.5) + 3;

  // Clause 3
  doc.setFont('helvetica', 'bold');
  doc.text('3. Compensation & Statutory Benefits Schedule', leftMargin, curY);
  curY += 4.5;
  doc.setFont('helvetica', 'normal');
  const c3Text = `Your total annual Cost-to-Company (CTC) is ₹${(salary.gross * 12).toLocaleString('en-IN')}/- per annum, payable in monthly installments subject to statutory deductions (PF, Professional Tax, TDS) as itemized in Annexure A on Page 2.`;
  const splitC3 = doc.splitTextToSize(c3Text, contentWidth);
  doc.text(splitC3, leftMargin, curY, { maxWidth: contentWidth, lineHeightFactor: 1.35 });
  curY += (splitC3.length * 4.5) + 5;

  // Page 1 Signatures
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('Sincerely,', leftMargin, curY);
  curY += 4;
  doc.setFont('helvetica', 'bold');
  doc.text('For TASLA SOFT', leftMargin, curY);
  curY += 10;

  doc.setFont('helvetica', 'bold');
  doc.text('Ashok', leftMargin, curY);
  doc.text('Bhargavi', pageWidth - 65, curY);
  curY += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text('Managing Director & Executive Superior', leftMargin, curY);
  doc.text('Lead HRBP & Compliance Head', pageWidth - 65, curY);

  // Footer Note Page 1
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('[Continued on Page 2 (Annexure A & Acceptance) →]', pageWidth - leftMargin, 268, { align: 'right' });

  // --- PAGE 2: Annexure A (Salary Schedule & Acceptance) ---
  doc.addPage();
  applyLetterheadBackground(doc);

  curY = 38;

  // Continuation Header Bar
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`REF: ${refNumber} | ${employee.name} | Continuation Sheet`, leftMargin, curY);
  doc.setFont('helvetica', 'normal');
  doc.text('Page 2 of 2', pageWidth - leftMargin, curY, { align: 'right' });
  curY += 4;
  doc.setDrawColor(210, 225, 245);
  doc.setLineWidth(0.3);
  doc.line(leftMargin, curY, pageWidth - leftMargin, curY);
  curY += 7;

  // Annexure Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('ANNEXURE A: ITEMIZED COMPENSATION & STATUTORY BENEFITS', leftMargin, curY);
  curY += 6;

  // Salary Table Header
  doc.setFillColor(238, 242, 255);
  doc.rect(leftMargin, curY, contentWidth, 6.5, 'F');
  doc.setDrawColor(199, 210, 254);
  doc.rect(leftMargin, curY, contentWidth, 6.5, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(67, 56, 202);
  doc.text('SALARY COMPONENT', leftMargin + 4, curY + 4.5);
  doc.text('MONTHLY (INR)', leftMargin + 75, curY + 4.5, { align: 'right' });
  doc.text('ANNUAL (INR)', leftMargin + 115, curY + 4.5, { align: 'right' });
  doc.text('DEDUCTIONS & STATUTORY', leftMargin + 120, curY + 4.5);
  doc.text('MONTHLY', pageWidth - leftMargin - 3, curY + 4.5, { align: 'right' });
  curY += 6.5;

  const rows = [
    { earn: 'Basic Salary (50% of CTC)', mEarn: salary.basic, yEarn: salary.basic * 12, ded: 'Provident Fund (PF - 12%)', mDed: salary.pf },
    { earn: 'House Rent Allowance (HRA)', mEarn: salary.hra, yEarn: salary.hra * 12, ded: 'Professional Tax (PT)', mDed: salary.professionalTax },
    { earn: 'Special Corporate Allowance', mEarn: salary.specialAllowance, yEarn: salary.specialAllowance * 12, ded: 'Income Tax TDS (Est.)', mDed: salary.tds || 0 },
    { earn: 'Conveyance & Travel Reimbursement', mEarn: 2000, yEarn: 24000, ded: 'Voluntary Insurance / Misc', mDed: 0 },
    { earn: 'Medical Reimbursement Benefit', mEarn: 1500, yEarn: 18000, ded: '', mDed: 0 }
  ];

  rows.forEach((r, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 255 : 249, 250, 251);
    doc.rect(leftMargin, curY, contentWidth, 5.5, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(leftMargin, curY + 5.5, pageWidth - leftMargin, curY + 5.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(30, 41, 59);
    doc.text(r.earn, leftMargin + 4, curY + 4);
    doc.text(`₹${r.mEarn.toLocaleString('en-IN')}`, leftMargin + 75, curY + 4, { align: 'right' });
    doc.text(`₹${r.yEarn.toLocaleString('en-IN')}`, leftMargin + 115, curY + 4, { align: 'right' });

    if (r.ded) {
      doc.text(r.ded, leftMargin + 120, curY + 4);
      doc.text(`₹${r.mDed.toLocaleString('en-IN')}`, pageWidth - leftMargin - 3, curY + 4, { align: 'right' });
    }
    curY += 5.5;
  });

  // Table Total Row
  doc.setFillColor(241, 245, 249);
  doc.rect(leftMargin, curY, contentWidth, 6, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.rect(leftMargin, curY, contentWidth, 6, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('TOTAL GROSS (CTC)', leftMargin + 4, curY + 4.2);
  doc.text(`₹${salary.gross.toLocaleString('en-IN')}`, leftMargin + 75, curY + 4.2, { align: 'right' });
  doc.text(`₹${(salary.gross * 12).toLocaleString('en-IN')}`, leftMargin + 115, curY + 4.2, { align: 'right' });

  doc.text('TOTAL DEDUCTIONS', leftMargin + 120, curY + 4.2);
  doc.text(`₹${salary.totalDeductions.toLocaleString('en-IN')}`, pageWidth - leftMargin - 3, curY + 4.2, { align: 'right' });
  curY += 8;

  // Net Take-Home Highlight
  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(187, 247, 208);
  doc.roundedRect(leftMargin, curY, contentWidth, 8, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(22, 101, 52);
  doc.text('NET MONTHLY TAKE-HOME SALARY (CREDITED ON 1ST OF EACH MONTH):', leftMargin + 4, curY + 5.2);
  doc.text(`₹${salary.netSalary.toLocaleString('en-IN')}/-`, pageWidth - leftMargin - 4, curY + 5.2, { align: 'right' });
  curY += 12;

  // Clause 4, 5, 6
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text('4. Working Hours, Biometric Telemetry & Shift Adherence', leftMargin, curY);
  curY += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  const c4 = 'Regular corporate office hours are Monday to Friday, 09:30 AM to 06:30 PM. All clock-ins and clock-outs are recorded through Taslio facial biometric and geo-fenced telemetric terminals.';
  const sC4 = doc.splitTextToSize(c4, contentWidth);
  doc.text(sC4, leftMargin, curY, { maxWidth: contentWidth });
  curY += (sC4.length * 3.8) + 3;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text('5. Non-Disclosure, Intellectual Property & Code of Conduct', leftMargin, curY);
  curY += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  const c5 = 'All proprietary algorithms, client records, and software architectures developed during your tenure belong exclusively to TASLA SOFT. Strict non-disclosure obligations survive termination.';
  const sC5 = doc.splitTextToSize(c5, contentWidth);
  doc.text(sC5, leftMargin, curY, { maxWidth: contentWidth });
  curY += (sC5.length * 3.8) + 3;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text('6. Separation & Notice Period', leftMargin, curY);
  curY += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  const c6 = 'During probation, employment may be terminated by either party with thirty (30) days notice. Upon confirmation, the notice period shall be sixty (60) days or gross salary in lieu thereof.';
  const sC6 = doc.splitTextToSize(c6, contentWidth);
  doc.text(sC6, leftMargin, curY, { maxWidth: contentWidth });
  curY += (sC6.length * 3.8) + 6;

  // Dual Acceptance Block
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(leftMargin, curY, contentWidth, 23, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('FOR TASLA SOFT', leftMargin + 5, curY + 5);
  doc.text('CANDIDATE ACCEPTANCE', pageWidth - leftMargin - 65, curY + 5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text('Bhargavi (Lead HRBP & Global Talent)', leftMargin + 5, curY + 11);
  doc.text('Date: ' + issueDate, leftMargin + 5, curY + 16);

  doc.text('I accept the appointment on terms specified.', pageWidth - leftMargin - 65, curY + 11);
  doc.text(`Signature: __________________  Date: ____`, pageWidth - leftMargin - 65, curY + 16);

  const safeName = employee.name.replace(/[^a-zA-Z0-9]/g, '_');
  doc.save(`Appointment_Letter_${employee.id}_${safeName}.pdf`);
}

/**
 * 3. Generates and triggers download of authentic Offer Letter PDF
 * Features authentic letterhead background, compensation highlights, and candidate acceptance block.
 */
export function downloadOfferLetterPDF(employee: Employee): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const leftMargin = 20;
  const contentWidth = 170;
  const refNumber = `TAS-HR/OFR/2026/${employee.id.replace('TS-', '')}`;
  const issueDate = formatCorporateDate(employee.joiningDate || '2026-10-15');
  const joiningDateFormatted = formatCorporateDate(employee.joiningDate);
  const salary = employee.salary || { gross: 57000, basic: 30000, hra: 15000, specialAllowance: 12000, pf: 1800, professionalTax: 200, netSalary: 52000 };

  // Apply authentic corporate letterhead background
  applyLetterheadBackground(doc);

  let curY = 40;

  // Header Reference & Date Bar
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(`REF: ${refNumber}`, leftMargin, curY);
  doc.setFont('helvetica', 'normal');
  doc.text(`Date: ${issueDate}`, pageWidth - leftMargin, curY, { align: 'right' });
  curY += 8;

  // Recipient Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(210, 225, 245);
  doc.roundedRect(leftMargin, curY, contentWidth, 21, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(21, 94, 239);
  doc.text('OFFER EXTENDED TO:', leftMargin + 4, curY + 5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(employee.name, leftMargin + 4, curY + 10.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(`Proposed Designation: ${employee.designation}   |   Department: ${employee.department}`, leftMargin + 4, curY + 15);
  curY += 26;

  // Subject
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`SUBJECT: CORPORATE OFFER OF EMPLOYMENT — ${employee.designation.toUpperCase()}`, leftMargin, curY);
  curY += 7;

  // Salutation & Intro
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 41, 59);
  doc.text(`Dear ${employee.name},`, leftMargin, curY);
  curY += 5;

  const intro = `Management of TASLA SOFT is pleased to extend this formal offer of employment for the position of ${employee.designation}. We were thoroughly impressed with your technical capabilities, leadership profile, and cultural alignment with our engineering teams.`;
  const splitIntro = doc.splitTextToSize(intro, contentWidth);
  doc.text(splitIntro, leftMargin, curY, { maxWidth: contentWidth, lineHeightFactor: 1.35 });
  curY += (splitIntro.length * 4.5) + 4;

  // Offer Details Table Header
  doc.setFillColor(238, 242, 255);
  doc.rect(leftMargin, curY, contentWidth, 6, 'F');
  doc.setDrawColor(199, 210, 254);
  doc.rect(leftMargin, curY, contentWidth, 6, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(67, 56, 202);
  doc.text('KEY OFFER TERMS & EMPLOYMENT DETAILS', leftMargin + 4, curY + 4.2);
  doc.text('PROPOSED SPECIFICATION', pageWidth - leftMargin - 4, curY + 4.2, { align: 'right' });
  curY += 6;

  const offerTerms = [
    { title: 'Job Designation & Title', value: employee.designation },
    { title: 'Business Department & Unit', value: employee.department },
    { title: 'Base Work Location', value: employee.location || 'Cyber Towers, Hitech City, Madhapur, Hyderabad' },
    { title: 'Reporting Manager', value: employee.reportingManager || 'Madhu Saranya (Engineering Manager)' },
    { title: 'Annual Cost-to-Company (CTC)', value: `₹${(salary.gross * 12).toLocaleString('en-IN')}/- per annum` },
    { title: 'Monthly Fixed Gross Remuneration', value: `₹${salary.gross.toLocaleString('en-IN')}/- per month` },
    { title: 'Estimated Monthly Take-Home (Net)', value: `₹${salary.netSalary.toLocaleString('en-IN')}/- (Approx.)` },
    { title: 'Probationary Tenure', value: '6 Months from Joining Date' },
    { title: 'Proposed Date of Joining', value: joiningDateFormatted },
    { title: 'Offer Acceptance Deadline', value: 'Five (5) business days from issue date' }
  ];

  offerTerms.forEach((term, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 255 : 249, 250, 251);
    doc.rect(leftMargin, curY, contentWidth, 5.5, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(leftMargin, curY + 5.5, pageWidth - leftMargin, curY + 5.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    doc.text(term.title, leftMargin + 4, curY + 3.8);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(15, 23, 42);
    doc.text(term.value, pageWidth - leftMargin - 4, curY + 3.8, { align: 'right' });
    curY += 5.5;
  });

  curY += 4;
  const closingText = 'Please sign and return a scanned copy of this letter within five (5) working days to confirm your acceptance. We look forward to welcoming you to the Tasla Soft team!';
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(30, 41, 59);
  doc.text(doc.splitTextToSize(closingText, contentWidth), leftMargin, curY);

  curY += 12;
  // Signatures
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('For TASLA SOFT', leftMargin, curY);
  doc.text('Candidate Acknowledgment & Acceptance', pageWidth - leftMargin - 65, curY);
  curY += 9;

  doc.text('Bhargavi', leftMargin, curY);
  doc.text('Signature: ______________________', pageWidth - leftMargin - 65, curY);
  curY += 4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text('Lead HRBP & Global Talent Acquisition', leftMargin, curY);
  doc.text('Date: ________________________', pageWidth - leftMargin - 65, curY);

  const safeName = employee.name.replace(/[^a-zA-Z0-9]/g, '_');
  doc.save(`Offer_Letter_${employee.id}_${safeName}.pdf`);
}

/**
 * 4. Generates and triggers download of authentic Leave Acceptance Letter PDF
 */
export function downloadLeaveAcceptancePDF(
  employee: Employee, 
  leave?: LeaveApplication
): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const leftMargin = 20;
  const contentWidth = 170;
  const refNumber = `TASLA/HR/LEAVE/2026/${employee.department.substring(0, 3).toUpperCase()}/${employee.id.replace(/[^0-9]/g, '') || '017'}`;
  const issueDate = formatCorporateDate(leave?.approvedDate || new Date().toISOString());

  applyLetterheadBackground(doc);

  let curY = 40;

  // Header Reference & Date Bar
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(`REF: ${refNumber}`, leftMargin, curY);
  doc.setFont('helvetica', 'normal');
  doc.text(`Date: ${issueDate}`, pageWidth - leftMargin, curY, { align: 'right' });
  curY += 8;

  // Recipient Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(210, 225, 245);
  doc.roundedRect(leftMargin, curY, contentWidth, 21, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(21, 94, 239);
  doc.text('OFFICIAL SANCTION ORDER ISSUED TO:', leftMargin + 4, curY + 5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(employee.name, leftMargin + 4, curY + 10.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(`Designation: ${employee.designation}   |   Department: ${employee.department}   |   Emp ID: ${employee.id}`, leftMargin + 4, curY + 15);
  curY += 26;

  // Subject
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text('SUBJECT: OFFICIAL LEAVE SANCTION & REGULARIZATION ORDER', leftMargin, curY);
  curY += 7;

  // Salutation
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 41, 59);
  doc.text(`Dear ${employee.name},`, leftMargin, curY);
  curY += 5;

  const leaveType = leave?.leaveType || 'Annual Privilege Leave';
  const fromDate = formatCorporateDate(leave?.fromDate || '2026-09-24');
  const toDate = formatCorporateDate(leave?.toDate || '2026-09-28');
  const daysCount = leave?.durationDays || 4;
  const reason = leave?.reason || 'Personal and family commitments';

  const intro = `This is in reference to your leave application. We are pleased to formally convey that your request for ${leaveType} has been reviewed and duly SANCTIONED by the Competent Authority.`;
  const splitIntro = doc.splitTextToSize(intro, contentWidth);
  doc.text(splitIntro, leftMargin, curY, { maxWidth: contentWidth, lineHeightFactor: 1.35 });
  curY += (splitIntro.length * 4.5) + 4;

  // Leave Details Table
  doc.setFillColor(238, 242, 255);
  doc.rect(leftMargin, curY, contentWidth, 6, 'F');
  doc.setDrawColor(199, 210, 254);
  doc.rect(leftMargin, curY, contentWidth, 6, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(67, 56, 202);
  doc.text('SANCTIONED LEAVE PARTICULARS', leftMargin + 4, curY + 4.2);
  doc.text('APPROVAL STATUS: SANCTIONED', pageWidth - leftMargin - 4, curY + 4.2, { align: 'right' });
  curY += 6;

  const terms = [
    { title: 'Leave Classification', value: leaveType },
    { title: 'Commencement Date', value: fromDate },
    { title: 'Concluding Date', value: toDate },
    { title: 'Total Approved Duration', value: `${daysCount} Working Day(s)` },
    { title: 'Reason for Leave', value: reason },
    { title: 'Resumption of Duty Date', value: 'Immediate next working day following leave period' },
    { title: 'Sanctioning Authority', value: leave?.approvedBy || 'Bhargavi (Lead HRBP)' }
  ];

  terms.forEach((term, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 255 : 249, 250, 251);
    doc.rect(leftMargin, curY, contentWidth, 5.5, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(leftMargin, curY + 5.5, pageWidth - leftMargin, curY + 5.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    doc.text(term.title, leftMargin + 4, curY + 3.8);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(15, 23, 42);
    doc.text(term.value, pageWidth - leftMargin - 4, curY + 3.8, { align: 'right' });
    curY += 5.5;
  });

  curY += 6;
  const policyText = 'Please ensure that all ongoing sprint deliverables and handovers are shared with your team lead before proceeding on leave. Your official attendance ledger and leave balance have been updated accordingly.';
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(30, 41, 59);
  doc.text(doc.splitTextToSize(policyText, contentWidth), leftMargin, curY);

  curY += 14;
  // Signatures
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('For TASLA SOFT', leftMargin, curY);
  doc.text('Employee Acknowledgment', pageWidth - leftMargin - 65, curY);
  curY += 9;

  doc.text('Bhargavi', leftMargin, curY);
  doc.text('Signature: ______________________', pageWidth - leftMargin - 65, curY);
  curY += 4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text('Lead HRBP & People Operations', leftMargin, curY);
  doc.text('Date: ________________________', pageWidth - leftMargin - 65, curY);

  const safeName = employee.name.replace(/[^a-zA-Z0-9]/g, '_');
  doc.save(`Leave_Acceptance_${employee.id}_${safeName}.pdf`);
}

/**
 * 5. Generates and triggers download of authentic Payslip PDF
 */
export function downloadPayslipPDF(
  employee: Employee,
  month: string = 'August',
  year: number = 2026
): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const leftMargin = 16;
  const contentWidth = pageWidth - (leftMargin * 2); // 178mm

  const payroll = calculatePayroll(employee);
  const salary = employee.salary;

  applyLetterheadBackground(doc);

  let curY = 38;

  // 1. Payslip Title Banner
  doc.setFillColor(7, 26, 61); // Midnight Navy
  doc.rect(leftMargin, curY, contentWidth, 7, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text(`PAYSLIP FOR THE MONTH OF ${month.toUpperCase()} ${year}`, leftMargin + 4, curY + 4.8);
  doc.setFontSize(7.5);
  doc.text(`Pay Date: 31-${month.slice(0, 3)}-${year}   |   PF EST: AP/HYD/0049281/000`, pageWidth - leftMargin - 4, curY + 4.8, { align: 'right' });
  curY += 9;

  // 2. Employee Metadata Table
  const metaRows: Array<Array<{ label: string; val: string; bold?: boolean }>> = [
    [
      { label: 'Employee Code', val: employee.id, bold: true },
      { label: 'Employee Name', val: employee.name, bold: true }
    ],
    [
      { label: 'Designation', val: employee.designation },
      { label: 'Department', val: employee.department }
    ],
    [
      { label: 'Date of Joining', val: formatCorporateDate(employee.joiningDate) },
      { label: 'Work Location', val: employee.location || 'Cyber Towers, Hitec City, Hyderabad' }
    ],
    [
      { label: 'Bank Name', val: employee.bankDetails.bankName },
      { label: 'Bank Account No.', val: employee.bankDetails.accountNumber }
    ],
    [
      { label: 'PAN Card Number', val: employee.bankDetails.pan },
      { label: 'UAN / PF Number', val: '100928374651' }
    ],
    [
      { label: 'Calendar Days', val: `${payroll.totalCalendarDays} Days` },
      { label: 'Effective / Paid Days', val: `${payroll.paidDays} Days (LOP: ${payroll.lopDays}d)` }
    ]
  ];

  metaRows.forEach((row, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 255 : 249, 250, 251);
    doc.rect(leftMargin, curY, contentWidth, 5.2, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(leftMargin, curY, contentWidth, 5.2, 'S');

    const colW = contentWidth / 2;

    // Col 1
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(71, 85, 105);
    doc.text(row[0].label + ':', leftMargin + 3, curY + 3.6);
    doc.setFont('helvetica', row[0].bold ? 'bold' : 'normal');
    doc.setTextColor(15, 23, 42);
    doc.text(row[0].val, leftMargin + 38, curY + 3.6);

    // Col 2
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(71, 85, 105);
    doc.text(row[1].label + ':', leftMargin + colW + 3, curY + 3.6);
    doc.setFont('helvetica', row[1].bold ? 'bold' : 'normal');
    doc.setTextColor(15, 23, 42);
    doc.text(row[1].val, leftMargin + colW + 38, curY + 3.6);

    curY += 5.2;
  });

  curY += 4;

  // 3. Earnings & Deductions Table
  doc.setFillColor(21, 94, 239); // Electric Blue
  doc.rect(leftMargin, curY, contentWidth, 6, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  const midX = leftMargin + (contentWidth / 2);

  doc.text('EARNINGS & ALLOWANCES', leftMargin + 4, curY + 4.2);
  doc.text('AMOUNT (₹)', midX - 4, curY + 4.2, { align: 'right' });
  doc.text('DEDUCTIONS & STATUTORY', midX + 4, curY + 4.2);
  doc.text('AMOUNT (₹)', pageWidth - leftMargin - 4, curY + 4.2, { align: 'right' });
  curY += 6;

  const earnings = [
    { name: 'Basic Remuneration', val: salary.basic },
    { name: 'House Rent Allowance (HRA)', val: salary.hra },
    { name: 'Special Allowance', val: salary.specialAllowance },
    { name: 'Conveyance Allowance', val: salary.conveyance ?? 2000 },
    { name: 'Medical Allowance', val: salary.medical ?? 1500 },
    { name: 'Performance Bonus / Increment', val: salary.bonus || 0 }
  ];

  const deductions = [
    { name: 'Employees Provident Fund (EPF)', val: salary.pf },
    { name: 'Professional Tax (PT)', val: salary.professionalTax },
    { name: 'Tax Deducted at Source (TDS)', val: salary.tds },
    { name: 'Loss of Pay (LOP Deduction)', val: payroll.lopDeduction },
    { name: 'Voluntary PF / Adjustments', val: 0 },
    { name: 'Other Deductions', val: salary.customDeduction || 0 }
  ];

  for (let i = 0; i < Math.max(earnings.length, deductions.length); i++) {
    const e = earnings[i] || { name: '', val: 0 };
    const d = deductions[i] || { name: '', val: 0 };

    doc.setFillColor(i % 2 === 0 ? 255 : 249, 250, 251);
    doc.rect(leftMargin, curY, contentWidth, 5.2, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(leftMargin, curY, contentWidth, 5.2, 'S');

    // Earnings side
    if (e.name) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(30, 41, 59);
      doc.text(e.name, leftMargin + 4, curY + 3.7);
      doc.text(`₹${(e.val || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, midX - 4, curY + 3.7, { align: 'right' });
    }

    // Deductions side
    if (d.name) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(30, 41, 59);
      doc.text(d.name, midX + 4, curY + 3.7);
      doc.text(`₹${(d.val || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, pageWidth - leftMargin - 4, curY + 3.7, { align: 'right' });
    }

    curY += 5.2;
  }

  // Totals Row
  doc.setFillColor(241, 245, 249);
  doc.rect(leftMargin, curY, contentWidth, 6, 'F');
  doc.setDrawColor(203, 213, 225);
  doc.rect(leftMargin, curY, contentWidth, 6, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);
  doc.text('TOTAL GROSS REMUNERATION', leftMargin + 4, curY + 4.2);
  doc.text(`₹${payroll.gross.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, midX - 4, curY + 4.2, { align: 'right' });

  doc.text('TOTAL DEDUCTIONS', midX + 4, curY + 4.2);
  doc.text(`₹${payroll.totalDeductions.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, pageWidth - leftMargin - 4, curY + 4.2, { align: 'right' });
  curY += 8;

  // 4. Net Salary Callout Box
  doc.setFillColor(240, 253, 244);
  doc.setDrawColor(187, 247, 208);
  doc.roundedRect(leftMargin, curY, contentWidth, 12, 1.5, 1.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(22, 101, 52);
  doc.text('NET SALARY PAYABLE (TAKE HOME):', leftMargin + 4, curY + 5);
  doc.setFontSize(11);
  doc.text(`₹${payroll.netSalary.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, pageWidth - leftMargin - 4, curY + 6, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(21, 128, 61);
  doc.text(`Amount in words: ${payroll.netSalaryInWords}`, leftMargin + 4, curY + 9.5);
  curY += 15;

  // 5. Payment status & Reference
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text('Payment Mode: Direct Bank Transfer (NEFT/RTGS)   |   Status: Disbursed & Reconciled   |   Ref: HDFCN26083189201', leftMargin, curY);
  curY += 12;

  // 6. Signatures
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('TASLA SOFT Payroll Management', leftMargin, curY);
  doc.text('Authorized Signatory', pageWidth - leftMargin - 40, curY);
  curY += 4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text('Finance & Accounts Directorate • System Generated', leftMargin, curY);
  doc.text('Corporate Seal & Stamp', pageWidth - leftMargin - 40, curY);

  const safeName = employee.name.replace(/[^a-zA-Z0-9]/g, '_');
  doc.save(`Payslip_${employee.id}_${month}_${year}_${safeName}.pdf`);
}

