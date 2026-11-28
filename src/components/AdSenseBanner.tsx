import React from 'react';

/**
 * AdSenseBanner (Deprecated in favor of Google Auto Ads)
 * Returns null to allow Google Auto Ads to autonomously place high-performing,
 * responsive ads across the site without layout shift or manual push errors.
 */
export const AdSenseBanner: React.FC<{
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  [key: string]: unknown;
}> = () => null;

export default AdSenseBanner;
