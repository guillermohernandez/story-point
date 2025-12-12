import React from "react";
import { useState } from "react";

function PointSelector() {
  const [selectedPoints, setSelectedPoints] = useState("");

  return (
    <div>
      <td>
        <select
          className="form-select"
          aria-label="Points"
          value={selectedPoints}
          onChange={(e) => setSelectedPoints(e.target.value)}
        >
          <option value="">Choose your points</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="5">5</option>
          <option value="8">8</option>
          <option value="13">13</option>
        </select>
      </td>

      {selectedPoints && <p>Selected value: {selectedPoints}</p>}
    </div>
  );
}

/* <div class="card">
  <div class="card-header">Total Estimated Amount</div>
  <div class="card-body">
    <p class="card-text" id="estimatedAmount"></p>
  </div>
</div>

<div class="card mt-3">
  <div class="card-header">Cycle Set</div>
  <div class="card-body">
    <p class="card-text">
      <input />
    </p>
  </div>
</div>

<div class="card">
  <div class="card-header">Cycle</div>
  <div class="card-body">
    <p class="card-text">
      <input />
    </p>
  </div>
</div>

<div class="card">
  <div class="card-header">Team</div>
  <div class="card-body">
    <p class="card-text">
      <input />
    </p>
  </div>
</div> */

export default PointSelector;
