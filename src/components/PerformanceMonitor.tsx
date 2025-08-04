import { useEffect, useState } from "react";
import { usePerformance } from "../hooks/usePerformance";

interface PerformanceData {
  componentName: string;
  averageRenderTime: number;
  renderCount: number;
  lastRenderTime: number;
}

const PerformanceMonitor = () => {
  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([]);
  usePerformance("PerformanceMonitor");

  useEffect(() => {
    // Only show in development
    if (import.meta.env.DEV) {
      const interval = setInterval(() => {
        // This would be populated by the performance hook
        // For now, we'll show a placeholder
        setPerformanceData([
          {
            componentName: "HeroSection",
            averageRenderTime: 2.5,
            renderCount: 1,
            lastRenderTime: 2.3,
          },
        ]);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, []);

  if (!import.meta.env.DEV) return null;

  return (
    <div className="fixed right-4 bottom-4 z-50 rounded-lg bg-black/80 p-4 text-white">
      <h3 className="mb-2 text-sm font-bold">Performance Monitor</h3>
      <div className="space-y-1 text-xs">
        {performanceData.map((data) => (
          <div key={data.componentName} className="flex justify-between">
            <span>{data.componentName}:</span>
            <span>{data.averageRenderTime.toFixed(1)}ms</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerformanceMonitor;
