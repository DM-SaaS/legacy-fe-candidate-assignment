import * as React from "react";
import { cn } from "../../lib/utils";

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "flex items-center gap-2 leading-none font-normal select-none text-neutral-label group-data-[disabled=true]:cant-click peer-disabled:cant-click",
        className
      )}
      {...props}
    />
  )
);
Label.displayName = "Label";
