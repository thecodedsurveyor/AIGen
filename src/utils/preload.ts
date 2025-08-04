// Preload critical resources for better performance
export const preloadCriticalResources = () => {
  // Preload critical images
  const criticalImages = [
    "/src/assets/Angel.webp",
    "/src/assets/ELf.webp",
    "/src/assets/Heroine.webp",
    "/src/assets/vampire.webp",
    "/src/assets/Witch.webp",
  ];

  criticalImages.forEach((src) => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = src;
    document.head.appendChild(link);
  });

  // Preload critical fonts if any
  const criticalFonts: string[] = [
    // Add any critical fonts here
  ];

  criticalFonts.forEach((font) => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "font";
    link.href = font;
    link.crossOrigin = "anonymous";
    document.head.appendChild(link);
  });
};

// Preload route components
export const preloadRoute = (routePath: string) => {
  const routeMap: Record<
    string,
    () => Promise<{ default: React.ComponentType }>
  > = {
    "/": () => import("../pages/Homepage"),
    "/about": () => import("../pages/AboutPage"),
    "/services": () => import("../pages/ServicesPage"),
    "/pricing": () => import("../pages/PricingPage"),
  };

  const preloadFn = routeMap[routePath];
  if (preloadFn) {
    preloadFn();
  }
};

// Preload on hover for better UX
export const preloadOnHover = (routePath: string) => {
  const preloadFn = () => preloadRoute(routePath);

  return {
    onMouseEnter: preloadFn,
    onFocus: preloadFn,
  };
};
