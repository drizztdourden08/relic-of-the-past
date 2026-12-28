/* @layer renderer-app @kind constants */
interface ToolStatus {
  status: string;
  from: number;
}

const TOOL_STATUS: Readonly<Record<string, readonly ToolStatus[]>> = {
  'Power Glove': [{ status: 'gloves', from: 1 }],
  "Titan's Mitt": [{ status: 'gloves', from: 2 }],
  'Magic Hammer': [{ status: 'hammer', from: 1 }],
  'Pegasus Boots': [{ status: 'boots', from: 1 }],
  'Lamp or Fire Rod': [{ status: 'lamp', from: 1 }, { status: 'fire-rod', from: 1 }],
  'Bombs': [{ status: 'bombs', from: 1 }],
};

export { TOOL_STATUS };
