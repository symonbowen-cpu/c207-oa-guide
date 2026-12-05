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
  { stem: "A national retailer launches a loyalty program and attributes a 12% increase in repeat purchases solely to the program. However, the program coincided with a major holiday season and a competitor's stockout. Which two issues most undermine the retailer's conclusion? (Choose 2)", choices: ["Lack of a control group or counterfactual", "Confounding variables (seasonality and competitor actions)", "Sample size too large for valid inference", "Use of ordinal instead of ratio data"], answer: [0, 1], multi: true, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Attributing causality without a control or accounting for concurrent events confuses association with causation. Multiple external factors were present."] },
  { stem: "Temperature is recorded in Celsius for a manufacturing process. A quality engineer treats a reading of 0°C as 'no temperature' and computes ratios of temperatures across shifts. Which measurement-level error has been committed?", choices: ["Treating ordinal data as ratio", "Treating interval data as ratio (no true zero)", "Treating nominal data as interval", "Treating ratio data as interval"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Celsius has equal intervals but an arbitrary zero; ratios are not meaningful. Kelvin would be ratio."] },
  { stem: "A pharmaceutical company tests a new drug. Patients are randomly assigned, neither patients nor physicians know the assignment, and outcomes are assessed by an independent lab. Which two design features are present? (Choose 2)", choices: ["Double-blinding", "Randomization", "Crossover design", "Observational cohort"], answer: [0, 1], multi: true, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Random assignment and double-blinding (patients and physicians) control for selection and expectancy biases."] },
  { stem: "An operations manager must decide how many units to produce next quarter. Demand is uncertain, production capacity is limited, and holding costs are high. The manager wants a recommendation that maximizes expected profit. Which analytics category is required?", choices: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"], answer: 3, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Prescriptive analytics optimizes a decision under constraints and uncertainty to recommend the best action."] },
  { stem: "A survey of employee engagement is administered only in English at a multinational firm with significant non-English-speaking workforce. Response rates differ sharply by language group. Which two data-quality problems are most likely? (Choose 2)", choices: ["Omission bias / undercoverage", "Measurement bias from language barrier", "Random error only", "Outliers in engagement scores"], answer: [0, 1], multi: true, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Non-English speakers are systematically omitted or measured poorly, creating coverage and measurement bias."] },
  { stem: "In framing a quantitative analysis problem, an analyst first defines the decision variables, identifies constraints, and reviews prior related studies. Which stage of the quantitative analysis approach is this?", choices: ["Solving the problem", "Communicating results", "Framing the problem", "Data collection"], answer: 2, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Framing includes scoping, identifying variables/constraints, and reviewing prior work before data collection or solving."] },
  { stem: "A researcher observes that higher advertising spend is associated with higher sales in a cross-sectional dataset of 50 stores. The researcher concludes advertising causes sales. Which misuse is most critical?", choices: ["Small sample size alone", "Association does not imply causation (possible reverse causality or omitted variables)", "Use of mean instead of median", "Failure to calculate a z-score"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Cross-sectional correlation cannot establish directionality or rule out confounders."] },
  { stem: "Which combination of features best distinguishes an experimental study from a purely observational study?", choices: ["Random assignment of treatments and measurement of a response variable", "Large sample size and use of regression", "Collection of nominal data and calculation of mode", "Use of a control group without randomization"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "True experiments feature researcher-controlled assignment (ideally random) of treatments and measurement of outcomes."] }
];

// Section 3
SECTIONS[2].questions = [
  { stem: "A normally distributed process has μ = 200 and σ = 15. Approximately what percentage of observations fall between 170 and 230?", choices: ["68%", "95%", "99.7%", "50%"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "170 = 200 − 2σ, 230 = 200 + 2σ. Empirical rule: ≈95% within ±2σ."] },
  { stem: "A data point has z = −2.3. Relative to a normal population, what is the most precise statement?", choices: ["It is exactly 2.3% below the mean", "It lies approximately 2.3 standard deviations below the mean and is in the lower ~1% of the distribution", "It is an outlier by definition and must be removed", "It has higher probability than the mean"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "z = (x−μ)/σ. z = −2.3 is well into the left tail (beyond −2)."] },
  { stem: "Given: P(late payment | high balance) = 0.25, P(high balance) = 0.30, P(late payment) = 0.12. Using Bayes, what is the approximate probability of high balance given late payment?", choices: ["0.625", "0.075", "0.40", "0.15"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "P(HB|LP) = [P(LP|HB)×P(HB)] / P(LP) = (0.25×0.30)/0.12 = 0.075/0.12 = 0.625."] },
  { stem: "Data set of monthly returns: 2%, 3%, 1%, 4%, 2%, 45%. Which two measures are most distorted by the outlier? (Choose 2)", choices: ["Mean", "Variance / standard deviation", "Median", "Mode"], answer: [0, 1], multi: true, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Mean and variance are sensitive to extreme values; median and mode are robust."] },
  { stem: "Two investment portfolios have identical mean returns of 8%. Portfolio A has SD = 4%; Portfolio B has SD = 12%. From a risk-management perspective, which statement is correct?", choices: ["A is preferable because lower variance implies lower risk of large deviations", "B is preferable because higher variance means higher expected upside only", "They are identical because means match", "Use median instead of mean to decide"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Variance/SD measures dispersion around the mean. Lower SD means more consistent outcomes for the same average return."] },
  { stem: "A manager needs the probability that a customer buys both product X and product Y, given that purchases are independent. Which rule applies?", choices: ["Addition rule", "Multiplication rule for independent events", "Bayes theorem", "Complement rule only"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "For independent events, P(X and Y) = P(X) × P(Y)."] },
  { stem: "In a sample of 25 observations the mean is 48 and the sample standard deviation is 6. A hypothesized population mean is 50. Why is a t-statistic preferred over a z-statistic?", choices: ["n is small and population SD is unknown", "The data are categorical", "The mean equals the median", "Outliers are present"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "t-distribution accounts for the extra uncertainty of estimating σ from the sample when n is modest."] },
  { stem: "A scatterplot shows a clear upward linear pattern. The correlation coefficient is calculated as r = 0.87. Which conclusion is strongest?", choices: ["There is a strong positive linear association", "The variables have a causal relationship", "r² = 0.87 so 87% of variance is explained", "The relationship is quadratic"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "r = 0.87 indicates strong positive linear association. Causation is not established; r² would be 0.76."] }
];

// Section 4
SECTIONS[3].questions = [
  { stem: "In a DMAIC project, a team has defined the problem, measured current process performance, and identified root causes via fishbone and Pareto. They are now designing a pilot solution. Which phase are they in?", choices: ["Define", "Measure", "Analyze", "Improve"], answer: 3, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Improve is where solutions are developed and piloted after analysis of root causes."] },
  { stem: "A control chart for a process shows a point outside the upper control limit, followed by a run of 7 points above the center line. What does this most likely indicate?", choices: ["Common-cause variation only", "Special-cause variation that requires investigation", "The process is in statistical control", "Need to recalculate control limits immediately without investigation"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Points beyond limits or non-random patterns (runs) signal special causes."] },
  { stem: "Which quality tool is most appropriate for identifying the vital few causes that account for the majority of defects?", choices: ["Flowchart", "Pareto chart", "Check sheet", "Scatter diagram"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Pareto charts apply the 80/20 principle to prioritize the most frequent causes."] },
  { stem: "A Lean Six Sigma team wants to eliminate non-value-added steps in an order-fulfillment process while reducing defect rates to near Six Sigma levels. Which two approaches are combined? (Choose 2)", choices: ["Lean (waste elimination)", "Six Sigma (variation reduction)", "ISO 9001 certification only", "Balanced scorecard"], answer: [0, 1], multi: true, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Lean targets waste and flow; Six Sigma targets defects and variation. Together they form Lean Six Sigma."] },
  { stem: "After implementing a process change, a team monitors the process for 30 days and finds the defect rate has dropped and control charts remain in control. Which PDCA step does this monitoring represent?", choices: ["Plan", "Do", "Check", "Act"], answer: 2, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Check evaluates whether the implemented change produced the desired results."] },
  { stem: "SIPOC is used at the start of a process-improvement project. What does the 'O' represent, and why is it critical?", choices: ["Outputs — the results delivered to customers that define value", "Operations — the internal steps only", "Observations — raw data points", "Opportunities — improvement ideas"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Outputs are the products or services the process delivers to the customer; they anchor the definition of quality."] },
  { stem: "Which statement correctly distinguishes quality assurance (QA) from quality control (QC)?", choices: ["QA is preventive process design; QC is inspection and detection after the fact", "QA is inspection; QC is prevention", "They are identical", "QA uses only statistical tools; QC uses only checklists"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "QA builds quality into the process (prevention); QC detects defects in outputs (inspection)."] },
  { stem: "A histogram of cycle times shows a long right tail. What does this suggest about the process?", choices: ["The process is symmetric and stable", "Positive skew; a few long cycle times are pulling the mean higher", "Negative skew", "The data are categorical"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Right-skewed distributions have a tail of high values that inflate the mean relative to the median."] }
];

// Section 5
SECTIONS[4].questions = [
  { stem: "A simple price index for a product was 100 in the base year. This year the price is 25% higher. What is the current index value?", choices: ["125", "25", "75", "1.25"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Index = (current / base) × 100 = 1.25 × 100 = 125."] },
  { stem: "A hospital uses Results-Based Management. It sets a target of reducing 30-day readmissions by 15% and links budget allocations to progress toward that target. Which RBM principle is most directly applied?", choices: ["Focus on outputs only", "Linking resources and accountability to measurable outcomes", "Maximizing activity volume", "Ignoring external benchmarks"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "RBM emphasizes managing for results (outcomes) and aligning resources and incentives to those results."] },
  { stem: "An education agency wants to compare student performance across districts while accounting for differences in socioeconomic status. Which analytic approach is most appropriate?", choices: ["Simple average scores only", "Index numbers or adjusted performance metrics that control for confounders", "Raw counts of graduates", "Monte Carlo on unadjusted data"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Indices or regression-adjusted metrics allow fairer comparisons by accounting for contextual factors."] },
  { stem: "A public-health department tracks the incidence of a disease (new cases per 100,000) versus prevalence (existing cases). Why does the distinction matter for resource allocation?", choices: ["Incidence better reflects current transmission risk and need for prevention resources; prevalence reflects burden of care", "They are identical", "Prevalence is always higher and therefore more important", "Only incidence is used in index numbers"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Incidence guides prevention; prevalence guides treatment capacity. Confusing them leads to misallocation."] },
  { stem: "A city calculates a composite index of housing affordability that includes rent, income, and transportation costs. The index rose from 100 to 112. What is the most accurate interpretation?", choices: ["Affordability improved by 12%", "The weighted combination of the components is 12% higher than the base period (direction depends on how the index is constructed)", "Housing costs fell", "Income fell by 12%"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "An index of 112 means the composite is 12% above the base. Whether that is 'better' or 'worse' depends on the directionality of the components."] },
  { stem: "Which analytic practice is most characteristic of data-driven decision making in the public sector?", choices: ["Relying solely on anecdotal feedback from constituents", "Using dashboards of leading and lagging indicators tied to policy outcomes", "Maximizing short-term political gains", "Avoiding quantitative targets"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Public-sector analytics emphasizes transparent, outcome-oriented metrics that support accountability."] }
];

// Section 6
SECTIONS[5].questions = [
  { stem: "A balanced scorecard shows strong financial results but declining customer satisfaction and rising employee turnover. What is the most important managerial insight?", choices: ["Financial success guarantees long-term performance", "Lagging financial results may be at risk because leading indicators in other perspectives are deteriorating", "The scorecard is balanced because finance is strong", "Turnover is irrelevant to the scorecard"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "BSC links perspectives. Weakness in customer or learning/growth often precedes future financial decline."] },
  { stem: "Which goal is the best example of a SMART performance target?", choices: ["Improve customer service", "Increase Net Promoter Score from 32 to 45 within 12 months", "Be the best in the industry", "Reduce costs"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "SMART = Specific, Measurable, Achievable, Relevant, Time-bound. The NPS target meets all criteria."] },
  { stem: "A company calculates NPS = %Promoters − %Detractors. Last quarter: 40% promoters, 15% passives, 45% detractors. What is the NPS, and what does a negative score imply?", choices: ["NPS = −5; more detractors than promoters", "NPS = 25; strong loyalty", "NPS = 55; excellent", "NPS = −45; only detractors matter"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "NPS = 40 − 45 = −5. Negative means detractors outnumber promoters."] },
  { stem: "Actual production cost was $1.2 M versus a budgeted $1.0 M. Volume was 10% higher than planned. Which analysis is needed to separate the volume effect from efficiency?", choices: ["Simple percentage variance", "Flexible-budget or volume-adjusted variance analysis", "NPS calculation", "Index number only"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "A flexible budget adjusts the cost target for actual volume so the remaining variance reflects efficiency or price differences."] },
  { stem: "Which two characteristics make a KPI effective for driving organizational performance? (Choose 2)", choices: ["Aligned with strategic objectives", "Easy to manipulate without detection", "Timely and actionable", "Based solely on lagging financial results"], answer: [0, 2], multi: true, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Effective KPIs are strategically aligned and provide timely, actionable information."] },
  { stem: "A dashboard displays leading indicators (pipeline, training hours) alongside lagging indicators (revenue, defect rate). Why is this combination valuable?", choices: ["Leading indicators help anticipate future lagging results and enable proactive action", "Leading indicators are always more accurate", "Lagging indicators should be ignored", "Dashboards should show only one type"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Leading indicators provide early warning; lagging confirm outcomes. Together they support both prediction and accountability."] }
];

SECTIONS[6].questions = [
  { stem: "An analyst computes a simple price index and obtains 135. The base-period price was $20. What is the current price?", choices: ["$27", "$15", "$35", "$20"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Index = (current/base)×100 → 135 = (P/20)×100 → P = 27."] },
  { stem: "In a decision tree, the expected value of perfect information (EVPI) is calculated as $8,500. What does this number represent to a manager?", choices: ["The maximum amount worth paying for perfect forecast information before making the decision", "The expected profit of the best alternative", "The variance of outcomes", "The cost of the decision tree software"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "EVPI is the upper bound on the value of additional information that would eliminate uncertainty."] },
  { stem: "A process is monitored with an X-bar chart. Eight consecutive points fall on one side of the center line, all within the control limits. What action is appropriate?", choices: ["Ignore; the process is in control", "Investigate for a special cause (run rule violation)", "Immediately tighten the control limits", "Stop the process permanently"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Western Electric / run rules flag non-random patterns even when points are inside limits."] },
  { stem: "Which statement about R² and adjusted R² in multiple regression is correct?", choices: ["Adjusted R² can decrease when a weak predictor is added; R² never decreases", "Both always increase with more predictors", "Adjusted R² is always larger than R²", "R² proves causation"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "R² is non-decreasing; adjusted R² penalizes additional predictors that do not improve fit enough."] },
  { stem: "A hospital's balanced scorecard shows improved financial performance but worsening scores on the 'learning and growth' perspective (training hours, staff certification). What risk does this pattern highlight?", choices: ["Short-term financial gains may not be sustainable if capability is eroding", "The scorecard is working perfectly", "Learning and growth are irrelevant to hospitals", "Financial results should be ignored"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Capability erosion often precedes future operational and financial decline."] },
  { stem: "Given a normal distribution with mean 100 and SD 10, approximately what percentage of observations lie between 80 and 120?", choices: ["68%", "95%", "99.7%", "50%"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "80–120 is ±2 SD → ≈95%."] },
  { stem: "Which quality tool would be most useful for mapping the sequence of steps and decision points in a claims-processing workflow before improvement?", choices: ["Pareto chart", "Flowchart", "Histogram", "Control chart"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Flowcharts visualize process steps, hand-offs, and decision points."] },
  { stem: "A manager observes a correlation of r = −0.92 between inventory levels and stockout frequency. What is the strongest justified conclusion?", choices: ["Higher inventory strongly reduces stockouts (association)", "Inventory causes stockouts", "The relationship is weak", "r² = −0.92"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Strong negative linear association. Causation still requires additional evidence (e.g., experiment or careful controls)."] }
];

// Section 2 key concepts (no knowledge check provided; core OA tools)
const SECTION2_CONCEPTS = [
  { name: "Monte Carlo Simulation", keys: ["Uses random sampling and probability distributions to model uncertainty and estimate possible outcomes of a decision.", "Useful when inputs have variability and analytical solutions are complex.", "Outputs a distribution of results rather than a single point estimate."] },
  { name: "Decision Tree Analysis", keys: ["Graphical model of sequential decisions and chance events.", "Calculate expected value (EV) at each chance node: EV = Σ (probability × payoff).", "Choose the branch with the highest expected value.", "Common in the C207 PA Task 2 (MPC pharmaceutical scenario)."] },
  { name: "Linear Programming", keys: ["Optimization technique to maximize or minimize an objective (profit, cost) subject to constraints.", "Decision variables, objective function, and constraints must be linear.", "Solved with Solver in Excel or graphical method for two variables."] },
  { name: "Break-even Analysis", keys: ["Finds the volume where total revenue equals total cost (profit = 0).", "Break-even point (units) = Fixed costs / (Price − Variable cost per unit).", "Useful for pricing and volume decisions."] },
  { name: "Cluster Analysis", keys: ["Unsupervised technique that groups similar observations based on multiple variables.", "Used for customer segmentation, market research.", "Distance measures (e.g., Euclidean) determine similarity."] },
  { name: "Crossover Analysis", keys: ["Identifies the point at which one alternative becomes preferable to another as a key variable changes.", "Often used with cost or demand functions of two options.", "Solves for the indifference point between alternatives."] },
  { name: "Hypothesis Testing", keys: ["Null hypothesis (H₀): no effect or no difference.", "Alternative hypothesis (Hₐ): the claim being tested.", "p-value < significance level (usually 0.05) → reject H₀.", "Type I error: reject true H₀; Type II error: fail to reject false H₀."] },
  { name: "T-test", keys: ["Compares means of one or two groups.", "One-sample, independent two-sample, or paired (before-after).", "Use when population SD is unknown or sample size is small.", "Assumes approximate normality or large n."] },
  { name: "ANOVA", keys: ["Compares means of three or more groups.", "Uses F-statistic.", "Post-hoc tests identify which pairs differ if overall ANOVA is significant."] },
  { name: "Chi-square Analysis", keys: ["Tests association between categorical variables or goodness-of-fit.", "Compares observed vs. expected frequencies.", "Degrees of freedom = (rows−1)×(columns−1) for contingency tables."] },
  { name: "OLS Linear Regression", keys: ["Models linear relationship between continuous dependent variable and one or more independent variables.", "R² = proportion of variance explained.", "p-value on coefficient tests significance.", "Correlation does not imply causation.", "Common in C207 PA Task 1."] },
  { name: "Multiple Regression Analysis", keys: ["Extends simple regression to multiple predictors.", "Watch for multicollinearity (high correlation among predictors).", "Adjusted R² accounts for number of predictors."] },
  { name: "Logistic Regression", keys: ["Predicts binary (0/1) outcomes.", "Uses log-odds / logit link.", "Outputs probabilities between 0 and 1.", "Common for classification problems (churn, default, etc.)."] },
  { name: "Time Series Analysis", keys: ["Data ordered by time.", "Components: trend, seasonality, cyclical, irregular.", "Methods include moving averages, exponential smoothing, regression with time index."] }
];

// Sample Section 2 practice questions
SECTIONS[1].questions = [
  { stem: "A decision tree has two alternatives. Alternative A has a certain payoff of $40,000. Alternative B has a 0.6 probability of $70,000 and a 0.4 probability of $10,000. What is the expected value of Alternative B, and which should be chosen?", choices: ["EV = $46,000; choose B", "EV = $40,000; choose either", "EV = $34,000; choose A", "EV = $50,000; choose B"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "EV_B = 0.6×70k + 0.4×10k = 42k + 4k = $46,000 > $40,000, so choose B."] },
  { stem: "Fixed costs = $120,000; price = $45; variable cost = $27. A new process lowers variable cost to $21 but raises fixed costs by $30,000. At what volume does the new process become preferable (crossover)?", choices: ["5,000 units", "7,500 units", "10,000 units", "2,500 units"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Set total costs equal: 120k + 27Q = 150k + 21Q → 6Q = 30k → Q = 5,000. Above this, lower VC dominates."] },
  { stem: "A multiple regression yields R² = 0.72, adjusted R² = 0.68, and one predictor has a p-value of 0.42 while others are < 0.01. What is the most appropriate managerial interpretation?", choices: ["The model explains 72% of variance; all predictors are useful", "Adjusted R² better reflects predictive power; the high-p predictor should be considered for removal", "R² is too low to be useful", "The model proves causation"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Adjusted R² penalizes extra predictors. A high p-value indicates that predictor adds little explanatory power after controlling for others."] },
  { stem: "A process mean is hypothesized to equal 50. A sample of n=30 yields mean 52.1 and s=4.2. A one-sample t-test produces p=0.012 at α=0.05. What conclusion follows, and why is a t-test used?", choices: ["Reject H₀; t-test is appropriate for small n when σ is unknown", "Fail to reject; use z-test instead", "Accept H₀ because n is small", "Reject only if n>100"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "p < α → reject. t-distribution is used when population SD is unknown and n is moderate."] },
  { stem: "Monte Carlo simulation is run with 10,000 iterations. Input demand is triangular(100,150,250) and unit margin is normal(μ=12, σ=2). The 5th percentile of profit is $8,200 and the 95th is $41,500. What does this output primarily support?", choices: ["A single point forecast", "Understanding of the distribution of outcomes and downside risk", "Proof that mean profit is exactly $24,850", "Elimination of all uncertainty"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Monte Carlo produces a distribution of results, enabling risk assessment (e.g., Value-at-Risk style percentiles)."] },
  { stem: "Cluster analysis is applied to customer transaction data. Three clusters emerge with clear separation on recency, frequency, and monetary value. What is the primary limitation managers must remember?", choices: ["Clusters are causal groups", "Cluster membership is stable over time", "Clusters are descriptive groupings; labels and actionability require further validation", "The method guarantees optimal number of clusters"], answer: 2, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Clustering is unsupervised and descriptive. Business meaning and stability must be validated separately."] },
  { stem: "A chi-square test of independence between defect type (4 categories) and shift (3 shifts) yields χ² = 18.7 with df = 6 and p = 0.005. What does this indicate?", choices: ["No association; expected frequencies equal observed", "Statistically significant association between defect type and shift", "The sample size is too small", "Mean defect rates differ by shift (use ANOVA)"], answer: 1, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "p < 0.05 indicates association. df = (4-1)×(3-1) = 6 confirms the test setup."] },
  { stem: "Logistic regression is used to predict employee turnover (yes/no). A coefficient of +0.8 on 'commute time' (in hours) with p < 0.01 is obtained. What is the correct interpretation?", choices: ["Each additional hour of commute multiplies the odds of turnover by approximately e^0.8 ≈ 2.23", "Each hour increases the probability of turnover by 80 percentage points", "Commute time explains 80% of turnover", "The relationship is linear in probability"], answer: 0, how: ["Key-word tip: The professor’s cue words (e.g., \"associated with\" vs \"causes\", \"randomly assigned\", \"expected value\", \"adjusted R²\", \"special cause\", \"leading vs lagging\", \"SMART\") usually signal the exact concept being tested.", "Logistic coefficients are in log-odds. Exponentiating gives the odds multiplier."] }
];

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem("c207_progress") || "{}");
  } catch { return {}; }
}
function saveProgress(data) {
  localStorage.setItem("c207_progress", JSON.stringify(data));
}
function getSectionProgress(sectionId) {
  const p = loadProgress();
  return p[sectionId] || { score: 0, total: 0, completed: false, lastQ: 0 };
}
function updateSectionProgress(sectionId, score, total) {
  const p = loadProgress();
  p[sectionId] = { score, total, completed: score === total, lastQ: total, timestamp: Date.now() };
  saveProgress(p);
}
function resetSectionProgress(sectionId) {
  const p = loadProgress();
  delete p[sectionId];
  saveProgress(p);
}




// Full course concepts for all sections (OA-style concept mastery)
const CONCEPTS = {
  1: [
    { name: "Descriptive Analytics", keys: ["Summarizes what has happened.", "Uses historical data (averages, charts, dashboards).", "Answers 'What happened?'"] },
    { name: "Predictive Analytics", keys: ["Forecasts what is likely to happen.", "Uses statistical models, regression, time series.", "Answers 'What will happen?'"] },
    { name: "Prescriptive Analytics", keys: ["Recommends the best action.", "Uses optimization, simulation, decision trees under constraints.", "Answers 'What should we do?'"] },
    { name: "Systematic Error", keys: ["Consistent bias in measurement.", "Caused by faulty equipment, poor calibration, or process bias.", "Does not cancel out with more data."] },
    { name: "Random Error", keys: ["Unpredictable fluctuation.", "Caused by chance variation.", "Tends to average out with larger samples."] },
    { name: "Omission / Coverage Bias", keys: ["Certain groups or data are missing.", "Example: survey only in English excludes non-English speakers."] },
    { name: "Measurement Bias", keys: ["The way data is collected systematically distorts results.", "Example: non-representative sample for a national test."] },
    { name: "NOIR Levels of Measurement", keys: ["Nominal: categories with no order (car type, color).", "Ordinal: ranked order but unequal intervals (rankings, medals).", "Interval: equal intervals, no true zero (Celsius, dress sizes).", "Ratio: equal intervals + true zero (miles, money, counts)."] },
    { name: "Experimental Study", keys: ["Researcher assigns treatments (ideally randomly).", "Measures a response variable.", "Can support causal claims when well designed."] },
    { name: "Observational / Cohort Study", keys: ["Researcher does not assign treatments.", "Follows groups over time or compares existing groups.", "Association only — cannot prove causation."] },
    { name: "Double-Blind", keys: ["Neither participants nor researchers know the treatment assignment.", "Reduces expectancy and observer bias."] },
    { name: "Association vs Causation", keys: ["Correlation / association does not prove one variable causes the other.", "Look for confounders, reverse causality, or omitted variables."] }
  ],
  2: [
    { name: "Monte Carlo Simulation", keys: ["Repeatedly samples from probability distributions.", "Produces a distribution of possible outcomes.", "Useful for understanding risk and range of results."] },
    { name: "Decision Tree & Expected Value", keys: ["EV = Σ (probability × payoff) at chance nodes.", "Choose the branch with the highest expected value.", "EVPI = maximum worth of perfect information."] },
    { name: "Linear Programming", keys: ["Optimizes a linear objective (max profit, min cost).", "Subject to linear constraints (resources, capacity)."] },
    { name: "Break-Even Analysis", keys: ["Volume where total revenue = total cost.", "Break-even units = Fixed costs / (Price − Variable cost)."] },
    { name: "Crossover Analysis", keys: ["Finds the volume where two alternatives have equal total cost.", "Above that volume one alternative becomes cheaper."] },
    { name: "Cluster Analysis", keys: ["Unsupervised grouping of similar observations.", "Descriptive only — does not prove causation or optimal number of clusters."] },
    { name: "Hypothesis Testing (p-value)", keys: ["p-value < α → reject null hypothesis.", "Does not 'accept' the null; only fail to reject."] },
    { name: "t-test", keys: ["Compares means.", "Paired t-test: same subjects before/after.", "Independent samples t-test: two different groups.", "Used when population SD is unknown and n is moderate."] },
    { name: "ANOVA", keys: ["Compares means of three or more groups.", "Uses F-statistic.", "Post-hoc tests identify which pairs differ if overall ANOVA is significant."] },
    { name: "Chi-square", keys: ["Tests association between categorical variables.", "Compares observed vs expected frequencies.", "df = (rows−1)×(columns−1) for contingency tables."] },
    { name: "OLS / Multiple Regression", keys: ["Models continuous dependent variable.", "R² = proportion of variance explained.", "Adjusted R² penalizes extra predictors.", "p-value on coefficient tests significance.", "Correlation ≠ causation."] },
    { name: "Logistic Regression", keys: ["Predicts binary (0/1) outcomes.", "Coefficients are in log-odds.", "Odds multiplier = e^coefficient."] },
    { name: "Time Series", keys: ["Data ordered by time.", "Components: trend, seasonality, cyclical, irregular."] }
  ],
  3: [
    { name: "Empirical Rule (68-95-99.7)", keys: ["For normal distributions:", "≈68% within ±1 SD", "≈95% within ±2 SD", "≈99.7% within ±3 SD"] },
    { name: "z-score", keys: ["z = (x − μ) / σ", "Standardizes a value relative to the mean and SD.", "z-scores follow a standard normal distribution (mean 0, SD 1)."] },
    { name: "Mean vs Median vs Mode", keys: ["Mean: sensitive to outliers.", "Median: robust to outliers (best for skewed data).", "Mode: most frequent value."] },
    { name: "Variance / Standard Deviation", keys: ["Measure of spread around the mean.", "Higher SD = more risk or inconsistency for the same mean return."] },
    { name: "Bayes' Theorem", keys: ["Updates probability given new evidence.", "P(A|B) = [P(B|A) × P(A)] / P(B)"] },
    { name: "Multiplication Rule", keys: ["For independent events: P(A and B) = P(A) × P(B)."] },
    { name: "Robust Statistics", keys: ["Median, mode, and IQR are resistant to outliers.", "Mean, variance, and range are sensitive to outliers."] }
  ],
  4: [
    { name: "Run Chart vs Control Chart", keys: ["Run chart: plots data over time to show trends or patterns.", "Control chart: adds statistical control limits (UCL/LCL) to distinguish common-cause vs special-cause variation.", "Key distinction: control charts have limits and rules for non-random patterns."] },
    { name: "Common-Cause vs Special-Cause Variation", keys: ["Common cause: inherent, stable process variation (points inside limits, random pattern).", "Special cause: unusual variation that requires investigation (points outside limits or non-random runs)."] },
    { name: "DMAIC", keys: ["Define → Measure → Analyze → Improve → Control.", "Improve phase is where solutions are designed and piloted."] },
    { name: "PDCA", keys: ["Plan → Do → Check → Act.", "Check evaluates whether the change worked."] },
    { name: "Seven Basic Quality Tools", keys: ["Check sheet: organized data collection.", "Pareto chart: vital few causes (80/20).", "Histogram: distribution shape.", "Scatter diagram: relationship between two variables.", "Flowchart: process steps and decision points.", "Cause-and-effect (fishbone): root causes.", "Control chart: process stability over time."] },
    { name: "QA vs QC", keys: ["Quality Assurance (QA): preventive — builds quality into the process.", "Quality Control (QC): detective — inspects outputs for defects."] },
    { name: "Lean vs Six Sigma", keys: ["Lean: eliminate waste and improve flow.", "Six Sigma: reduce variation and defects (target 3.4 DPMO).", "Lean Six Sigma combines both."] },
    { name: "SIPOC", keys: ["Suppliers → Inputs → Process → Outputs → Customers.", "Outputs define what value is delivered to the customer."] }
  ],
  5: [
    { name: "Simple Index Number", keys: ["Index = (Current value / Base-period value) × 100.", "100 = same as base; >100 = increase; <100 = decrease."] },
    { name: "Results-Based Management (RBM)", keys: ["Focuses on outcomes rather than just activities.", "Links resources and accountability to measurable results."] },
    { name: "Incidence vs Prevalence", keys: ["Incidence: new cases in a time period (risk / prevention focus).", "Prevalence: existing cases at a point in time (burden of care)."] },
    { name: "Adjusted Metrics / Indices", keys: ["Used to make fairer comparisons by accounting for confounders (e.g., socioeconomic status)."] }
  ],
  6: [
    { name: "Balanced Scorecard (BSC)", keys: ["Four perspectives: Financial, Customer, Internal Process, Learning & Growth.", "Leading indicators (learning/growth, process) often predict future lagging results (financial)."] },
    { name: "SMART Goals", keys: ["Specific, Measurable, Achievable, Relevant, Time-bound."] },
    { name: "Net Promoter Score (NPS)", keys: ["NPS = % Promoters − % Detractors.", "Negative NPS means more detractors than promoters."] },
    { name: "Leading vs Lagging Indicators", keys: ["Leading: predictive (pipeline, training hours).", "Lagging: outcome (revenue, defect rate).", "Dashboards combine both for early warning and accountability."] },
    { name: "Flexible Budget / Variance Analysis", keys: ["Adjusts the budget for actual volume so remaining variance reflects efficiency or price, not volume."] },
    { name: "KPI Characteristics", keys: ["Aligned with strategy.", "Timely and actionable.", "Quantifiable."] }
  ]
};

// App state and UI
let currentView = "home";
let currentSection = 0;
let currentQ = 0;
let score = 0;
let answered = false;
let selected = null;
let quizMode = false;
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;

// Progress persistence
function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem("c207_progress") || "{}");
  } catch { return {}; }
}
function saveProgress(data) {
  localStorage.setItem("c207_progress", JSON.stringify(data));
}
function getSectionProgress(sectionId) {
  const p = loadProgress();
  return p[sectionId] || { score: 0, total: 0, completed: false, lastQ: 0 };
}
function updateSectionProgress(sectionId, score, total) {
  const p = loadProgress();
  p[sectionId] = { score, total, completed: score === total, lastQ: total, timestamp: Date.now() };
  saveProgress(p);
}
function resetSectionProgress(sectionId) {
  const p = loadProgress();
  delete p[sectionId];
  saveProgress(p);
}

function render() {
  const app = document.getElementById("app");
  const nav = document.getElementById("nav");
  nav.innerHTML = `
    <button class="${currentView==='home'?'on':''}" onclick="setView('home')"><b>Home</b>Overview</button>
    <button class="${currentView==='sections'?'on':''}" onclick="setView('sections')"><b>Sections</b>Study</button>
    <button class="${currentView==='quiz'?'on':''}" onclick="setView('quiz')"><b>Quiz</b>Practice</button>
    <button class="${currentView==='concepts'?'on':''}" onclick="setView('concepts')"><b>Concepts</b>All Sections</button>
  `;
  if (currentView === "home") renderHome();
  else if (currentView === "sections") renderSections();
  else if (currentView === "quiz") renderQuiz();
  else if (currentView === "concepts") renderConcepts();
}

function setView(v) { currentView = v; currentSection = 0; currentQ = 0; answered = false; selected = null; render(); }

function renderHome() {
  document.getElementById("app").innerHTML = `
    <div class="kicker">WGU MBA</div>
    <h1>C207 Data-Driven Decision Making</h1>
    <div class="goldline"></div>
    <p>OA-focused study guide. Knowledge checks and pre-assessment style questions organized by section, plus core concepts for Quantitative Statistical Tools.</p>
    <div class="card">
      <h3>Assessments</h3>
      <ul>
        <li><strong>Task 1</strong>: Linear regression on your unique Excel dataset + Word report</li>
        <li><strong>Task 2</strong>: Decision tree analysis (typically MPC scenario) + Word report</li>
        <li><strong>OA</strong>: Proctored multiple-choice covering six competencies (recognition & tool selection)</li>
      </ul>
    </div>
    <div class="card">
      <h3>Quick Start</h3>
      <p>Review sections for concept reinforcement, then take the full mixed quiz. Focus on analytics types, levels of measurement (NOIR), hypothesis testing, quality tools, and decision analysis.</p>
      <button class="primary" style="width:100%;margin-top:10px" onclick="startQuiz()">Start Full Quiz</button>
    </div>
  `;
}

function renderSections() {
  let html = `<div class="kicker">Sections</div><h1>Knowledge Checks</h1><div class="goldline"></div>`;
  SECTIONS.forEach((s, i) => {
    html += `<div class="card chapter" onclick="openSection(${i})">
      <div class="badge">Section ${s.id}</div>
      <h3 style="margin-top:8px">${s.title}</h3>
      <p class="small">${s.questions.length} questions</p>
    </div>`;
  });
  document.getElementById("app").innerHTML = html;
}

function openSection(i) {
  currentSection = i;
  currentQ = 0;
  answered = false;
  selected = null;
  currentView = "section-quiz";
  renderSectionQuiz();
}

function renderSectionQuiz() {
  const s = SECTIONS[currentSection];
  const q = s.questions[currentQ];
  if (!q) { currentView = "sections"; render(); return; }
  let html = `<div class="kicker">Section ${s.id}</div><h2>${s.title}</h2>
    <div class="progress"><div style="width:${((currentQ)/s.questions.length)*100}%"></div></div>
    <p class="small">Question ${currentQ+1} of ${s.questions.length}</p>
    <div class="card"><p>${q.stem}</p>`;
  q.choices.forEach((c, idx) => {
    let cls = "choice";
    if (answered) {
      if (Array.isArray(q.answer) ? q.answer.includes(idx) : idx === q.answer) cls += " right";
      else if (selected === idx || (Array.isArray(selected) && selected.includes(idx))) cls += " wrong";
    } else if (selected === idx || (Array.isArray(selected) && selected.includes(idx))) cls += " pick";
    html += `<button class="${cls}" onclick="pick(${idx})"><span class="ltr">${String.fromCharCode(65+idx)}.</span> ${c}</button>`;
  });
  html += `</div>`;
  if (answered) {
    html += `<div class="how"><strong>Explanation</strong><ol>${q.how.map(h => `<li>${h}</li>`).join("")}</ol></div>
      <button class="primary" style="width:100%;margin-top:12px" onclick="nextQ()">${currentQ < s.questions.length-1 ? "Next" : "Finish Section"}</button>`;
  } else {
    html += `<button class="primary" style="width:100%;margin-top:12px" onclick="submit()" ${selected===null && !q.multi ? "disabled" : ""}>Submit</button>`;
  }
  document.getElementById("app").innerHTML = html;
}

function pick(idx) {
  if (answered) return;
  const q = SECTIONS[currentSection].questions[currentQ];
  if (q.multi) {
    if (!Array.isArray(selected)) selected = [];
    const pos = selected.indexOf(idx);
    if (pos > -1) selected.splice(pos, 1); else selected.push(idx);
  } else {
    selected = idx;
  }
  renderSectionQuiz();
}

function submit() {
  answered = true;
  renderSectionQuiz();
}

function nextQ() {
  currentQ++;
  answered = false;
  selected = null;
  if (currentQ >= SECTIONS[currentSection].questions.length) {
    currentView = "sections";
    render();
  } else {
    renderSectionQuiz();
  }
}

function renderTools() {
  let html = `<div class="kicker">Section 2</div><h1>Quantitative Statistical Tools</h1><div class="goldline"></div>
    <p>No knowledge check was provided for this section. Core concepts for the listed lessons:</p>`;
  SECTION2_CONCEPTS.forEach(c => {
    html += `<div class="card"><h3>${c.name}</h3><ul>${c.keys.map(k => `<li>${k}</li>`).join("")}</ul></div>`;
  });
  document.getElementById("app").innerHTML = html;
}

function startQuiz() {
  quizQuestions = SECTIONS.flatMap(s => s.questions.map(q => ({...q, section: s.id})));
  // shuffle
  for (let i = quizQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [quizQuestions[i], quizQuestions[j]] = [quizQuestions[j], quizQuestions[i]];
  }
  quizIndex = 0;
  quizScore = 0;
  quizMode = true;
  currentView = "quiz";
  answered = false;
  selected = null;
  renderQuiz();
}

function renderQuiz() {
  if (quizIndex >= quizQuestions.length) {
    document.getElementById("app").innerHTML = `
      <div class="kicker">Quiz Complete</div>
      <h1>Score: ${quizScore} / ${quizQuestions.length}</h1>
      <div class="goldline"></div>
      <p>${Math.round((quizScore/quizQuestions.length)*100)}% correct</p>
      <button class="primary" style="width:100%;margin-top:16px" onclick="startQuiz()">Retake Quiz</button>
      <button class="ghost" style="width:100%;margin-top:8px" onclick="setView('home')">Home</button>
    `;
    return;
  }
  const q = quizQuestions[quizIndex];
  let html = `<div class="kicker">Full OA Quiz</div>
    <div class="progress"><div style="width:${(quizIndex/quizQuestions.length)*100}%"></div></div>
    <p class="small">Question ${quizIndex+1} of ${quizQuestions.length} · Section ${q.section}</p>
    <div class="card"><p>${q.stem}</p>`;
  q.choices.forEach((c, idx) => {
    let cls = "choice";
    if (answered) {
      if (Array.isArray(q.answer) ? q.answer.includes(idx) : idx === q.answer) cls += " right";
      else if (selected === idx || (Array.isArray(selected) && selected.includes(idx))) cls += " wrong";
    } else if (selected === idx || (Array.isArray(selected) && selected.includes(idx))) cls += " pick";
    html += `<button class="${cls}" onclick="quizPick(${idx})"><span class="ltr">${String.fromCharCode(65+idx)}.</span> ${c}</button>`;
  });
  html += `</div>`;
  if (answered) {
    html += `<div class="how"><strong>Explanation</strong><ol>${q.how.map(h => `<li>${h}</li>`).join("")}</ol></div>
      <button class="primary" style="width:100%;margin-top:12px" onclick="quizNext()">Next</button>`;
  } else {
    html += `<button class="primary" style="width:100%;margin-top:12px" onclick="quizSubmit()">Submit</button>`;
  }
  document.getElementById("app").innerHTML = html;
}

function quizPick(idx) {
  if (answered) return;
  const q = quizQuestions[quizIndex];
  if (q.multi) {
    if (!Array.isArray(selected)) selected = [];
    const pos = selected.indexOf(idx);
    if (pos > -1) selected.splice(pos, 1); else selected.push(idx);
  } else selected = idx;
  renderQuiz();
}

function quizSubmit() {
  const q = quizQuestions[quizIndex];
  answered = true;
  let correct = false;
  if (q.multi) {
    const sel = (selected || []).slice().sort();
    const ans = q.answer.slice().sort();
    correct = sel.length === ans.length && sel.every((v,i) => v === ans[i]);
  } else {
    correct = selected === q.answer;
  }
  if (correct) quizScore++;
  renderQuiz();
}

function quizNext() {
  quizIndex++;
  answered = false;
  selected = null;
  renderQuiz();
}


function resetThisSection() {
  const s = SECTIONS[currentSection];
  if (confirm("Reset progress for " + s.title + "?")) {
    resetSectionProgress(s.id);
    score = 0;
    currentQ = 0;
    answered = false;
    selected = null;
    renderSectionQuiz();
  }
}


function renderConcepts() {
  let html = `<div class="kicker">Course Concepts</div><h1>Understand the Material</h1><div class="goldline"></div>
    <p class="small">Clear definitions and key distinctions for every section. Focus on the differences the OA tests (e.g., run chart vs control chart).</p>`;
  const titles = {
    1: "Section 1: Quantitative Analysis",
    2: "Section 2: Statistical Tools",
    3: "Section 3: Statistics as a Managerial Tool",
    4: "Section 4: Quality Metrics & Tools",
    5: "Section 5: Real-World Decisions",
    6: "Section 6: Performance Measurement"
  };
  for (let id = 1; id <= 6; id++) {
    html += `<h2>${titles[id]}</h2>`;
    (CONCEPTS[id] || []).forEach(c => {
      html += `<div class="card"><h3>${c.name}</h3><ul>${c.keys.map(k => `<li>${k}</li>`).join("")}</ul></div>`;
    });
  }
  document.getElementById("app").innerHTML = html;
}

// Init
document.addEventListener("DOMContentLoaded", render);
if (document.readyState !== "loading") render();

