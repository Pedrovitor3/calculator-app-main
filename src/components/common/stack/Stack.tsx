import { Stack as StackMantine } from "@mantine/core";
import type { StackProps as StackPropsMantine } from "@mantine/core";
import type { FC } from "react";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface StackProps extends StackPropsMantine {}

export const Stack: FC<StackProps> = (props) => {
  return <StackMantine {...props} />;
};
