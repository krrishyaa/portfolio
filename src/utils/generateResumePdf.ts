/**
 * Generates a valid, clean, single-page PDF 1.4 binary for Krrish's resume
 * using standard Helvetica / Helvetica-Bold fonts so every PDF viewer renders it sharply.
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
  const margin = 50;
  let cursorY = 748;

  const drawText = ({ text, x, y, size, bold = false, color = [0.08, 0.08, 0.08] }: TextLine) => {
    const font = bold ? '/F2' : '/F1';
    ops.push(
      `BT ${color[0].toFixed(3)} ${color[1].toFixed(3)} ${color[2].toFixed(3)} rg ${font} ${size} Tf 1 0 0 1 ${x} ${y} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (y: number, color: [number, number, number] = [0.85, 0.85, 0.85]) => {
    ops.push(
      `q ${color[0].toFixed(3)} ${color[1].toFixed(3)} ${color[2].toFixed(3)} RG 0.8 w ${margin} ${y} m ${612 - margin} ${y} l S Q`
    );
  };

  const sectionHeader = (title: string) => {
    cursorY -= 14;
    drawText({ text: title, x: margin, y: cursorY, size: 11, bold: true, color: [0.16, 0.34, 0.85] });
    cursorY -= 6;
    drawRule(cursorY, [0.16, 0.34, 0.85]);
    cursorY -= 16;
  };

  // Header
  drawText({ text: 'KRRISH', x: margin, y: cursorY, size: 22, bold: true, color: [0.08, 0.08, 0.08] });
  cursorY -= 18;
  drawText({
    text: 'Software Engineer | Full-Stack & Backend Systems Developer',
    x: margin,
    y: cursorY,
    size: 11,
    bold: true,
    color: [0.16, 0.34, 0.85],
  });
  cursorY -= 15;
  drawText({
    text: 'India  |  ktkrrish1805@gmail.com  |  github.com/krrishyaa  |  linkedin.com/in/krrishyaa',
    x: margin,
    y: cursorY,
    size: 9.5,
    color: [0.32, 0.32, 0.32],
  });
  cursorY -= 10;
  drawRule(cursorY);
  cursorY -= 16;

  // Summary
  const summaryLines = wrapText(
    "Computer Science & Engineering student building backend systems, APIs, and AI-powered applications. Focused on taking ideas from scratch to working software that solves real problems.",
    88
  );
  for (const line of summaryLines) {
    drawText({ text: line, x: margin, y: cursorY, size: 9.5, color: [0.2, 0.2, 0.2] });
    cursorY -= 13;
  }

  // Experience
  sectionHeader('EXPERIENCE & TRAINING');
  const exp = [
    {
      title: 'AI/ML Intern - UptoSkills (Jul 2026 - Oct 2026)',
      bullets: [
        'Developed automated document-generation workflows for HR management, candidate data mapping, and offer letter automation.',
        'Integrated an AI-powered chatbot into an LMS for technical information retrieval using LLMs.',
      ],
    },
    {
      title: 'AI Trainee - Samsung Innovation Campus (Oct 2025 - Mar 2026)',
      bullets: [
        'Completed structured applied Artificial Intelligence & Machine Learning engineering training.',
      ],
    },
    {
      title: 'Full-Stack & Backend Builder (Ongoing)',
      bullets: [
        'Designing RESTful APIs, relational databases, and intelligent full-stack systems.',
      ],
    },
  ];
  for (const item of exp) {
    drawText({ text: item.title, x: margin, y: cursorY, size: 10, bold: true });
    cursorY -= 13;
    for (const b of item.bullets) {
      const wrapped = wrapText('- ' + b, 86);
      for (const l of wrapped) {
        drawText({ text: l, x: margin + 8, y: cursorY, size: 9.2, color: [0.22, 0.22, 0.22] });
        cursorY -= 12.5;
      }
    }
    cursorY -= 4;
  }

  // Technical Skills
  sectionHeader('TECHNICAL SKILLS');
  const skills = [
    'Languages: Python, C++, JavaScript, SQL',
    'Frameworks & Libraries: Django, FastAPI, Flask',
    'Databases: PostgreSQL, SQLite, Supabase',
    'Tools: Git, GitHub, Postman, Linux',
    'Engineering Expertise: Backend, Full-Stack, API Development, Database Design, AI Integration, Automation',
  ];
  for (const s of skills) {
    const wrapped = wrapText(s, 88);
    for (const l of wrapped) {
      drawText({ text: l, x: margin, y: cursorY, size: 9.5, color: [0.15, 0.15, 0.15] });
      cursorY -= 13;
    }
  }

  // Selected Projects
  sectionHeader('SELECTED PROJECTS');
  const projects = [
    'DevSphere - Developer workspace & live collaboration hub with structured APIs and activity feeds.',
    'SeatFlow - Smart seat & venue booking engine with transactional seat locking and interactive grid.',
    'NetGuard - Dark-mode network security & traffic monitor with real-time telemetry and anomaly alerts.',
    'CivicOS - Multi-agent smart city AI prototype optimizing emergency routing (Far Away Hackathon, Zuup).',
    'MoonKnight - Dark-mode AI intelligence assistant for context retrieval and workflow automation.',
  ];
  for (const p of projects) {
    const wrapped = wrapText('- ' + p, 88);
    for (const l of wrapped) {
      drawText({ text: l, x: margin, y: cursorY, size: 9.3, color: [0.18, 0.18, 0.18] });
      cursorY -= 12.5;
    }
  }

  // Hackathons & Competitions
  sectionHeader('HACKATHONS & COMPETITIONS');
  const hacks = [
    '7th Place Overall, 36-Hour Hackathon (Shivalik College) - Built & pitched prototype in 36 hours.',
    'Finalist, HackRust 1.0 (DCRUST) - Qualified for national offline round as Team SIETians Lead.',
    'Participant, Bharatiya Antariksh Hackathon (ISRO / Hack2Skill) - Lunar ice & safe landing AI.',
    'Competitor - QuantCraft (Galgotias University) & Codorra 2026.',
  ];
  for (const h of hacks) {
    const wrapped = wrapText('- ' + h, 88);
    for (const l of wrapped) {
      drawText({ text: l, x: margin, y: cursorY, size: 9.2, color: [0.2, 0.2, 0.2] });
      cursorY -= 12.5;
    }
  }

  const streamContent = ops.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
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
