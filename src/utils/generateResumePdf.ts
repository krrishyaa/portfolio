/**
 * Triggers download of the exact static resume PDF hosted at /Krrish_Resume.pdf.
 */
export function triggerResumeDownload(): void {
  const a = document.createElement('a');
  a.href = '/Krrish_Resume.pdf';
  a.download = 'Krrish_Resume.pdf';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
