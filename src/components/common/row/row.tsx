import { type ElementRef, type PropsWithChildren, forwardRef } from "react";
import { Row as RowAntd } from "antd";
import type { RowProps as RowPropsAntd } from "antd";

/** This interface exports one prop that the caller can use. */
interface RowProps extends PropsWithChildren, RowPropsAntd {}

export const Row = forwardRef<ElementRef<typeof RowAntd>, RowProps>(
  ({ children, ...props }, ref) => {
    return (
      <RowAntd ref={ref} {...props}>
        {children}
      </RowAntd>
    );
  }
);
