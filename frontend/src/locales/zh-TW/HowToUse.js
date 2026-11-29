export const HowToUse = {
  title: "開始使用 Insyra",
  subtitle: "探索次世代資料分析體驗",
  installationSection: {
    title: "安裝 Insyra",
    description: "在終端機中執行以下指令來安裝 Insyra：",
    goBeginner: {
      text: "Go 初學者？",
      link: "https://github.com/HazelnutParadise/insyra/blob/main/README_TW.md#%E8%87%B4%E5%88%9D%E5%AD%B8%E8%80%85",
    },
    container: {
      description:
        "不想裝 Go？只要有 Docker，一行指令就能打開 Insyra REPL，目前資料夾裡的檔案直接拿來分析。映像內含 insyra CLI 與完整 Go 工具鏈，amd64 與 arm64 都有。",
      docs: {
        text: "容器映像說明",
        link: "https://github.com/HazelnutParadise/insyra/blob/main/Docs/container.md",
      },
    },
  },
  ideSection: {
    title: "專屬 IDE：Idensyra",
    description:
      "Idensyra 基於 Wails 建構，內建 Go 執行環境並預裝 Insyra，讓您專注於資料分析工作。",
    downloadButton: {
      text: "下載 Idensyra",
    },
    viewPage: {
      text: "進一步了解",
      link: "#Idensyra",
    },
    repo: {
      text: "查看 Idensyra 原始碼",
      link: "https://github.com/HazelnutParadise/idensyra",
    },
    features: [
      {
        icon: "⚡",
        title: "無需環境",
        description: "內建 Go 運行環境",
      },
      {
        icon: "🎯",
        title: "開箱即用",
        description: "內建 Insyra，隨寫隨用",
      },
      {
        icon: "▶️",
        title: "即時執行",
        description: "支援程式碼即時執行",
      },
      {
        icon: "🎨",
        title: "彩色輸出",
        description: "支援豐富的彩色終端輸出，便於閱讀",
      },
    ],
  },
  quickLinks: {
    title: "立刻開始分析工作",
    description:
      "想立即開始使用 Insyra？透過線上聊天或 MCP 伺服器與 AI 互動，取得即時協助。",
    chat: {
      text: "與 AI 對談",
      link: "https://context7.com/hazelnutparadise/insyra?tab=chat",
    },
    mcp: {
      text: "MCP 伺服器",
      link: "https://gitmcp.io/HazelnutParadise/insyra",
    },
  },
};
