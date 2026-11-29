export const HowToUse = {
  title: "Get Started with Insyra",
  subtitle: "Explore the Next-Generation Data Analysis Experience",
  installationSection: {
    title: "Installation",
    description: "Run the following command in the terminal to install Insyra:",
    goBeginner: {
      text: "Go Beginner?",
      link: "https://github.com/HazelnutParadise/insyra?tab=readme-ov-file#for-those-new-to-golang",
    },
    container: {
      description:
        "No Go on this machine? With Docker, one command opens the Insyra REPL on the files in your current folder. The image carries the insyra CLI and a full Go toolchain, for amd64 and arm64.",
      docs: {
        text: "About the container image",
        link: "https://github.com/HazelnutParadise/insyra/blob/main/Docs/container.md",
      },
    },
  },
  ideSection: {
    title: "Dedicated IDE: Idensyra",
    description:
      "Idensyra is built with Wails and comes with a built-in Go runtime and pre-installed Insyra, allowing you to focus on data analysis tasks.",
    downloadButton: {
      text: "Download Idensyra",
    },
    viewPage: {
      text: "Learn More",
      link: "#Idensyra",
    },
    repo: {
      text: "View Idensyra Source Code",
      link: "https://github.com/HazelnutParadise/idensyra",
    },
    features: [
      {
        icon: "⚡",
        title: "No Environment Required",
        description: "Built-in Go interpreter",
      },
      {
        icon: "🎯",
        title: "Ready to Use",
        description: "Built-in Insyra, ready to use",
      },
      {
        icon: "▶️",
        title: "Real-time Execution",
        description: "Support real-time execution of code",
      },
      {
        icon: "🎨",
        title: "Colored Output",
        description: "Support rich, colored terminal output for easier reading",
      },
    ],
  },
  quickLinks: {
    title: "Start Data Analysis Now",
    description:
      "Ready to start using Insyra? Interact with AI through online chat or MCP server for instant help.",
    chat: {
      text: "Chat with AI",
      link: "https://context7.com/hazelnutparadise/insyra?tab=chat",
    },
    mcp: {
      text: "MCP Server",
      link: "https://gitmcp.io/HazelnutParadise/insyra",
    },
  },
};
