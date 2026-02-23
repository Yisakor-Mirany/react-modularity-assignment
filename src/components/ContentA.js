import React from "react";
import { Button } from "./SharedComponents";

export function ContentA() {
  return (
    <div>
      <h2>Content A</h2>
      <p>This component uses named exports.</p>
      <Button label="Content A Button Clicked" />
    </div>
  );
}