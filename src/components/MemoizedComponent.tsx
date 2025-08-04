import React, { memo, ComponentType } from "react";
import { usePerformance } from "../hooks/usePerformance";

interface MemoizedComponentProps {
  componentName: string;
  children: React.ReactNode;
}

const MemoizedComponent = memo<MemoizedComponentProps>(
  ({ componentName, children }) => {
    usePerformance(componentName);
    return <>{children}</>;
  }
);

MemoizedComponent.displayName = "MemoizedComponent";

// Higher-order component for wrapping components with memo and performance tracking
export function withMemo<T extends object>(
  Component: ComponentType<T>,
  componentName: string
): ComponentType<T> {
  const WrappedComponent = memo<T>((props: T) => {
    usePerformance(componentName);
    return <Component {...props} />;
  });

  WrappedComponent.displayName = `Memoized(${componentName})`;
  return WrappedComponent;
}

export default MemoizedComponent;
