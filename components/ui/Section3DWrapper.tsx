import React from "react";

interface Section3DWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  delay?: number;
}

export const Section3DWrapper: React.FC<Section3DWrapperProps> = ({ children, id, className = "" }) => (
  <div id={id} className={`relative scroll-mt-24 ${className}`}>
    {children}
  </div>
);

export default Section3DWrapper;
