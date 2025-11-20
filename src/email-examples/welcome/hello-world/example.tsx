import { Html, Button, Text } from "@react-email/components";
import * as React from "react";

export default function HelloWorldEmail() {
  return (
    <Html lang="en">
      <Text>Hello World</Text>
      <Button href="https://example.com" style={{ color: "#61dafb" }}>
        Click me
      </Button>
    </Html>
  );
}
