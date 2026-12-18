import { DEVELOPMENT_NOTES, EDUCATION, EXPERIENCE, PROFILE, SKILLS } from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/–|—/g, '-')
    .replace(/·/g, '|')
    .replace(/’|‘/g, "'")
    .replace(/“|”/g, '"')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildResumePdfBlob(): Blob {
  const pageWidth = 612;
  const pageHeight = 792;
  const marginX = 50;
  let y = 738;

  const commands: string[] = [];

  const drawText = (
    text: string,
    x: number,
    posY: number,
    size: number,
    font: 'F1' | 'F2',
    gray = 0.08
  ) => {
    const safe = escapePdfText(text);
    commands.push(
      `BT /${font} ${size} Tf ${gray.toFixed(2)} g 1 0 0 1 ${x} ${posY} Tm (${safe}) Tj ET`
    );
  };

  const drawRule = (posY: number, gray = 0.78, width = 0.6) => {
    commands.push(
      `${width} w ${gray.toFixed(2)} G ${marginX} ${posY} m ${pageWidth - marginX} ${posY} l S`
    );
  };

  // Header
  drawText(PROFILE.name, marginX, y, 22, 'F2', 0.05);
  y -= 17;
  drawText(PROFILE.title, marginX, y, 10, 'F1', 0.28);
  y -= 14;
  drawText(`${PROFILE.email} | linkedin.com/in/ajithkumar-s-7383451ba`, marginX, y, 9, 'F1', 0.36);
  y -= 14;
  drawRule(y, 0.25, 0.9);
  y -= 22;

  // Profile Summary
  drawText('PROFILE SUMMARY', marginX, y, 9, 'F2', 0.15);
  y -= 15;
  const summaryLines = wrapText(`${PROFILE.aboutParagraphs[0]} ${PROFILE.aboutParagraphs[1]}`, 96);
  for (const line of summaryLines) {
    drawText(line, marginX, y, 9.5, 'F1', 0.2);
    y -= 13.5;
  }
  y -= 14;

  // Role-Wise Experience
  drawRule(y, 0.82, 0.5);
  y -= 20;
  drawText('PROFESSIONAL EXPERIENCE (ROLE-WISE)', marginX, y, 9, 'F2', 0.15);
  y -= 18;

  for (const item of EXPERIENCE) {
    drawText(item.role, marginX, y, 10.8, 'F2', 0.06);
    y -= 13;
    drawText(`${item.market} | ${item.track}`, marginX, y, 8.9, 'F1', 0.35);
    y -= 13;
    const descLines = wrapText(item.summary, 96);
    for (const line of descLines) {
      drawText(line, marginX, y, 9.3, 'F1', 0.22);
      y -= 12.5;
    }
    y -= 12;
  }

  // Skills
  drawRule(y, 0.82, 0.5);
  y -= 20;
  drawText('SKILLS & KNOWLEDGE', marginX, y, 9, 'F2', 0.15);
  y -= 15;
  const skillText = SKILLS.map((s) => s.name).join('  |  ');
  const skillLines = wrapText(skillText, 96);
  for (const line of skillLines) {
    drawText(line, marginX, y, 9.2, 'F1', 0.22);
    y -= 13;
  }
  y -= 14;

  // Education
  drawRule(y, 0.82, 0.5);
  y -= 20;
  drawText('EDUCATION', marginX, y, 9, 'F2', 0.15);
  y -= 16;
  for (const edu of EDUCATION) {
    drawText(edu.degree, marginX, y, 10, 'F2', 0.08);
    y -= 12.5;
    drawText(edu.institution, marginX, y, 9, 'F1', 0.35);
    y -= 14;
  }
  y -= 8;

  // Additional Notes
  drawRule(y, 0.82, 0.5);
  y -= 20;
  drawText('ADDITIONAL NOTES', marginX, y, 9, 'F2', 0.15);
  y -= 15;
  const noteLines = wrapText(DEVELOPMENT_NOTES[2].description, 96);
  for (const line of noteLines) {
    drawText(line, marginX, y, 9.0, 'F1', 0.28);
    y -= 12.5;
  }

  const streamContent = commands.join('\n');
  const encoder = new TextEncoder();

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n`,
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${encoder.encode(streamContent).length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadResumePdf(): void {
  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Ajith-Kumar-Resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
