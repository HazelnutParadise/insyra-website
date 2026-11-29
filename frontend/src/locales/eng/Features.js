export const Features = {
  title: "Features",
  description:
    'From data structures to machine learning. One library.',
  readDocs: {
    title: "Start with the Right Entry Point",
    description:
      "The current public release of Insyra is best explored through the official documentation hub. From there you can move into the CLI guide, guided tutorials, or concise Go package references depending on how you prefer to learn and work.",
    docsButton: {
      docs: {
        title: "Official Docs",
        link: "https://hazelnutparadise.github.io/insyra/",
      },
      cliGuide: {
        title: "CLI Guide",
        link: "https://hazelnutparadise.github.io/insyra/#/cli-dsl",
      },
      tutorials: {
        title: "Tutorials",
        link: "https://hazelnutparadise.github.io/insyra/#/tutorials/README",
      },
      goDoc: {
        title: "GoDoc",
        link: "https://pkg.go.dev/github.com/HazelnutParadise/insyra",
      },
    },
  },
  coreStructures: {
    title: "Core Structures",
    description:
      "Insyra revolves around DataList, DataTable, and CCL. Together they cover quick previews, table manipulation, and Excel-like derived-column logic for everyday analysis in Go.",
    dataList: {
      title: "DataList",
      description:
        "DataList is the series-style foundation of Insyra. Use it for one-dimensional data, quick summaries, cleaning, type conversion, ranking, and lightweight transformations.",
      collapse: {
        title: "DataList",
        content: `package main

// import Insyra
import (
    "fmt"
    "github.com/HazelnutParadise/insyra/isr" // Use isr sytax sugar package
)

func main() {
    // Create a DataList instance
    dl := isr.DL.Of(1, 2, 3, 4, 5)

    // Calculate the average value and print it out
    fmt.Println("Average:", dl.Mean())
}`,
        copyButtonText: "Copy",
      },
      doc: {
        title: "DataList Documentation",
        link: "https://hazelnutparadise.github.io/insyra/#/DataList",
      },
    },
    dataTable: {
      title: "DataTable",
      description:
        "DataTable is Insyra's tabular workhorse. Load, inspect, sort, filter, summarize, and export structured datasets while keeping a fluent workflow inside Go.",
      collapse: {
        title: "DataTable",
        content: `package main

// import Insyra
import (
	"github.com/HazelnutParadise/insyra/isr" // Use isr sytax sugar package
)

func main() {
	// Create DataList instances for students, ages, and scores
	students := isr.DL.Of("Jane", "Jim", "John")
	ages := isr.DL.Of(22, 21, 23)
	scores := isr.DL.Of(90, 88, 95)

	// Create a DataTable instance from the DataList instances
	dt := isr.DT.Of(isr.DLs{students, ages, scores})

	// Display the DataTable
	dt.Show()
}`,
        copyButtonText: "Copy",
      },
      doc: {
        title: "DataTable Documentation",
        link: "https://hazelnutparadise.github.io/insyra/#/DataTable",
      },
    },
    ccl: {
      title: "Column Calculation Language (CCL)",
      description:
        "CCL gives Insyra an Excel-like column language for derived fields, conditional branches, row and column references, an expanded set of math functions, and reusable logic that also extends into Parquet workflows. Since v0.3.6 its names and answers follow Excel: write COUNTIF, SUMIF, IFERROR, DATE or ROUNDUP the way you would in a spreadsheet, and give TEXT an Excel format code.",
      collapse: {
        title: "CCL Example",
        content: `package main

import (
    "github.com/HazelnutParadise/insyra/isr"
)

func main() {
    // Create DataTable
    dt := isr.DT.Of(isr.DLs{
        isr.DL.Of(85, 92, 78, 95, 88).SetName("Score"),
        isr.DL.Of(20, 22, 19, 23, 21).SetName("Age"),
    })

    // Add calculated columns using CCL
    dt.AddColUsingCCL("Grade", "IF(A > 90, 'Excellent', IF(A > 80, 'Good', 'Pass'))")
    dt.AddColUsingCCL("Weighted Total", "A + B * 0.5")

    dt.Show()
}`,
        copyButtonText: "Copy",
      },
      doc: {
        title: "CCL Documentation",
        link: "https://hazelnutparadise.github.io/insyra/#/CCL",
      },
    },
  },
  workflowHighlights: {
    title: "Workflow Highlights",
    description:
      "Insyra is now more than a package reference. It includes command-line workflows, agent-facing skills, and tutorial tracks that help users move from quick experiments to repeatable production workflows.",
    items: {
      cli: {
        title: "CLI + REPL + .isr + Go DSL",
        description:
          "Use one command system across shell automation, interactive REPL sessions, reusable .isr scripts, and the Go DSL API.",
        link: "https://hazelnutparadise.github.io/insyra/#/cli-dsl",
      },
      skills: {
        title: "AI / Agent Skills",
        description:
          "Dedicated skills help coding agents choose between API-driven Go usage and CLI-driven workflows without drifting away from the latest docs.",
        link: "https://github.com/HazelnutParadise/insyra#ai--agent-skills",
      },
      tutorials: {
        title: "Guided Tutorials",
        description:
          "Follow practical tracks for sales analysis, data quality, dashboards, Parquet pipelines, optimization, and hybrid Python plus parallel workflows.",
        link: "https://hazelnutparadise.github.io/insyra/#/tutorials/README",
      },
    },
  },
  packagesSection: {
    title: "Packages",
    packages: [
      {
        title: "isr",
        subTitle: "Syntax Sugar",
        descriptions: {
          first: `The <strong>isr</strong> package is the recommended entrypoint for new Insyra projects. It adds concise, fluent syntax for creating and transforming DataList and DataTable workflows without losing access to the underlying package power.
                            <br/>
                            <strong>isr</strong> is the abbreviation for <strong>Insyra</strong>.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/isr">isr package documentation</a>',
        },
      },
      {
        title: "datafetch",
        subTitle: "Data Fetching",
        descriptions: {
          first: `Provides data retrieval utilities including Google Maps Store reviews, Yahoo Finance market data, and <strong>TWGeocoding</strong> reverse geocoding for Taiwan (turning coordinates into county / township / village, with single-point and batch queries, built-in rate-limit handling, and optional caching).<br/>
<br/>
v0.3.2 adds <strong>TWStock</strong> for the Taiwan market: daily prices, institutional trades, margin balances, and the full quote table across both TWSE and TPEx, plus ex-rights reference prices and back-adjusted prices (<strong>DailyPricesAdjusted</strong>) so a return series no longer shows a fake loss on ex-dividend days. Ranges spanning months page automatically, with request throttling and retries built in.<br/>
<br/>
v0.3.6 brings more of the Taiwan market: <strong>Fugle</strong>'s stock, futures and options data with a live WebSocket stream; FinMind's <strong>institutional futures</strong> positions back to 2018; <strong>TWStock.Listings</strong> for every TWSE and TPEx listing, including delisted ones; and <strong>TWCentralBank</strong> for the overnight call-loan rate and the one-year deposit rate.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/datafetch">datafetch package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
	"time"

	"github.com/HazelnutParadise/insyra/datafetch"
)

func main() {
	// 1. Initialize Yahoo Finance fetcher
	yf, err := datafetch.YFinance(datafetch.YFinanceConfig{
		Timeout: 10 * time.Second,
	})
	if err != nil {
		panic(err)
	}

	// 2. Fetch historical data as *insyra.DataTable
	history, err := yf.Ticker("AAPL").History(datafetch.YFHistoryParams{
		Period:   "1mo",
		Interval: "1d",
	})
	if err != nil {
		panic(err)
	}

	history.Show()
}
`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "stats",
        subTitle: "Statistics",
        descriptions: {
          first: `Provides practical statistical analysis helpers including skewness, kurtosis, hypothesis testing, regression, PCA, <strong>clustering</strong>, and <strong>factor analysis</strong>.<br/>
<br/>
Internally refactored to use Gonum wherever possible, with results aligned to the <strong>R language</strong> where appropriate. Functions now return errors explicitly instead of silently logging warnings, and the new Mutex + fast-goid AtomicActor delivers <strong>5–24x</strong> speedups across many statistical methods. Since v0.3, quantile calculation is standardized on <strong>R Type 7</strong> across the library, and the normal-distribution helpers <strong>NormCDF / NormPPF</strong> are now public.<br/>
<br/>
Survey work gets <strong>CronbachAlpha</strong> in v0.3.6: raw and standardized alpha, item statistics, Feldt's confidence interval and Guttman's lambda 6, matching R's psych::alpha. The same release adds autocorrelation with Ljung-Box, the runs test and Wright's variance ratio.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/stats">stats package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
    "fmt"
    "github.com/HazelnutParadise/insyra/isr"
    "github.com/HazelnutParadise/insyra/stats"
)

func main() {
    fmt.Println(stats.Skewness(isr.DL.Of(1, 2, 3, 9, 5)))
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "finance",
        subTitle: "High-Precision Finance",
        descriptions: {
          first: `High-precision financial calculations on top of fixed-point decimals. Covers <strong>TVM</strong> (PMT/PV/FV/NPER/RATE), <strong>NPV/IRR/MIRR/XNPV/XIRR</strong>, depreciation (SLN/DDB/SYD/VDB), bond pricing (PRICE/YIELD/DURATION/MDURATION/ACCRINT), Treasury bills, and full amortization schedules.<br/>
<br/>
Output precision is configurable per call and routinely produces results that go beyond Excel's float64 precision limit.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/finance">finance package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
    "fmt"

    "github.com/HazelnutParadise/insyra/finance"
)

func main() {
    // 5% annual rate, 30 years, $300,000 loan -> monthly payment
    pmt, err := finance.PMT(0.05/12, 30*12, 300000, 0, finance.PayEnd)
    if err != nil {
        panic(err)
    }
    fmt.Println("Monthly payment:", pmt)

    // NPV of a small cash-flow stream at 8%
    npv, err := finance.NPV(0.08, []float64{-1000, 300, 420, 680})
    if err != nil {
        panic(err)
    }
    fmt.Println("NPV:", npv)
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "quant",
        subTitle: "Quantitative Finance",
        descriptions: {
          first: `New in v0.3, the quantitative-finance package for evaluating trading strategies and portfolios: performance metrics (<strong>Sharpe</strong>, Sortino, Calmar, information ratio, max drawdown and drawdown series, annualized return), tail risk (<strong>VaR / CVaR</strong>, historical and parametric), market exposure and attribution (<strong>beta / CAPM</strong>, multi-factor models), option pricing (<strong>Black-Scholes</strong> and implied volatility), mean-variance <strong>portfolio optimization</strong> with the efficient frontier, <strong>block-bootstrap</strong> scenario simulation, plus backtest-overfitting diagnostics (<strong>PSR / DSR / PBO</strong>, the Bailey &amp; López de Prado framework) and <strong>walk-forward</strong> validation.<br/>
<br/>
Complementary to finance: where finance uses fixed-point decimals for high precision, <strong>quant</strong> follows industry convention and works in floating point for return and equity-curve analytics.<br/>
<br/>
Since v0.3.6, <strong>OptimizePortfolio</strong> plans a rebalance from the weights you already hold, with trading costs, turnover, exposure limits and neutrality constraints, agreeing with cvxpy to about 1e-11. Backtests can go short, and Jegadeesh and Titman's momentum portfolios are one call away.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/quant">quant package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
    "fmt"

    "github.com/HazelnutParadise/insyra/isr"
    "github.com/HazelnutParadise/insyra/quant"
)

func main() {
    // Daily return series
    returns := isr.DL.Of(0.012, -0.004, 0.008, 0.015, -0.006)

    // Annualized Sharpe (252 trading days per year)
    sharpe, err := quant.SharpeRatio(returns, 0, 252)
    if err != nil {
        panic(err)
    }
    fmt.Println("Sharpe:", sharpe)

    // Max drawdown of an equity curve
    equity := isr.DL.Of(100.0, 103.0, 99.0, 108.0, 105.0)
    mdd, err := quant.MaxDrawdown(equity)
    if err != nil {
        panic(err)
    }
    fmt.Println("Max drawdown:", mdd)
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "ml",
        subTitle: "Machine Learning",
        descriptions: {
          first: `The <strong>ml</strong> package provides scikit-learn-style modeling with linear, ridge, lasso, and logistic regression; decision trees, random forests, gradient boosting, cross-validation, grid search, and pipelines. Fitted models export to ONNX and work with Insyra tables.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/ml">ml package documentation</a>',
        },
      },
      {
        title: "nn",
        subTitle: "Deep Learning and ONNX",
        descriptions: {
          first: `The <strong>nn</strong> package is a pure-Go neural-network engine. It loads and runs supported ONNX models, and its autodiff tape and Sequential API train MLP, convolutional, and attention models. Weights read and write as SafeTensors, and trained models export to ONNX.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/nn">nn package documentation</a>',
        },
      },
      {
        title: "accel",
        subTitle: "GPU Acceleration Runtime",
        descriptions: {
          first: `The <strong>accel</strong> package provides pure-Go device discovery and GPU execution. Insyra takes an accelerated path only when the workload suits an available device; missing hardware and execution failures preserve a correct CPU result.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/accel">accel package documentation</a>',
        },
      },
      {
        title: "parallel",
        subTitle: "Parallel Processing",
        descriptions: {
          first: `Run groups of functions in parallel and collect ordered results with minimal coordination code, making CPU-bound or independent workloads easier to scale.<br/>
<br/>
The <strong>parallel</strong> package handles waiting and result ordering for you, so the workflow stays compact and readable.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/parallel">parallel package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
	"fmt"
	"github.com/HazelnutParadise/insyra/parallel"
)

func main() {
	// Define functions and store them in variables
	f1 := func() (int, string) { return 42, "Answer to Everything" }
	f2 := func() (string, int) { return "Hello, World!", 2024 }
	f3 := func() ([]int, float64) { return []int{1, 2, 3}, 3.14 }

	// Group the functions and run them in parallel
	pg := parallel.GroupUp(f1, f2, f3).Run()

	// Await results
	results := pg.AwaitResult()

	// Print the results
	fmt.Printf("All tasks completed. Results: %v\\n", results)
	for i, result := range results {
		fmt.Printf("Task %d: %v\\n", i, result)
	}
}
`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "plot",
        subTitle: "Data Visualization",
        descriptions: {
          first: `Wraps <a target="_blank" href="https://github.com/go-echarts/go-echarts">go-echarts</a> for interactive, browser-friendly visualizations when your analysis needs dashboards, rich chart styling, or HTML export.<br/>
<br/>
<img src="https://hazelnutparadise.github.io/insyra/img/plot/bar_example.png" style="width: 100%;" alt="plot package example chart" />`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/plot">plot package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
	"github.com/HazelnutParadise/insyra"
	"github.com/HazelnutParadise/insyra/plot"
)

func main() {
	// Create data
	sales := insyra.NewDataList(100, 150, 120, 180).SetName("Sales")

	// Create chart configuration
	config := plot.BarChartConfig{
		Title: "Monthly Sales",
		XAxis: []string{"Jan", "Feb", "Mar", "Apr"},
	}

	// Create and save chart
	chart := plot.CreateBarChart(config, sales)
	plot.SaveHTML(chart, "sales.html")

	// Or save as PNG (requires Chrome/Chromium)
	plot.SavePNG(chart, "sales.png")
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "gplot",
        subTitle: "Data Visualization",
        descriptions: {
          first: `Build static charts with <a target="_blank" href="https://github.com/gonum/plot">gonum/plot</a> when you want faster local rendering, report-style output, and no Chrome dependency. <strong>Does not support non-ASCII characters</strong>.<br/>
<br/>
<img src="https://hazelnutparadise.github.io/insyra/img/gplot_bar_example.png" style="width: 100%;" alt="gplot package example chart" />`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/gplot">gplot package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import "github.com/HazelnutParadise/insyra/gplot"

func main() {
	config := gplot.BarChartConfig{
		Title: "Monthly Sales",
		XAxis: []string{"Jan", "Feb", "Mar", "Apr"},
	}
	data := []float64{100, 150, 120, 180}
	plt := gplot.CreateBarChart(config, data)
	gplot.SaveChart(plt, "sales.png")
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "mkt",
        subTitle: "Marketing Analysis",
        descriptions: {
          first: `Analyze customer behavior with marketing-focused helpers such as RFM analysis and Customer Activity Index style workflows for segmentation and prioritization.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/mkt">mkt package documentation</a>',
        },
      },
      {
        title: "lpgen",
        subTitle: "Linear Programming Model Generation",
        descriptions: {
          first: `Generate linear programming models in a simpler, more readable way, then save them as <strong>.lp</strong> files for solver workflows or downstream optimization tooling.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/lpgen">lpgen package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
	"github.com/HazelnutParadise/insyra/lpgen"
)

func main() {
	// Create a new linear programming model
	lpModel := lpgen.NewLPModel()

	// Set objective function to maximize
	lpModel.SetObjective("Maximize", "3 x1 + 4 x2")

	// Add constraints
	lpModel.AddConstraint("2 x1 + 3 x2 <= 20")
	lpModel.AddConstraint("4 x1 + 2 x2 <= 30")

	// Add bounds for variables
	lpModel.AddBound("0 <= x1 <= 10")
	lpModel.AddBound("0 <= x2 <= 10")

	// Add integer and binary variables
	lpModel.AddIntegerVar("x1")
	lpModel.AddBinaryVar("x2")

	// Generate LP file
	lpModel.GenerateLPFile("my_model.lp")
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "lp",
        subTitle: "Linear Programming Model Solving",
        descriptions: {
          first: `Solve LP models directly from Insyra with <a target="_blank" href="https://www.gnu.org/software/glpk/">GLPK</a>-powered tooling. <strong>This package will automatically download and install GLPK when it is used.</strong>`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/lp">lp package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
	"github.com/HazelnutParadise/insyra/lp"
	"github.com/HazelnutParadise/insyra/lpgen"
)

func main() {
	// Create a new linear programming model using the lpgen package
	model := lpgen.NewLPModel()
    model.SetObjective("Maximize", "3 x1 + 5 x2 + x3")
    model.AddConstraint("x1 + 2 x2 + 3 x3 <= 12")
    model.AddConstraint("x2 + x3 + x4 <= 3")
    model.AddConstraint("x1 + x2 + x3 + x4 <= 100")
    model.AddBound("0 <= x1 <= 4")
    model.AddBound("1 <= x2 <= 6")
    model.AddBound("0 <= x3 <= 10")
    model.AddIntegerVar("x1")
    model.AddIntegerVar("x2")
    model.AddIntegerVar("x3")
    model.AddIntegerVar("x4")
    model.AddBinaryVar("x1")
    model.AddBinaryVar("x2")

    // Solve the model
    result, info := lp.SolveModel(model, 10)

    // Save the result and information to CSV files
    result.ToCSV("solution.csv", false, false, false)
    info.ToCSV("info.csv", true, true, false)
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "csvxl",
        subTitle: "CSV and Excel Processing",
        descriptions: {
          first: `Convert CSV files into an Excel workbook and back without building a table, for quick CSV and Excel interchange. To read a sheet into a DataTable, use <strong>excel</strong>.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/csvxl">csvxl package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
    "log"
    "github.com/HazelnutParadise/insyra/csvxl"
)

func main() {
    csvFiles := []string{"file1.csv", "file2.csv"}
    if err := csvxl.CsvToExcel(csvFiles, nil, "output.xlsx"); err != nil {
        log.Fatal(err)
    }
}
`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "excel",
        subTitle: "Excel Reading and Writing",
        descriptions: {
          first: `Read an Excel sheet into a DataTable, or write a DataTable as a sheet, with column types inferred. New in v0.3.6, it replaces the core ReadExcelSheet, ToExcel and related names; from 0.4, a program that never touches Excel no longer compiles the Excel library.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/excel">excel package documentation</a>',
        },
      },
      {
        title: "preprocess",
        subTitle: "Preparing Data for Models",
        descriptions: {
          first: `Scaling, categorical encoding and missing-value imputation before a model. Each step is fitted on training data and applied with the same parameters to the test set, so a test set never sees its own statistics. New in v0.3.6, it replaces the core StandardScale, OneHotEncode and related methods.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/preprocess">preprocess package documentation</a>',
        },
      },
      {
        title: "pd",
        subTitle: "Pandas-like DataFrame",
        descriptions: {
          first: `Pandas-like DataFrame helpers built on top of <a target="_blank" href="https://gpandas.apoplexi.com/docs/">gpandas</a>. Convert between Insyra tables/lists and gpandas objects when you want a DataFrame-style interface in Go.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/pd">pd package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
	"log"

	"github.com/HazelnutParadise/insyra/isr"
	"github.com/HazelnutParadise/insyra/pd"
)

func main() {
	dt := isr.DT.Of(isr.DLs{
		isr.DL.Of("Alice", "Bob").SetName("name"),
		isr.DL.Of(30, 25).SetName("age"),
	})

	df, err := pd.FromDataTable(dt)
	if err != nil {
		log.Fatal(err)
	}

	back, err := df.ToDataTable()
	if err != nil {
		log.Fatal(err)
	}

	back.Show()
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "py",
        subTitle: "Python Integration",
        descriptions: {
          first: `Execute Python from Go without manually wiring up the full Python environment, while still passing variables between Insyra and Python code.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/py">py package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
	"fmt"
	"github.com/HazelnutParadise/insyra/isr"
	"github.com/HazelnutParadise/insyra/py"
)

type PlotResult struct {
	Success bool   \`json:"success"\`
	Message string \`json:"message"\`
}

func main() {
	// Create DataList (set a name so pandas.Series will have a name)
	xData := isr.DL.Of(45, 50, 55, 60, 65, 70, 75, 80, 85, 90).SetName("X Values")
	yData := isr.DL.Of(110, 120, 135, 145, 150, 160, 170, 180, 190, 200).SetName("Y Values")

	// Submit Code to Python
	var result PlotResult
	err := py.RunCodef(&result, \`
x = $v1
y = $v2

sns.set(style="whitegrid")
sns.scatterplot(x=x, y=y)

plt.title($v3)
plt.xlabel($v4)
plt.ylabel($v5)

plt.show()
insyra.Return({"success": True, "message": "Plot created"})
	\`, xData, yData, "Scatter Plot from Go DataList", "X Values", "Y Values")
	if err != nil {
		fmt.Println("Error:", err)
	} else {
		fmt.Println("Result:", result)
	}
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "parquet",
        subTitle: "Parquet File Support",
        descriptions: {
          first: `Read and write Apache Parquet with deep integration into Insyra's DataTable and DataList workflows, including streaming reads, column selection, and CCL-based filtering. Since v0.3.6 filtered rows can arrive batch by batch, and a filter can explain how it would run, including whether it loads whole columns, before reading anything.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/parquet">parquet package documentation</a>',
        },
        collapses: {
          first: {
            title: "Example",
            content: `package main

import (
    "context"
    "github.com/HazelnutParadise/insyra/parquet"
)

func main() {
    ctx := context.Background()

    // Read DataTable from Parquet file
    dt, err := parquet.Read(ctx, "data.parquet", parquet.ReadOptions{})
    if err != nil {
        panic(err)
    }

    // Filter data using CCL while reading
    filteredDt, err := parquet.FilterWithCCL(ctx, "products.parquet",
        "(['price'] > 100) && (['in_stock'] == true)")
    if err != nil {
        panic(err)
    }

    dt.Show()
    filteredDt.Show()
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "Copy",
          },
        },
      },
      {
        title: "arrowipc",
        subTitle: "Arrow IPC and Feather",
        descriptions: {
          first: `Read-only support for Arrow IPC and Feather V2 files: inspect the schema, then read into DataTables batch by batch, with cancellation. New in v0.3.6.`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/arrowipc">arrowipc package documentation</a>',
        },
      },
      {
        title: "engine",
        subTitle: "Advanced Reusable Primitives",
        descriptions: {
          first: `The <strong>engine</strong> package exports selected internal Insyra implementations for developers who want reusable primitives such as atomic helpers, CCL tooling, and lower-level building blocks in other Go projects.`,
          end: '<a target="_blank" href="https://github.com/HazelnutParadise/insyra/tree/main/engine">engine package documentation</a>',
        },
      },
    ],
  },
};
