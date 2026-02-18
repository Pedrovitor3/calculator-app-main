import type { FC, PropsWithChildren } from "react";
import styles from "./canvas.module.css";

/** This interface holds the configurations available for the `Canvas` component. */
interface CanvasConfigProps {
  /** The `width` of the Canvas */
  width?: string | number;
  /** The `height` of the Canvas */
  height?: string | number;
  /**
   * This is the minimum width of the container
   */
  minWidth?: string | number;
  /** This is the `width` of the container that wraps the children of this component. It´s mandatory. */
  maxWidth?: string | number;
  /** This is the `min height` of the container that wraps the children of this component. It´s mandatory. */
  minHeight?: string | number;
  /**
   * This is the precise height of the contaienr
   */
  maxHeight?: string | number;
  /** Specifies the background color of the container. */
  backgroundColor?: string;
  /** Specifies the background color of the container when hovered. */
  hoverColor?: string;
  /** Defines the border style for the container. */
  border?: string;
  /** Sets the padding inside the container, creating space around its content. */
  padding?: string | number;
  /** Specifies the border radius for the container, allowing for rounded corners. */
  borderRadius?: string | number;
  /** Sets the overflow behavior of the component */
  overflow?: string;
}
/**
 * * This interface holds the props for the `Canvas` component. It extends the
 *`PropsWithChildren` from React to allow the caller to provide children for this component. */
interface CanvasProps extends PropsWithChildren {
  /** Optional width and height configurations. */
  config?: CanvasConfigProps;
}

/**
 * The `Canvas` component is a flexible container that can be used to render content with configurable dimensions.
 * The `children` are rendered inside the container, which applies specific styles via CSS.
 *
 * @example
 * <Canvas size={Sizes.Medium} config={{ width: '100px', height: '300px' }}>
 *   <p>Content inside the Canvas</p>
 * </Canvas>
 */

export const Canvas: FC<CanvasProps> = ({ config, children }) => {
  return (
    <div
      className={styles.canvas}
      data-hover={config?.hoverColor ? true : undefined}
      style={
        {
          width: config?.width,
          minWidth: config?.minWidth,
          maxWidth: config?.maxWidth,
          height: config?.height,
          minHeight: config?.minHeight,
          maxHeight: config?.maxHeight,
          border: config?.border,
          padding: config?.padding,
          borderRadius: config?.borderRadius,
          overflow: config?.overflow,
          "--background-color": config?.backgroundColor,
          "--hover-color": config?.hoverColor,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } as any
      }
    >
      {children}
    </div>
  );
};
