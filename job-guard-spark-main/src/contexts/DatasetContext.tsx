import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import Papa from "papaparse";
import { generateSampleDataset, JobRecord } from "../utils/sampleDataGenerator";

interface DatasetContextType {
  dataset: JobRecord[];
  isLoading: boolean;
  loadCSV: (file: File) => void;
  loadSample: () => void;
  clearDataset: () => void;
  getSimilarityScore: (title: string) => { score: number; count: number; fraudRate: number };
  analytics: {
    total: number;
    fraudCount: number;
    legitCount: number;
    fraudRate: number;
    statsByExperience: { name: string; value: number; count: number }[];
    statsByEmploymentType: { name: string; value: number; count: number }[];
    topPatterns: { name: string; count: number }[];
  } | null;
}

const DatasetContext = createContext<DatasetContextType | undefined>(undefined);

export const DatasetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dataset, setDataset] = useState<JobRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadCSV = useCallback((file: File) => {
    setIsLoading(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: (results) => {
        // Map common Kaggle EMSCAD columns if they exist
        const mappedData = results.data.map((row: any) => ({
          title: row.title || row.job_title || "Unknown Title",
          company_profile: row.company_profile || "",
          description: row.description || "",
          requirements: row.requirements || "",
          employment_type: row.employment_type || "N/A",
          required_experience: row.required_experience || "N/A",
          fraudulent: row.fraudulent === 1 || row.fraudulent === "1" ? 1 : 0
        }));
        setDataset(mappedData);
        setIsLoading(false);
      },
      error: (error) => {
        console.error("Error parsing CSV:", error);
        setIsLoading(false);
      }
    });
  }, []);

  const loadSample = useCallback(() => {
    setIsLoading(true);
    // Simulate some loading time for effect
    setTimeout(() => {
      setDataset(generateSampleDataset(800));
      setIsLoading(false);
    }, 800);
  }, []);

  const clearDataset = useCallback(() => {
    setDataset([]);
  }, []);

  const getSimilarityScore = useCallback((inputTitle: string) => {
    if (dataset.length === 0) return { score: 0, count: 0, fraudRate: 0 };
    
    const inputWords = new Set(inputTitle.toLowerCase().split(/\W+/));
    
    // Find records with similar titles
    const matches = dataset.filter(record => {
      const recordWords = record.title.toLowerCase().split(/\W+/);
      const intersection = recordWords.filter(w => inputWords.has(w));
      return (intersection.length / inputWords.size) > 0.4; // 40% overlap
    });

    if (matches.length === 0) return { score: 0, count: 0, fraudRate: 0 };

    const fraudCount = matches.filter(m => m.fraudulent === 1).length;
    const fraudRate = (fraudCount / matches.length) * 100;
    
    return { score: fraudRate / 100, count: matches.length, fraudRate };
  }, [dataset]);

  const analytics = useMemo(() => {
    if (dataset.length === 0) return null;

    const total = dataset.length;
    const fraudCount = dataset.filter(r => r.fraudulent === 1).length;
    const legitCount = total - fraudCount;
    const fraudRate = (fraudCount / total) * 100;

    // Fraud by Experience
    const expMap: Record<string, { total: number; fraud: number }> = {};
    dataset.forEach(r => {
      const exp = r.required_experience || "N/A";
      if (!expMap[exp]) expMap[exp] = { total: 0, fraud: 0 };
      expMap[exp].total++;
      if (r.fraudulent === 1) expMap[exp].fraud++;
    });
    const statsByExperience = Object.entries(expMap).map(([name, stats]) => ({
      name,
      value: Math.round((stats.fraud / stats.total) * 100),
      count: stats.total
    }));

    // Fraud by Employment Type
    const typeMap: Record<string, { total: number; fraud: number }> = {};
    dataset.forEach(r => {
      const type = r.employment_type || "N/A";
      if (!typeMap[type]) typeMap[type] = { total: 0, fraud: 0 };
      typeMap[type].total++;
      if (r.fraudulent === 1) typeMap[type].fraud++;
    });
    const statsByEmploymentType = Object.entries(typeMap).map(([name, stats]) => ({
      name,
      value: Math.round((stats.fraud / stats.total) * 100),
      count: stats.total
    }));

    // Top Fraud Titles
    const titlePatterns: Record<string, number> = {};
    dataset.filter(r => r.fraudulent === 1).forEach(r => {
      const words = r.title.toLowerCase().split(/\W+/).filter(w => w.length > 3);
      words.forEach(w => {
        titlePatterns[w] = (titlePatterns[w] || 0) + 1;
      });
    });
    const topPatterns = Object.entries(titlePatterns)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, count]) => ({ name, count }));

    return {
      total,
      fraudCount,
      legitCount,
      fraudRate,
      statsByExperience,
      statsByEmploymentType,
      topPatterns
    };
  }, [dataset]);

  const value = useMemo(() => ({
    dataset,
    isLoading,
    loadCSV,
    loadSample,
    clearDataset,
    getSimilarityScore,
    analytics
  }), [dataset, isLoading, loadCSV, loadSample, clearDataset, getSimilarityScore, analytics]);

  return <DatasetContext.Provider value={value}>{children}</DatasetContext.Provider>;
};

export const useDataset = () => {
  const context = useContext(DatasetContext);
  if (!context) throw new Error("useDataset must be used within a DatasetProvider");
  return context;
};
