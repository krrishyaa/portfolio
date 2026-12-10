import {
  EDUCATION_INFO,
  RESUME_CONTACT_LINE,
  RESUME_EXPERIENCE,
  RESUME_HACKATHONS_AND_CERTS,
  RESUME_PROJECTS,
  RESUME_SUMMARY,
  RESUME_TAGLINE,
  SKILL_GROUPS,
} from '../data/portfolioData';

/**
 * Generates a valid, clean, single-page PDF 1.4 binary for Krrish's resume
 * using standard Helvetica / Helvetica-Bold / Helvetica-Oblique fonts.
 */

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^\x20-\x7E]/g, ' ');
}

interface TextLine {
  text: string;
  x: number;
  y: number;
  size: number;
  bold?: boolean;
  italic?: boolean;
  color?: [number, number, number];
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

export function buildKrrishResumePdfBlob(): Blob {
  const ops: string[] = [];
  const margin = 38;
  const rightEdge = 612 - margin;
  let cursorY = 758;

  const drawText = ({
    text,
    x,
    y,
    size,
    bold = false,
    italic = false,
    color = [0.08, 0.08, 0.08],
  }: TextLine) => {
    const font = bold ? '/F2' : italic ? '/F3' : '/F1';
    ops.push(
      `BT ${color[0].toFixed(3)} ${color[1].toFixed(3)} ${color[2].toFixed(3)} rg ${font} ${size} Tf 1 0 0 1 ${x} ${y.toFixed(2)} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (y: number, color: [number, number, number] = [0.78, 0.78, 0.78]) => {
    ops.push(
      `q ${color[0].toFixed(3)} ${color[1].toFixed(3)} ${color[2].toFixed(3)} RG 0.6 w ${margin} ${y.toFixed(2)} m ${rightEdge} ${y.toFixed(2)} l S Q`
    );
  };

  const sectionHeader = (title: string) => {
    cursorY -= 8;
    drawText({ text: title, x: margin, y: cursorY, size: 9.2, bold: true, color: [0.1, 0.14, 0.28] });
    cursorY -= 3.5;
    drawRule(cursorY, [0.22, 0.28, 0.48]);
    cursorY -= 11;
  };

  // Header
  drawText({ text: 'KRRISH', x: 280, y: cursorY, size: 17, bold: true, color: [0.08, 0.08, 0.08] });
  cursorY -= 12.5;
  drawText({
    text: RESUME_TAGLINE,
    x: 168,
    y: cursorY,
    size: 9,
    bold: true,
    color: [0.16, 0.34, 0.85],
  });
  cursorY -= 11;
  drawText({
    text: RESUME_CONTACT_LINE,
    x: margin + 12,
    y: cursorY,
    size: 7.6,
    color: [0.28, 0.28, 0.28],
  });
  cursorY -= 5;

  // Summary
  sectionHeader('SUMMARY');
  for (const line of wrapText(RESUME_SUMMARY, 114)) {
    drawText({ text: line, x: margin, y: cursorY, size: 8.1, color: [0.16, 0.16, 0.16] });
    cursorY -= 10.2;
  }

  // Education
  sectionHeader('EDUCATION');
  drawText({
    text: `${EDUCATION_INFO.institution} (${EDUCATION_INFO.period})`,
    x: margin,
    y: cursorY,
    size: 8.4,
    bold: true,
  });
  cursorY -= 10.2;
  drawText({
    text: EDUCATION_INFO.degree,
    x: margin,
    y: cursorY,
    size: 8.0,
    italic: true,
    color: [0.22, 0.22, 0.22],
  });
  cursorY -= 9;

  // Experience
  sectionHeader('EXPERIENCE');
  for (const item of RESUME_EXPERIENCE) {
    drawText({
      text: `${item.role} | ${item.org} (${item.period})`,
      x: margin,
      y: cursorY,
      size: 8.4,
      bold: true,
    });
    cursorY -= 10.2;
    for (const b of item.bullets) {
      for (const line of wrapText(`- ${b}`, 110)) {
        drawText({ text: line, x: margin + 6, y: cursorY, size: 7.9, color: [0.18, 0.18, 0.18] });
        cursorY -= 9.6;
      }
    }
  }

  // Projects
  sectionHeader('PROJECTS');
  for (const proj of RESUME_PROJECTS) {
    drawText({
      text: `${proj.name} - ${proj.subtitle}  [${proj.tech}]`,
      x: margin,
      y: cursorY,
      size: 8.2,
      bold: true,
      color: [0.08, 0.08, 0.08],
    });
    cursorY -= 10;
    for (const b of proj.bullets) {
      for (const line of wrapText(`- ${b}`, 112)) {
        drawText({ text: line, x: margin + 6, y: cursorY, size: 7.8, color: [0.18, 0.18, 0.18] });
        cursorY -= 9.4;
      }
    }
    cursorY -= 2.5;
  }

  // Technical Skills
  sectionHeader('TECHNICAL SKILLS');
  for (const group of SKILL_GROUPS) {
    for (const line of wrapText(`${group.label}: ${group.items}`, 114)) {
      drawText({ text: line, x: margin, y: cursorY, size: 7.9, color: [0.16, 0.16, 0.16] });
      cursorY -= 9.6;
    }
  }

  // Hackathons, Competitions & Certifications
  sectionHeader('HACKATHONS, COMPETITIONS & CERTIFICATIONS');
  for (const entry of RESUME_HACKATHONS_AND_CERTS) {
    for (const line of wrapText(`- ${entry.label}: ${entry.detail}`, 112)) {
      drawText({ text: line, x: margin + 4, y: cursorY, size: 7.8, color: [0.18, 0.18, 0.18] });
      cursorY -= 9.4;
    }
  }

  const streamContent = ops.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >>\nendobj\n',
    `7 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerResumeDownload(): void {
  const blob = buildKrrishResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Krrish_Resume.pdf';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
