import React from "react";

interface SectionBadgeProps {
  number?: string;
  title: string;
  className?: string;
}

export const SectionBadge: React.FC<SectionBadgeProps> = ({
  number,
  title,
  className = "",
}) => {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {number && (
        <span className="inline-flex items-center justify-center px-2.5 py-1 text-xs font-medium text-muted border border-dark-border rounded-md">
          {number}
        </span>
      )}
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-primary">
        {title}
      </h2>
      <div className="h-px w-12 bg-dark-border ml-2 hidden sm:block" />
    </div>
  );
};

export default SectionBadge;
