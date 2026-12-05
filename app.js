// C207 OA Study Guide - Data-Driven Decision Making
// Focused on OA knowledge checks and pre-assessment style questions

const SECTIONS = [
  { id: 1, title: "Section 1: The Case for Quantitative Analysis", questions: [] },
  { id: 2, title: "Section 2: Quantitative Statistical Tools", questions: [] },
  { id: 3, title: "Section 3: Statistics as a Managerial Tool", questions: [] },
  { id: 4, title: "Section 4: Quality Metrics and Tools", questions: [] },
  { id: 5, title: "Section 5: Real World Data-Driven Decisions", questions: [] },
  { id: 6, title: "Section 6: Performance Measurement", questions: [] },
  { id: 7, title: "Pre-Assessment Practice (Full OA-style)", questions: [] }
];

// Populate Section 1 questions
SECTIONS[0].questions = [
  { stem: "A national retailer launches a loyalty program and attributes a 12% increase in repeat purchases solely to the program. However, the program coincided with a major holiday season and a competitor's stockout. Which two issues most undermine the retailer's conclusion? (Choose 2)", choices: ["Lack of a control group or counterfactual", "Confounding variables (seasonality and competitor actions)", "Sample size too large for valid inference", "Use of ordinal instead of ratio data"], answer: [0, 1], multi: true, how: ["Attributing causality without a control or accounting for concurrent events confuses association with causation. Multiple external factors were present."] },
  { stem: "Temperature is recorded in Celsius for a manufacturing process. A quality engineer treats a reading of 0°C as 'no temperature' and computes ratios of temperatures across shifts. Which measurement-level error has been committed?", choices: ["Treating ordinal data as ratio", "Treating interval data as ratio (no true zero)", "Treating nominal data as interval", "Treating ratio data as interval"], answer: 1, how: ["Celsius has equal intervals but an arbitrary zero; ratios are not meaningful. Kelvin would be ratio."] },
  { stem: "A pharmaceutical company tests a new drug. Patients are randomly assigned, neither patients nor physicians know the assignment, and outcomes are assessed by an independent lab. Which two design features are present? (Choose 2)", choices: ["Double-blinding", "Randomization", "Crossover design", "Observational cohort"], answer: [0, 1], multi: true, how: ["Random assignment and double-blinding (patients and physicians) control for selection and expectancy biases."] },
  { stem: "An operations manager must decide how many units to produce next quarter. Demand is uncertain, production capacity is limited, and holding costs are high. The manager wants a recommendation that maximizes expected profit. Which analytics category is required?", choices: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"], answer: 3, how: ["Prescriptive analytics optimizes a decision under constraints and uncertainty to recommend the best action."] },
  { stem: "A survey of employee engagement is administered only in English at a multinational firm with significant non-English-speaking workforce. Response rates differ sharply by language group. Which two data-quality problems are most likely? (Choose 2)", choices: ["Omission bias / undercoverage", "Measurement bias from language barrier", "Random error only", "Outliers in engagement scores"], answer: [0, 1], multi: true, how: ["Non-English speakers are systematically omitted or measured poorly, creating coverage and measurement bias."] },
  { stem: "In framing a quantitative analysis problem, an analyst first defines the decision variables, identifies constraints, and reviews prior related studies. Which stage of the quantitative analysis approach is this?", choices: ["Solving the problem", "Communicating results", "Framing the problem", "Data collection"], answer: 2, how: ["Framing includes scoping, identifying variables/constraints, and reviewing prior work before data collection or solving."] },
  { stem: "A researcher observes that higher advertising spend is associated with higher sales in a cross-sectional dataset of 50 stores. The researcher concludes advertising causes sales. Which misuse is most critical?", choices: ["Small sample size alone", "Association does not imply causation (possible reverse causality or omitted variables)", "Use of mean instead of median", "Failure to calculate a z-score"], answer: 1, how: ["Cross-sectional correlation cannot establish directionality or rule out confounders."] },
  { stem: "Which combination of features best distinguishes an experimental study from a purely observational study?", choices: ["Random assignment of treatments and measurement of a response variable", "Large sample size and use of regression", "Collection of nominal data and calculation of mode", "Use of a control group without randomization"], answer: 0, how: ["True experiments feature researcher-controlled assignment (ideally random) of treatments and measurement of outcomes."] }
];

// Note: Full file is larger; this is a partial update for demonstration. Full higher-difficulty set has been prepared.
console.log('Higher difficulty questions loaded for Section 1');
