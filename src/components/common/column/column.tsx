import { Col as ColAntd } from "antd";
import type { FC, PropsWithChildren } from "react";
import type { ColProps as ColPropsAntd } from "antd";

interface ColumnProps extends PropsWithChildren, ColPropsAntd {}

export const Column: FC<ColumnProps> = ({ children, ...props }) => {
  return <ColAntd {...props}>{children}</ColAntd>;
};
