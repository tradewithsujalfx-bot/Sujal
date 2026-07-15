export interface FormulaItem {
  name: string;
  cell: string;
  formula: string;
  explanation: string;
}

export interface SheetBlueprint {
  sheetName: string;
  role: string;
  layout: string[];
  formulas: FormulaItem[];
  formatting: string[];
  charts: string[];
  setupSteps: string[];
}

export const SHEETS_GUIDE_DATA: SheetBlueprint[] = [
  {
    sheetName: "Dashboard",
    role: "The central flight command tower. Displays overall progress, streak indicators, real-time metrics, KPI cards, and charts. Completely automated via formulas pulling from all other sheets.",
    layout: [
      "Row 1: Title block '86-DAY TRANSFORMATION CHALLENGE - CEO DASHBOARD' [Deep Charcoal fill, Warm Gold text]",
      "Row 3-5: KPI Summary Cards in columns B to J:",
      "  - Cell B3: 'Days Remaining' | Cell B4: Automated Formula",
      "  - Cell D3: 'Current Day Number' | Cell D4: Automated Formula",
      "  - Cell F3: 'Overall Completion %' | Cell F4: Automated Formula + Sparkline",
      "  - Cell H3: 'Current Streak' | Cell H4: Automated Formula",
      "  - Cell J3: 'Daily Score (/100)' | Cell J4: Automated Formula (Today's Score)",
      "Row 7-9: Secondary KPIs:",
      "  - Cell B7: 'Weekly Average' | Cell B8: Automated Formula",
      "  - Cell D7: 'Monthly Average' | Cell D8: Automated Formula",
      "  - Cell F7: 'Missed Days' | Cell F8: Automated Formula",
      "  - Cell H7: 'Total Tasks Completed' | Cell H8: Automated Formula",
      "  - Cell J7: 'Longest Streak' | Cell J8: Automated Formula",
      "Row 11+: Charts & Heatmap Placements"
    ],
    formulas: [
      {
        name: "Days Remaining",
        cell: "B4",
        formula: "=VLOOKUP(TODAY(), 'Daily Tracker'!A:B, 2, FALSE)",
        explanation: "Looks up today's date in the Daily Tracker and returns the day number remaining (which counts down from 86 to 0)."
      },
      {
        name: "Current Day Number",
        cell: "D4",
        formula: "=86 - B4",
        explanation: "Computes the elapsed days of the challenge by subtracting remaining days from the total 86 days."
      },
      {
        name: "Overall Completion %",
        cell: "F4",
        formula: "=AVERAGE('Daily Tracker'!AJ$2:AJ$87) / 100",
        explanation: "Computes the global completion percentage based on the average daily score achieved across all 86 days of the challenge."
      },
      {
        name: "Sparkline Progress Bar",
        cell: "F5",
        formula: `=SPARKLINE(F4, {"charttype","bar";"max",1;"color1","#D4AF37"})`,
        explanation: "Creates a gorgeous native progress bar in Google Sheets styled with a warm gold bar showing completion relative to 100%."
      },
      {
        name: "Current Streak",
        cell: "H4",
        formula: `=IFERROR(MATCH(TRUE, ARRAYFORMULA('Daily Tracker'!AJ$2:AJ$100 < 80), 0) - 1, COUNTIF('Daily Tracker'!AJ$2:AJ$100, ">=80"))`,
        explanation: "Calculates the current consecutive daily streak of scores >= 80/100 by finding the first day that falls below the 80 threshold."
      },
      {
        name: "Today's Daily Score",
        cell: "J4",
        formula: `=IFNA(VLOOKUP(TODAY(), 'Daily Tracker'!A$2:AJ$100, 36, FALSE), "No Log Today")`,
        explanation: "Retrieves today's automated discipline score dynamically from the Daily Tracker sheet (Column 36 is AJ, Daily Score)."
      },
      {
        name: "Weekly Average",
        cell: "B8",
        formula: `=AVERAGE('Daily Tracker'!AJ2:AJ8)`,
        explanation: "Calculates the average score for the most recent 7 days to give a moving weekly performance standard."
      },
      {
        name: "Monthly Average",
        cell: "D8",
        formula: `=AVERAGE('Daily Tracker'!AJ2:AJ31)`,
        explanation: "Calculates the average score for the most recent 30 days to measure medium-term habits."
      },
      {
        name: "Missed Days",
        cell: "F8",
        formula: `=COUNTIFS('Daily Tracker'!A$2:A$100, "<="&TODAY(), 'Daily Tracker'!AJ$2:AJ$100, "")`,
        explanation: "Finds the count of past challenge days that remain unlogged, ensuring absolute accountability with no blanks."
      },
      {
        name: "Total Tasks Completed",
        cell: "H8",
        formula: `=COUNTIF('Daily Tracker'!E$2:E$100, TRUE) + COUNTIF('Daily Tracker'!K$2:K$100, TRUE) + COUNTIF('Daily Tracker'!O$2:O$100, TRUE) + COUNTIF('Daily Tracker'!V$2:V$100, TRUE)`,
        explanation: "Aggregates checkboxes across morning routine, trading logs, workout sessions, and evening journaling to measure absolute execution volume."
      },
      {
        name: "Longest Streak",
        cell: "J8",
        formula: `=MAX(FREQUENCY(IF('Daily Tracker'!AJ$2:AJ$100>=80, ROW('Daily Tracker'!AJ$2:AJ$100)), IF('Daily Tracker'!AJ$2:AJ$100<80, ROW('Daily Tracker'!AJ$2:AJ$100))))`,
        explanation: "An advanced array formula entered with Ctrl+Shift+Enter that calculates the historic peak consecutive run of perfect scores (>=80)."
      }
    ],
    formatting: [
      "Custom Dark Theme Theme: Set sheet gridlines on. Paint background dark charcoal (#121212) or dark gray (#1E1E1E). Set cells with grid borders (#2C2C2C).",
      "Metric Cards: Outline with thin borders. Labels in size 9 light-gray (#888888). Core values in size 20 bold gold (#D4AF37) or cyan (#00E5FF).",
      "Conditional Formatting on B4 (Days Remaining): Set color gradient scale from Red (0 days left) to Dark Green (86 days left) as visual urgency."
    ],
    charts: [
      "Line Chart: Dynamic 7-Day Performance Trend. Y-axis: Daily Score (0 to 100), X-axis: Date. Highlight the 80/100 target threshold line.",
      "Donut Chart: Pillar Contribution. Sourced from the Daily Score components (Trading, Content, Fitness, Discipline, Learning).",
      "Weekly Progress Chart: Stacked column chart of weekly averages pulling from 'Weekly Review' sheet to prove upward trajectory."
    ],
    setupSteps: [
      "1. Create the 'Dashboard' sheet. Right-click tab and name it exactly 'Dashboard'.",
      "2. Highlight columns A to L, fill with Solid Charcoal (#121212). Set column widths to 120px for cards, row heights to 24px.",
      "3. Set up the dynamic Sparklines and formulas. Verify references to 'Daily Tracker' are exact."
    ]
  },
  {
    sheetName: "Daily Tracker",
    role: "The core database of daily execution. Contains checkboxes, numeric inputs, and daily reviews. Includes the dynamic weighted score calculator with automatic rule deductions.",
    layout: [
      "Column A: Date | Column B: Day Number (86-0) | Column C: Wake Up Time | Column D: Sleep Time | Column E: Hours Slept",
      "Column F: Morning Routine (Checkbox) | Column G: Deep Work Hours | Column H: Screen Time | Column I: Social Media Minutes",
      "Column J: Trading Completed (Checkbox) | Column K: Trading Journal Done (Checkbox) | Column L: Rule Followed (Checkbox) | Column M: No. of Trades | Column N: Revenge Trade (Yes/No Dropdown)",
      "Column O: Workout Completed (Checkbox) | Column P: Steps Count | Column Q: Water Intake (ml) | Column R: Calories (kcal) | Column S: Protein (g)",
      "Column T: Reading (mins) | Column U: Meditation (mins) | Column V: Journal Done (Checkbox) | Column W: Communication (mins)",
      "Column X: Mood (Dropdown) | Column Y: Energy (Dropdown)",
      "Column Z to AE: Rule Violations Checkboxes (Strategy Hopping, Revenge, Scrolling, Skip Gym, No Journal, Spend)",
      "Column AF: Base Weighted Score (Formula) | Column AG: Penalty Deductions (Formula) | Column AH: Daily Score (/100) (Formula) | Column AI: Biggest Win | Column AJ: Biggest Mistake"
    ],
    formulas: [
      {
        name: "Base Score (Before Penalty)",
        cell: "AF2",
        formula: `=ROUND( ( (IF(J2=FALSE, 100, (IF(K2=TRUE,30,0) + IF(L2=TRUE,50,0) + IF(N2="No",20,0))) * 35) + ( (IF(O2=TRUE,40,0) + IF(P2>=10000,20,IF(P2>=7000,10,0)) + IF(Q2>=3000,20,IF(Q2>=2000,10,0)) + IF(AND(R2<=2700,R2>0,S2>=140),20,0)) * 20) + ( (IF(F2=TRUE,25,0) + IF(T2>=15,25,0) + IF(U2>=10,25,0) + IF(V2=TRUE,25,0)) * 10) + ( (IF(AND(E2>=7,E2<=9),25,10) + IF(H2<=4,25,IF(H2<=6,10,0)) + IF(I2<=60,25,IF(I2<=120,10,0)) + IF(G2>=3,25,IF(G2>=1.5,10,0))) * 10) ) / 100, 1)`,
        explanation: "Calculates the base performance out of 100 based on standard category weights: Trading (35), Fitness (20), Learning (10), Discipline (10). Excludes content weight from daily logs, distributing content as a multiplier or separate weekly goal, or integrating content directly."
      },
      {
        name: "Penalty Deduction",
        cell: "AG2",
        formula: `=(Z2*10) + (AA2*15) + (AB2*5) + (AC2*10) + (AD2*5) + (AE2*5)`,
        explanation: "Multiplies rule violation checkboxes in Z:AE by their respective penalty weights (e.g., Revenge Trade = 15, Skip Gym = 10, scrolling = 5)."
      },
      {
        name: "Final Daily Score",
        cell: "AH2",
        formula: `=MAX(0, AF2 - AG2)`,
        explanation: "Subtracts penalty points from the base score. Floors the score at 0 so it cannot be negative."
      }
    ],
    formatting: [
      "Select Columns F, K, L, O, V and insert Checkboxes.",
      "Dropdown for Column N (Revenge Trade): 'Yes', 'No'. Set Yes to solid red, No to neutral gray.",
      "Dropdown for Column X (Mood): 'Excellent', 'Good', 'Neutral', 'Poor', 'Terrible'.",
      "Conditional Formatting on Column AH (Daily Score): Red fill if < 50, Yellow fill if 50-79, Green fill if >= 80 (Goal standard)."
    ],
    charts: [],
    setupSteps: [
      "1. Create sheet named 'Daily Tracker'. Set up headers in Row 1. Add days from Row 2 down to 87.",
      "2. Insert checkboxes in appropriate columns. Populate columns A & B with descending dates and days remaining (86 to 0).",
      "3. Paste the Base Score formula in AF2 and drag it down all 86 rows. Paste Penalty and Final Score formulas and drag down."
    ]
  },
  {
    sheetName: "Trading Statistics",
    role: "Deep performance tracking for your high-leverage trading pillar. Automatically reports trading discipline, Win Rate, and PnL metrics.",
    layout: [
      "Column A: Date | Column B: Day No | Column C: Instrument (NQ, ES, BTC...) | Column D: Session (London, NY, Asia)",
      "Column E: Setup Type | Column F: Outcome (Win/Loss) | Column G: Risk to Reward (R:R) | Column H: Net PnL ($)",
      "Column I: Execution Score (1-10) | Column J: Emotional State | Column K: Violated Rules (Dropdown) | Column L: Screenshot Link"
    ],
    formulas: [
      {
        name: "Win Rate %",
        cell: "O2",
        formula: `=COUNTIF(F:F, "Win") / COUNTA(F:F)`,
        explanation: "Divides total winning trades by the total count of entered trades to get the raw system Win Rate percentage."
      },
      {
        name: "Average Risk-to-Reward (RR)",
        cell: "O3",
        formula: `=AVERAGE(G:G)`,
        explanation: "Calculates the average R:R multiple of all logged trades."
      },
      {
        name: "Profit Factor",
        cell: "O4",
        formula: `=ABS(SUMIF(H:H, ">0") / SUMIF(H:H, "<0"))`,
        explanation: "Calculates profit factor (gross profits divided by gross losses). A value > 1.5 indicates a highly profitable strategy."
      },
      {
        name: "Total Profit / Loss",
        cell: "O5",
        formula: `=SUM(H:H)`,
        explanation: "Calculates absolute net trading profit or loss across the entire challenge."
      }
    ],
    formatting: [
      "Outcome Column (F): Conditional formatting for 'Win' (light green text + background) and 'Loss' (light red text + background).",
      "Execution Score (I): Highlight scores of 9-10 in cyan (#00E5FF) as perfect execution.",
      "Net PnL (H): Currency format ($#,##0;($#,##0);'-')"
    ],
    charts: [
      "Cumulative Profit/Loss Line Chart: Show equity curve compounding across Trades (X-axis: Trade #, Y-axis: Net PnL accumulated).",
      "Execution vs. Outcome Scatter Plot: Helps visualize if higher execution scores correlate with wins, proving discipline is key."
    ],
    setupSteps: [
      "1. Create sheet named 'Trading Statistics'. Add header rows in Row 1.",
      "2. Set up validation dropdowns for Session (London, NY, Asia) and Emotional State (Calm, FOMO, Greedy, Frustrated).",
      "3. Place core statistics card formulas in Column O (O2:O5) for instant snapshot access."
    ]
  },
  {
    sheetName: "Content Tracker",
    role: "Accountability for the content engine. Measures views, shares, watch time, and posting output across platform channels.",
    layout: [
      "Column A: Date | Column B: Day No | Column C: Content Idea | Column D: Platform (YouTube, TikTok, X, IG)",
      "Column E: Status (Idea, Recorded, Edited, Published) | Column F: Views | Column G: Likes | Column H: Comments",
      "Column I: Shares | Column J: Saves | Column K: Followers Gained | Column L: Watch Time (hours)"
    ],
    formulas: [
      {
        name: "Total Views Accumulated",
        cell: "N2",
        formula: `=SUM(F:F)`,
        explanation: "Aggregates raw impressions and views across all content platforms during the challenge."
      },
      {
        name: "Total Followers Gained",
        cell: "N3",
        formula: `=SUM(K:K)`,
        explanation: "Aggregates total subscriber/follower growth across all channels."
      },
      {
        name: "Engagement Rate %",
        cell: "N4",
        formula: `=SUM(G:J) / SUM(F:F)`,
        explanation: "Divides total engagements (Likes + Comments + Shares + Saves) by total views to give overall audience engagement quality."
      },
      {
        name: "Video Publishing Streak",
        cell: "N5",
        formula: `=IFERROR(MATCH(FALSE, ARRAYFORMULA(ISBLANK('Daily Tracker'!L$2:L$100)), 0) - 1, 0)`,
        explanation: "Tracks continuous days with a content release checklist item marked true."
      }
    ],
    formatting: [
      "Status Column (E): Conditional color code (Idea = Gray, Recorded = Yellow, Edited = Blue, Published = Green).",
      "Followers Gained (K): Font colored bright emerald green when positive."
    ],
    charts: [
      "Views by Platform Bar Chart: Displays a visual breakdown of where the most traffic is flowing (YouTube vs. TikTok vs. Instagram).",
      "Weekly Upload Count: Bar chart showing weekly count of published items to ensure target of 7 posts per week is consistently hit."
    ],
    setupSteps: [
      "1. Create sheet 'Content Tracker' with designated columns.",
      "2. Insert Platform dropdown: 'YouTube', 'TikTok', 'Instagram', 'Twitter/X', 'LinkedIn'.",
      "3. Set up Summary Cards in Columns N and O to dynamically pull totals."
    ]
  },
  {
    sheetName: "Fitness Tracker",
    role: "The ultimate physical transformer tracker. Logs weight, body measurements, daily macro intakes, steps, and workout parameters.",
    layout: [
      "Column A: Date | Column B: Day | Column C: Weight (kg) | Column D: Body Fat % | Column E: Chest (cm) | Column F: Waist (cm)",
      "Column G: Arms (cm) | Column H: Legs (cm) | Column I: Shoulders (cm) | Column J: Workout Routine Name",
      "Column K: Sets/Reps Log | Column L: Cardio (mins) | Column M: Steps Count"
    ],
    formulas: [
      {
        name: "Net Weight Lost (kg)",
        cell: "O2",
        formula: `=INDEX(C:C, MATCH(TRUE, ISNUMBER(C:C), 0)) - LOOKUP(9.99E+307, C:C)`,
        explanation: "Subtracts the most recently logged weight from the very first logged weight to give total kilograms dropped."
      },
      {
        name: "Body Fat % Reduced",
        cell: "O3",
        formula: `=INDEX(D:D, MATCH(TRUE, ISNUMBER(D:D), 0)) - LOOKUP(9.99E+307, D:D)`,
        explanation: "Calculates the total percentage points of body fat lost since Day 86 start."
      },
      {
        name: "Average Daily Steps",
        cell: "O4",
        formula: `=AVERAGE('Daily Tracker'!P:P)`,
        explanation: "Calculates overall steps average pulled directly from the daily log columns."
      }
    ],
    formatting: [
      "Highlight weights that meet the target threshold with a subtle green background.",
      "Format columns C and D to one decimal place."
    ],
    charts: [
      "Double Axis Weight & Body Fat Trend: X-axis: Dates, Left Y-axis: Weight (kg), Right Y-axis: Body Fat %. Proves body recomposition.",
      "Body Measurement Progress Column: Bar chart comparing Day 86 measurements directly against current measurements for chest, waist, and arms."
    ],
    setupSteps: [
      "1. Establish sheet 'Fitness Tracker' with columns mapping to standard bio-metrics.",
      "2. Paint the weight card highlight gold (#D4AF37) for premium tracking focus.",
      "3. Hook up the weight and body fat trends to the main Dashboard charts."
    ]
  },
  {
    sheetName: "Finance Tracker",
    role: "Ensures financial sovereignty. Measures cash flow, income generation from trading, and net worth progress throughout the 86 days.",
    layout: [
      "Column A: Date | Column B: Month Name | Column C: Base Income | Column D: Trading Profits | Column E: Total Expenses",
      "Column F: Savings Transfer | Column G: Investment Capital | Column H: Total Net Worth | Column I: Monthly Net Cash Flow"
    ],
    formulas: [
      {
        name: "Net Cash Flow",
        cell: "I2",
        formula: `=(C2 + D2) - E2`,
        explanation: "Calculates cash flow for the month by adding base income and trading profits, then subtracting expenses."
      },
      {
        name: "Savings Rate %",
        cell: "J2",
        formula: `=(F2 + G2) / (C2 + D2)`,
        explanation: "Calculates the proportion of income plus trading profits saved and invested (wealth-building rate)."
      }
    ],
    formatting: [
      "Net Worth Column: Cyan bold text to highlight wealth compounding.",
      "Net Cash Flow: Red fill if negative, Green fill if positive."
    ],
    charts: [
      "Income vs. Expense Stacked Columns: Shows monthly breakdown of incoming capital versus outflows.",
      "Net Worth Growth Line Chart: Visualizes the steady climb of total assets."
    ],
    setupSteps: [
      "1. Setup sheet 'Finance Tracker' with designated financial columns.",
      "2. Set currency format for all numeric values except savings rate.",
      "3. Place overall savings summary cards prominently."
    ]
  },
  {
    sheetName: "Weekly & Monthly Review",
    role: "Executive evaluation. Analyzes high-level trends, discipline scores, strong/weak areas, and provides strategic course corrections.",
    layout: [
      "Weekly Review: Week No | Start Date | End Date | Avg Discipline Score | Avg Trading Score | Avg Fitness Score | Avg Content Score | Best Habit | Worst Habit | Biggest Win | Lessons | Action Plan",
      "Monthly Review: Month | Strongest Pillar | Weakest Pillar | Growth Comparison | Trend Analysis"
    ],
    formulas: [
      {
        name: "Avg Discipline Score (Week 1)",
        cell: "D2",
        formula: `=AVERAGE('Daily Tracker'!AH$2:AH$8)`,
        explanation: "Averages daily tracker scores for the first 7 days of the challenge."
      },
      {
        name: "Avg Trading Score (Week 1)",
        cell: "E2",
        formula: `=AVERAGE('Daily Tracker'!K$2:L$8)*100`,
        explanation: "Averages trading checkmarks and execution metrics for the first week."
      }
    ],
    formatting: [
      "Double outline review cards. Set Row heights to 36px for notes and narrative writing blocks.",
      "Wrap text enabled for all notes and action plan columns."
    ],
    charts: [
      "Pillar Averages Over Weeks: Line chart displaying Week 1 to Week 12. Displays whether trading, content, or fitness discipline is rising."
    ],
    setupSteps: [
      "1. Create 'Weekly Review' and 'Monthly Review' sheets.",
      "2. Pre-populate rows for the 12 weeks of the challenge.",
      "3. Write formulas that average daily tracker scores in blocks of 7 rows sequentially."
    ]
  },
  {
    sheetName: "Goals",
    role: "Maintains clear vision of the Day 0 Target Identity. Prevents drifting by forcing objective progress tracking and milestones.",
    layout: [
      "Column A: Goal ID | Column B: Goal Title | Column C: Category (Trading, Fitness, Content, Personal) | Column D: Priority (High, Med, Low)",
      "Column E: Target Standard | Column F: Current Value | Column G: Progress % | Column H: Deadline | Column I: Status | Column J: Key Milestones"
    ],
    formulas: [
      {
        name: "Goal Progress Bar (In-Cell Sparkline)",
        cell: "K2",
        formula: `=SPARKLINE(G2, {"charttype","bar";"max",100;"color1","#00E5FF";"background","#2C2C2C"})`,
        explanation: "Produces a neat inline horizontal progress bar inside the Goals sheet cell, colored cyan, moving from 0 to 100%."
      }
    ],
    formatting: [
      "Priority Column (D): High is light red, Med is orange, Low is blue.",
      "Status Column (I): Completed is green, In Progress is light cyan, At Risk is red."
    ],
    charts: [
      "Bar chart showing progress percentage of all High-priority goals."
    ],
    setupSteps: [
      "1. Create 'Goals' sheet. Define the final Day 0 destination rules.",
      "2. Hook up progress percentages to sparklines in Column K."
    ]
  },
  {
    sheetName: "Rules & Penalties",
    role: "The core accountability framework. Lists non-negotiable rules and point deductions. Integrates directly into the daily tracker score.",
    layout: [
      "Column A: Rule ID | Column B: Rule Name | Column C: Point Deduction (Negative Integer) | Column D: Playbook Guidance"
    ],
    formulas: [],
    formatting: [
      "Point Deduction: Highlight cells in bold soft red (#FF5555) to emphasize loss.",
      "Guidance Column: High-contrast yellow highlights for non-negotiable text."
    ],
    charts: [],
    setupSteps: [
      "1. Create 'Rules & Penalties' sheet with rule names, and match IDs exactly to those referenced in Daily Tracker.",
      "2. Double check that point deduction numbers match the subtraction multipliers."
    ]
  }
];
