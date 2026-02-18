import { Canvas } from "../../common/canvas/Canvas";
import { Column } from "../../common/column/column";
import { Row } from "../../common/row/row";
import { Stack } from "../../common/stack/Stack";

export const Caulculator = () => {
  return (
    <Canvas config={{ height: "50vh", width: "50vw" }}>
      <Stack h={"100%"} w={"100%"}>
        {/**HEADER */}
        <Row style={{ backgroundColor: "blue" }}>
          <Column span={12} style={{ backgroundColor: "orange" }}>
            Column 1
          </Column>
          <Column span={12} style={{ backgroundColor: "orange" }}>
            Column 2
          </Column>
        </Row>
        {/**RESULT VIEW */}
        <Row>
          <Column span={24} style={{ backgroundColor: "green" }}>
            Single Column
          </Column>
        </Row>
        {/**KEYBOARD */}
        <Stack>
          <Row>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 1
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 2
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 3
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 4
            </Column>
          </Row>
          <Row>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 1
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 2
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 3
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 4
            </Column>
          </Row>
          <Row>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 1
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 2
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 3
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 4
            </Column>
          </Row>
          <Row>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 1
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 2
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 3
            </Column>
            <Column span={6} style={{ backgroundColor: "red" }}>
              Column 4
            </Column>
          </Row>
          <Row>
            <Column span={12} style={{ backgroundColor: "red" }}>
              Column 1
            </Column>
            <Column span={12} style={{ backgroundColor: "red" }}>
              Column 2
            </Column>
          </Row>
        </Stack>
      </Stack>
    </Canvas>
  );
};
