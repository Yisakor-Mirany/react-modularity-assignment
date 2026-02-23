import React from "react";
import { Button } from "./SharedComponents";

export function ContentB() {
  return (
    <div>
      <h2>Content B</h2>
      <p>This component also uses named exports.</p>
      <Button label="Content B Button Clicked" />
    </div>
  );
}