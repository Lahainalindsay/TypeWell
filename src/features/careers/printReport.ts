export function printProfessionalReport(report: HTMLElement | null) {
  if (!report) return;
  document.body.classList.add("pc-print-report");
  report.classList.add("pc-print-target");
  try {
    window.print();
  } finally {
    report.classList.remove("pc-print-target");
    document.body.classList.remove("pc-print-report");
  }
}
