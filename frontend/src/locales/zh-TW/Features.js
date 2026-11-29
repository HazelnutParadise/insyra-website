export const Features = {
  title: "功能",
  description: '從資料結構到機器學習，一個函式庫全包。',
  readDocs: {
    title: "從正確的入口開始",
    description:
      "目前公開版本的 Insyra 最適合從官方文件入口開始認識。您可以先讀完整 docs，再延伸到 CLI 指南、主題式 tutorials，或用 GoDoc 快速查詢套件介面。",
    docsButton: {
      docs: {
        title: "官方文件",
        link: "https://hazelnutparadise.github.io/insyra/",
      },
      cliGuide: {
        title: "CLI 指南",
        link: "https://hazelnutparadise.github.io/insyra/#/cli-dsl",
      },
      tutorials: {
        title: "教學總覽",
        link: "https://hazelnutparadise.github.io/insyra/#/tutorials/README",
      },
      goDoc: {
        title: "GoDoc",
        link: "https://pkg.go.dev/github.com/HazelnutParadise/insyra",
      },
    },
  },
  coreStructures: {
    title: "核心資料結構",
    description:
      "Insyra 以 DataList、DataTable 與 CCL 三個核心能力組成日常資料工作流，涵蓋快速預覽、表格處理與 Excel 風格欄位公式。",
    dataList: {
      title: "DataList",
      description:
        "DataList 是 Insyra 的序列型核心結構，適合單一維度資料的摘要、清理、型別轉換、排序與輕量轉換。",
      collapse: {
        title: "使用範例",
        content: `package main

// 引入 Insyra
import (
    "fmt"
    "github.com/HazelnutParadise/insyra/isr" // 使用 isr 語法糖包
)

func main() {
    // 建立 DataList 實例
    dl := isr.DL.Of(1, 2, 3, 4, 5)

    // 計算並印出平均值
    fmt.Println("平均值:", dl.Mean())
}`,
        copyButtonText: "複製",
      },
      doc: {
        title: "DataList 說明文件",
        link: "https://hazelnutparadise.github.io/insyra/#/DataList",
      },
    },
    dataTable: {
      title: "DataTable",
      description:
        "DataTable 是 Insyra 的表格型主力結構，能在 Go 內完成載入、檢視、排序、篩選、摘要與匯出等完整分析流程，並支援 GroupBy／Pivot／聚合、時序與視窗轉換、SQL 與內嵌資料庫（SQLite／MySQL／PostgreSQL），以及缺失值補值、抽樣與訓練／測試切分、類別編碼與特徵縮放等機器學習前處理。",
      collapse: {
        title: "使用範例",
        content: `package main

// 引入 Insyra
import (
	"github.com/HazelnutParadise/insyra/isr" // 使用 isr 語法糖包
)

func main() {
	// 建立 DataList 實例
	students := isr.DL.Of("Jane", "Jim", "John")
	ages := isr.DL.Of(22, 21, 23)
	scores := isr.DL.Of(90, 88, 95)

	// 建立 DataTable 實例
	dt := isr.DT.Of(isr.DLs{students, ages, scores})

	// 印出 DataTable
	dt.Show()
}`,
        copyButtonText: "複製",
      },
      doc: {
        title: "DataTable 說明文件",
        link: "https://hazelnutparadise.github.io/insyra/#/DataTable",
      },
    },
    ccl: {
      title: "Column Calculation Language (CCL)",
      description:
        "CCL 讓 Insyra 擁有類似 Excel 的欄位公式語言，可處理衍生欄位、條件判斷、列欄參照、聚合運算與大量數學函數，並可延伸到 Parquet 工作流。v0.3.6 起函式名稱與答案向 Excel 看齊，COUNTIF、SUMIF、IFERROR、DATE、ROUNDUP 都能照 Excel 的習慣寫，TEXT 也看得懂 Excel 的格式碼。",
      collapse: {
        title: "使用範例",
        content: `package main

import (
    "github.com/HazelnutParadise/insyra/isr"
)

func main() {
    // 建立 DataTable
    dt := isr.DT.Of(isr.DLs{
        isr.DL.Of(85, 92, 78, 95, 88).SetName("分數"),
        isr.DL.Of(20, 22, 19, 23, 21).SetName("年齡"),
    })

    // 使用 CCL 新增計算欄位
    dt.AddColUsingCCL("等級", "IF(A > 90, '優秀', IF(A > 80, '良好', '及格'))")
    dt.AddColUsingCCL("總分加權", "A + B * 0.5")

    dt.Show()
}`,
        copyButtonText: "複製",
      },
      doc: {
        title: "CCL 說明文件",
        link: "https://hazelnutparadise.github.io/insyra/#/CCL",
      },
    },
  },
  workflowHighlights: {
    title: "工作流亮點",
    description:
      "現在的 Insyra 不只是套件清單，還包含命令列工作流、給 agent 的 skills，以及從實例場景出發的教學路線。",
    items: {
      cli: {
        title: "CLI + REPL + .isr + Go DSL",
        description:
          "用同一套指令系統覆蓋 shell 自動化、互動式 REPL、可重複執行的 .isr 腳本，以及程式內嵌的 Go DSL API。",
        link: "https://hazelnutparadise.github.io/insyra/#/cli-dsl",
      },
      skills: {
        title: "AI / Agent Skills",
        description:
          "專用 skills 可幫助 coding agent 在 API 型 Go 用法與 CLI 型工作流之間做正確選擇，並跟上最新文件。",
        link: "https://github.com/HazelnutParadise/insyra#ai--agent-skills",
      },
      tutorials: {
        title: "主題式教學",
        description:
          "從銷售分析、資料品質、儀表板、Parquet 管線、最佳化，到 Python 與 parallel 混合流程，都有可跟著做的主題教學。",
        link: "https://hazelnutparadise.github.io/insyra/#/tutorials/README",
      },
    },
  },
  packagesSection: {
    title: "套件生態",
    packages: [
      {
        title: "isr",
        subTitle: "語法糖",
        descriptions: {
          first: `對新的 Insyra 專案來說，<strong>isr</strong> 是最推薦的入口。它用更精簡、流暢的語法包住 DataList 與 DataTable 常見操作，提升可讀性與撰寫效率。
                            <br/>
                            <strong>isr</strong> 是 <strong>Insyra</strong> 的縮寫。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/isr">isr 套件包說明文件</a>',
        },
      },
      {
        title: "datafetch",
        subTitle: "資料獲取",
        descriptions: {
          first: `提供資料獲取功能，包含 Google 地圖商家評論、Yahoo Finance 市場資料，以及台灣逆地理編碼 <strong>TWGeocoding</strong>（將經緯度轉成縣市／鄉鎮／村里，支援單點與批次查詢、內建速率限制處理與可選快取）。<br/>
<br/>
v0.3.2 新增台股資料來源 <strong>TWStock</strong>：涵蓋上市（TWSE）與上櫃（TPEx）的每日收盤行情、三大法人買賣超、融資融券餘額與全市場報價表，並提供除權息參考價與還原股價（<strong>DailyPricesAdjusted</strong>），讓報酬序列不會在除權息日出現假跌幅。跨月區間會自動分頁，內建請求節流與重試。<br/>
<br/>
v0.3.6 再補上台灣市場資料：<strong>富果（Fugle）</strong>的股票、期貨與選擇權行情，含 WebSocket 即時串流；FinMind 的<strong>期貨三大法人</strong>籌碼，可回溯到 2018 年；<strong>TWStock.Listings</strong> 列出上市櫃全部公司，包含已下市櫃的；<strong>TWCentralBank</strong> 提供央行公布的金融業隔夜拆款利率與一年期定存利率。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/datafetch">datafetch 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
            content: `package main

import (
	"time"

	"github.com/HazelnutParadise/insyra/datafetch"
)

func main() {
	// 1. 初始化 Yahoo Finance 抓取器
	yf, err := datafetch.YFinance(datafetch.YFinanceConfig{
		Timeout: 10 * time.Second,
	})
	if err != nil {
		panic(err)
	}

	// 2. 以 DataTable 形式抓取歷史資料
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
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "stats",
        subTitle: "統計",
        descriptions: {
          first: `提供實用的統計分析工具，包含偏度、峰度、假設檢定、回歸分析、PCA、<strong>集群分析</strong>、<strong>因素分析</strong>、<strong>廣義線性模型（GLM，含 logistic／Poisson）</strong>與<strong>無母數檢定</strong>（Wilcoxon、Mann-Whitney U、Kruskal-Wallis、Friedman）。<br/>
<br/>
內部已重構為盡量使用 Gonum，並進一步對齊 <strong>R 語言</strong>的使用習慣。函式現在會明確回傳錯誤而不是只丟 warning，且在新版 Mutex + fast-goid AtomicActor 加持下，多個統計方法的執行速度提升了 <strong>5–24 倍</strong>。v0.3 起分位數計算全面統一為 <strong>R Type 7</strong>，並公開常態分布函數 <strong>NormCDF／NormPPF</strong>。<br/>
<br/>
做問卷的人可以直接用 v0.3.6 新增的 <strong>CronbachAlpha</strong> 算信度：原始與標準化 alpha、各題統計、Feldt 信賴區間與 Guttman lambda 6，結果對齊 R 的 psych::alpha。同版也加入 Ljung-Box 自我相關檢定、連檢定（runs test）與 Wright 變異數比。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/stats">stats 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
            content: `package main

import (
    "fmt"
    "github.com/HazelnutParadise/insyra/isr"
    "github.com/HazelnutParadise/insyra/stats"
)

func main() {
    dl := isr.DL.Of(1, 2, 3, 9, 5)
    fmt.Println("偏度:", stats.Skewness(dl))
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "finance",
        subTitle: "高精度金融計算",
        descriptions: {
          first: `基於定點小數的高精度金融計算套件，涵蓋 <strong>TVM</strong>（PMT/PV/FV/NPER/RATE）、<strong>NPV/IRR/MIRR/XNPV/XIRR</strong>、折舊（SLN/DDB/SYD/VDB）、債券定價（PRICE/YIELD/DURATION/MDURATION/ACCRINT）、國庫券，以及完整攤還表。<br/>
<br/>
每次呼叫都可設定輸出精度，計算結果經常超越 Excel 在 float64 上的精度極限。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/finance">finance 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
            content: `package main

import (
    "fmt"

    "github.com/HazelnutParadise/insyra/finance"
)

func main() {
    // 年利率 5%、30 年期、貸款 30 萬的月付金
    pmt, err := finance.PMT(0.05/12, 30*12, 300000, 0, finance.PayEnd)
    if err != nil {
        panic(err)
    }
    fmt.Println("每月應付:", pmt)

    // 在 8% 折現率下計算現金流的 NPV
    npv, err := finance.NPV(0.08, []float64{-1000, 300, 420, 680})
    if err != nil {
        panic(err)
    }
    fmt.Println("NPV:", npv)
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "quant",
        subTitle: "量化金融分析",
        descriptions: {
          first: `v0.3 全新推出的量化金融套件，用於評估交易策略與投資組合：績效指標（<strong>Sharpe</strong>、Sortino、Calmar、資訊比率、最大回撤與回撤序列、年化報酬）、尾端風險（<strong>VaR／CVaR</strong>，歷史法與參數法）、市場曝險與歸因（<strong>Beta／CAPM</strong>、多因子模型）、選擇權定價（<strong>Black-Scholes</strong> 與隱含波動率）、均異數<strong>投資組合最佳化</strong>與效率前緣、<strong>block bootstrap</strong> 情境模擬，以及回測過擬合診斷（<strong>PSR／DSR／PBO</strong>，Bailey &amp; López de Prado 框架）與 <strong>walk-forward</strong> 滾動驗證。<br/>
<br/>
與 finance 定位互補：finance 以定點小數追求高精度，<strong>quant</strong> 依業界慣例用浮點數處理報酬與資產曲線分析。<br/>
<br/>
v0.3.6 起，<strong>OptimizePortfolio</strong> 能從手上現有的部位規劃調倉，把交易成本、換手率、多空曝險上限與中性限制一起算進去，結果與 cvxpy 相差約 1e-11。回測可以放空，也能直接建出 Jegadeesh 與 Titman 的動能投資組合。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/quant">quant 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
            content: `package main

import (
    "fmt"

    "github.com/HazelnutParadise/insyra/isr"
    "github.com/HazelnutParadise/insyra/quant"
)

func main() {
    // 每日報酬序列
    returns := isr.DL.Of(0.012, -0.004, 0.008, 0.015, -0.006)

    // 年化 Sharpe（一年 252 個交易日）
    sharpe, err := quant.SharpeRatio(returns, 0, 252)
    if err != nil {
        panic(err)
    }
    fmt.Println("Sharpe:", sharpe)

    // 資產曲線的最大回撤
    equity := isr.DL.Of(100.0, 103.0, 99.0, 108.0, 105.0)
    mdd, err := quant.MaxDrawdown(equity)
    if err != nil {
        panic(err)
    }
    fmt.Println("最大回撤:", mdd)
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "ml",
        subTitle: "機器學習",
        descriptions: {
          first: `<strong>ml</strong> 提供 scikit-learn 風格的建模工具，包含線性、ridge、lasso 與 logistic 回歸，決策樹、隨機森林、梯度提升、交叉驗證、網格搜尋與 pipeline。配適好的模型可匯出 ONNX，並能與 Insyra 的表格工作流串接。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/ml">ml 套件說明文件</a>',
        },
      },
      {
        title: "nn",
        subTitle: "深度學習與 ONNX",
        descriptions: {
          first: `<strong>nn</strong> 是純 Go 的神經網路引擎，可載入並執行已支援的 ONNX 模型，也能透過自動微分與 Sequential API 訓練 MLP、卷積與注意力模型。權重可使用 SafeTensors 讀寫，訓練完成後可匯出 ONNX。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/nn">nn 套件說明文件</a>',
        },
      },
      {
        title: "accel",
        subTitle: "GPU 加速執行環境",
        descriptions: {
          first: `<strong>accel</strong> 提供純 Go 的裝置探測與 GPU 加速執行環境。Insyra 會在工作負載適合且裝置可用時使用加速路徑，沒有裝置或加速執行失敗時則保留正確的 CPU 結果。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/accel">accel 套件說明文件</a>',
        },
      },
      {
        title: "parallel",
        subTitle: "平行處理",
        descriptions: {
          first: `將多個函式組成群組並平行執行，適合 CPU 密集或彼此獨立的工作，讓資料流程更容易擴展。<br/>
<br/>
<strong>parallel</strong> 會自動處理等待與結果順序，讓程式碼保持簡潔。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/parallel">parallel 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
            content: `package main

import (
	"fmt"
	"github.com/HazelnutParadise/insyra/parallel"
)

func main() {
	// 定義函數並存儲在變數中
	f1 := func() (int, string) { return 42, "Answer to Everything" }
	f2 := func() (string, int) { return "Hello, World!", 2024 }
	f3 := func() ([]int, float64) { return []int{1, 2, 3}, 3.14 }

	// 將函數組成群組並在平行協程中執行
	pg := parallel.GroupUp(f1, f2, f3).Run()

	// 等待結果
	results := pg.AwaitResult()

	// 印出結果
	fmt.Printf("已完成所有任務。結果: %v\\n", results)
	for i, result := range results {
		fmt.Printf("任務 %d: %v\\n", i, result)
	}
}
`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "plot",
        subTitle: "資料視覺化",
        descriptions: {
          first: `封裝 <a target="_blank" href="https://github.com/go-echarts/go-echarts">go-echarts</a>，適合建立互動式、可匯出 HTML 的圖表與儀表板。<br/>
<br/>
<img src="https://hazelnutparadise.github.io/insyra/img/plot/bar_example.png" style="width: 100%;" alt="plot 套件包範例圖表" />`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/plot">plot 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
            content: `package main

import (
	"github.com/HazelnutParadise/insyra"
	"github.com/HazelnutParadise/insyra/plot"
)

func main() {
	// 建立資料
	sales := insyra.NewDataList(100, 150, 120, 180).SetName("Sales")

	// 建立圖表設定
	config := plot.BarChartConfig{
		Title: "Monthly Sales",
		XAxis: []string{"Jan", "Feb", "Mar", "Apr"},
	}

	// 建立並儲存圖表
	chart := plot.CreateBarChart(config, sales)
	plot.SaveHTML(chart, "sales.html")

	// 或儲存為 PNG（需有 Chrome/Chromium）
	plot.SavePNG(chart, "sales.png")
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "gplot",
        subTitle: "資料視覺化",
        descriptions: {
          first: `基於 <a target="_blank" href="https://github.com/gonum/plot">gonum/plot</a> 建立靜態圖表，適合快速產出報表圖片，且不依賴 Chrome。<strong>不支援非 ASCII 字元</strong>。<br/>
<br/>
<img src="https://hazelnutparadise.github.io/insyra/img/gplot_bar_example.png" style="width: 100%;" alt="gplot 套件包範例圖表" />`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/gplot">gplot 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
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
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "mkt",
        subTitle: "行銷分析",
        descriptions: {
          first: `提供行銷與顧客分析相關工具，例如 RFM、Customer Activity Index 與購物籃分析（market basket），幫助分群、關聯探勘與優先排序。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/mkt">mkt 套件包說明文件</a>',
        },
      },
      {
        title: "lpgen",
        subTitle: "線性規劃模型生成",
        descriptions: {
          first: `用更直觀的方式建立線性規劃模型，並輸出為 <strong>.lp</strong> 檔案，方便串接求解器或後續最佳化流程。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/lpgen">lpgen 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
            content: `package main

import (
	"github.com/HazelnutParadise/insyra/lpgen"
)

func main() {
	// 建立線性規劃模型
	lpModel := lpgen.NewLPModel()

	// 設定目標函數為最大化
	lpModel.SetObjective("Maximize", "3 x1 + 4 x2")

	// 新增約束條件
	lpModel.AddConstraint("2 x1 + 3 x2 <= 20")
	lpModel.AddConstraint("4 x1 + 2 x2 <= 30")

	// 新增變數的界限
	lpModel.AddBound("0 <= x1 <= 10")
	lpModel.AddBound("0 <= x2 <= 10")

	// 新增整數和二元變數
	lpModel.AddIntegerVar("x1")
	lpModel.AddBinaryVar("x2")

	// 生成 LP 檔案
	lpModel.GenerateLPFile("my_model.lp")
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "lp",
        subTitle: "線性規劃求解",
        descriptions: {
          first: `使用 <a target="_blank" href="https://www.gnu.org/software/glpk/">GLPK</a> 直接在 Insyra 內求解 LP 模型。<strong>此套件包會自動幫您安裝 GLPK</strong>，無需額外設定。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/lp">lp 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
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
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "csvxl",
        subTitle: "CSV 與 Excel 處理",
        descriptions: {
          first: `不建表格，直接把 CSV 檔轉成 Excel 活頁簿或轉回來，適合快速匯入匯出與報表交換。要把工作表讀成 DataTable，請用 <strong>excel</strong>。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/csvxl">csvxl 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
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
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "excel",
        subTitle: "Excel 讀寫",
        descriptions: {
          first: `把 Excel 工作表讀成 DataTable，或把 DataTable 寫成工作表，欄位型別會自動判斷。v0.3.6 新增，取代核心的 ReadExcelSheet、ToExcel 等名稱；到了 0.4，用不到 Excel 的程式就不會把 Excel 函式庫編進去。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/excel">excel 套件說明文件</a>',
        },
      },
      {
        title: "preprocess",
        subTitle: "建模前處理",
        descriptions: {
          first: `建模前的縮放、類別編碼與缺漏值補值都在這裡。每一步都是先用訓練資料擬合，再用同一組參數處理測試資料，測試集不會偷看到自己的統計量。v0.3.6 新增，取代核心的 StandardScale、OneHotEncode 等方法。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/preprocess">preprocess 套件說明文件</a>',
        },
      },
      {
        title: "pd",
        subTitle: "Pandas 風格 DataFrame",
        descriptions: {
          first: `基於 <a target="_blank" href="https://gpandas.apoplexi.com/docs/">gpandas</a> 的 Pandas 風格 DataFrame 工具，可在 Insyra 的表格/清單與 gpandas 物件之間快速轉換。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/pd">pd 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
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
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "py",
        subTitle: "借助 Python 的功能",
        descriptions: {
          first: `無需手動串接完整 Python 環境，就能 <strong>在 Go 中執行 Python 程式碼</strong>，並在 Insyra 與 Python 之間傳遞變數。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/py">py 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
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
	// 建立 DataList 並設定名稱（名稱會在轉成 pandas.Series 時保留）
	xData := isr.DL.Of(45, 50, 55, 60, 65, 70, 75, 80, 85, 90).SetName("X Values")
	yData := isr.DL.Of(110, 120, 135, 145, 150, 160, 170, 180, 190, 200).SetName("Y Values")

	// 提交 Python 程式碼並取得回傳結果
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
		fmt.Println("錯誤:", err)
	} else {
		fmt.Println("結果:", result)
	}
}`,
            codeBlock: true,
            codeLanguage: "go",
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "parquet",
        subTitle: "Parquet 檔案支援",
        descriptions: {
          first: `提供 Apache Parquet 讀寫能力，並與 Insyra 的 DataTable / DataList 深度整合，支援串流、欄位選取與 CCL 篩選。v0.3.6 起篩選結果可以分批取得，讀檔前也能先看篩選打算怎麼跑、會不會整欄載入。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/parquet">parquet 套件包說明文件</a>',
        },
        collapses: {
          first: {
            title: "使用範例",
            content: `package main

import (
    "context"
    "github.com/HazelnutParadise/insyra/parquet"
)

func main() {
    ctx := context.Background()

    // 從 Parquet 檔案讀取 DataTable
    dt, err := parquet.Read(ctx, "data.parquet", parquet.ReadOptions{})
    if err != nil {
        panic(err)
    }

    // 使用 CCL 篩選資料並讀取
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
            copyButtonText: "複製",
          },
        },
      },
      {
        title: "arrowipc",
        subTitle: "Arrow IPC 與 Feather",
        descriptions: {
          first: `唯讀的 Arrow IPC 與 Feather V2 檔案支援，可以先檢查結構，再分批讀成 DataTable，讀到一半也能取消。v0.3.6 新增。`,
          end: '<a target="_blank" href="https://hazelnutparadise.github.io/insyra/#/arrowipc">arrowipc 套件說明文件</a>',
        },
      },
      {
        title: "engine",
        subTitle: "進階可重用底層元件",
        descriptions: {
          first: `<strong>engine</strong> 匯出部分 Insyra 內部實作，適合想在其他 Go 專案中重用 atomic helpers、CCL 工具與更底層 building blocks 的開發者。`,
          end: '<a target="_blank" href="https://github.com/HazelnutParadise/insyra/tree/main/engine">engine 套件說明</a>',
        },
      },
    ],
  },
};
