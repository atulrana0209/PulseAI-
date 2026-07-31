import { useState, useEffect } from 'react';
import { reportRepository } from '../data/reportRepository';
import { HealthReportData } from '../domain/reportTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export const useReportViewModel = () => {
  const [report, setReport] = useState<HealthReportData | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadReport = async () => {
    setIsLoading(true);
    try {
      const data = await reportRepository.getLatestReport();
      setReport(data);
    } finally {
      setIsLoading(false);
    }
  };

  const exportPdf = async () => {
    if (!report) return;

    triggerHaptic('heavy');
    setIsExporting(true);
    setError(null);
    try {
      await reportRepository.exportReportToPdf(report);
      triggerHaptic('success');
    } catch (e: any) {
      triggerHaptic('error');
      setError('PDF export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => {
    loadReport();
  }, []);

  return {
    report,
    isExporting,
    isLoading,
    error,
    exportPdf,
  };
};
