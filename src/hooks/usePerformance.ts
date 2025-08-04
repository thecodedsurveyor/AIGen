import { useEffect, useRef } from "react";

interface PerformanceMetrics {
  renderTime: number;
  memoryUsage?: number;
  timestamp: number;
}

export const usePerformance = (componentName: string) => {
  const startTime = useRef<number>(performance.now());
  const metrics = useRef<PerformanceMetrics[]>([]);

  useEffect(() => {
    const endTime = performance.now();
    const renderTime = endTime - startTime.current;

    const metric: PerformanceMetrics = {
      renderTime,
      timestamp: Date.now(),
    };

    // Get memory usage if available
    if ("memory" in performance) {
      const memory = (performance as any).memory;
      metric.memoryUsage = memory.usedJSHeapSize / 1024 / 1024; // MB
    }

    metrics.current.push(metric);

    // Log performance data in development
    if (import.meta.env.DEV) {
      console.log(
        `🚀 ${componentName} render time:`,
        renderTime.toFixed(2),
        "ms"
      );
      if (metric.memoryUsage) {
        console.log(`💾 Memory usage:`, metric.memoryUsage.toFixed(2), "MB");
      }
    }

    // Reset timer for next render
    startTime.current = performance.now();
  });

  const getAverageRenderTime = () => {
    if (metrics.current.length === 0) return 0;
    const total = metrics.current.reduce((sum, m) => sum + m.renderTime, 0);
    return total / metrics.current.length;
  };

  const getMetrics = () => metrics.current;

  return {
    getAverageRenderTime,
    getMetrics,
  };
};
