export const approvalStages = [
  { tool: "Power Apps", offering: "Power Apps", asset: "power-apps.svg", task: "Request", status: "Draft", verb: "Submit sample request" },
  { tool: "Power Automate", offering: "Power Automate", asset: "power-automate.svg", task: "Approval", status: "Awaiting approval", verb: "Approve request" },
  { tool: "Power BI", offering: "Power BI reporting", asset: "power-bi.svg", task: "Report", status: "Approved", verb: "Start over" },
] as const;
