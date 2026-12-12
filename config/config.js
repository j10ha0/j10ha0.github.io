var config = {
    /* Personal profile data for j10ha0 */
    name: "j10ha0",
    sex: "ML Systems · AI Infra · AI Workflows",
    age: "China",
    phone: '<a href="https://github.com/j10ha0" target="_blank" rel="noopener noreferrer">github.com/j10ha0</a>',
    email: "3208640025@qq.com",
    address: '<a href="https://j10ha0.github.io/" target="_blank" rel="noopener noreferrer">j10ha0.github.io</a>',
    qq: '<a href="https://j10ha0.github.io/maid-live2d-studio/" target="_blank" rel="noopener noreferrer">AI Workflow Demo: Maid Live2D Motion Studio ↗</a>',
    log: "j10ha0",
    excpect_work: "ML Systems / AI Infra / AI Workflow Engineering",

    motto: [
        "一緒にトロフィーを掲げよう、千早愛音！",
        "Focus on ML Systems, AI Infra & AI Workflows.",
        "Build from first principles — from virtual GPU drivers to agent workflows.",
        "Understand the metal, ship the workflow."
    ],

    welcome: "ML Systems · AI Infra · AI Workflows<br>C / C++ · Python · TypeScript<br>Virtual GPU · Inference Systems · Agent Workflows<br>Welcome to my homepage.",

    about: "<p>你好，我是 <strong>j10ha0</strong>，专注于 <strong>ML Systems</strong>、<strong>AI Infra</strong> 与 <strong>AI 工作流（AI Workflows）</strong>。</p>" +
        "<p>热衷于从底层系统吃透 AI 基础设施原理——包括自制虚拟 GPU 与 Qwen2-0.5B INT8 推理栈（<code>gpgpu_driver</code>）、并行与分布式机器学习系统实践（<code>mlsys-infra</code> / <code>cs336-j10-study</code> / <code>qemu_L</code>）。</p>" +
        "<p>同时持续构建高效可落地的 AI 工程工作流与 Agent 工具链，涵盖远程开发代理（<code>dsh-remote</code>）、AI 辅助扩展套件与自动化生成管线（<code>maid-live2d-studio</code>）。</p>",

    skills: [
        ["C / C++ & GPU Systems", 90, "#38bdf8"],
        ["ML Systems & Inference", 90, "#818cf8"],
        ["AI Infra & Parallelism", 88, "#34d399"],
        ["AI Workflows & Agents", 88, "#f59e0b"],
        ["Python & PyTorch", 90, "#22c55e"],
        ["TypeScript / Linux / QEMU", 84, "#14b8a6"]
    ],

    skills_description: "<ul>" +
        "<li><strong>ML Systems</strong>：熟悉 SIMT 执行模型、PCI 驱动、类 CUDA 运行时抽象、算子实现与 INT8 量化推理。</li>" +
        "<li><strong>AI Infra</strong>：深入实践并行计算、分布式训练、LLM 底层架构与高效推理基础设施（CS149 / CS229S / CS336 / 15-849）。</li>" +
        "<li><strong>AI 工作流（AI Workflows）</strong>：擅长设计端到端 Agent 自动化管线、SSH/SFTP 远程工作区代理与 AI 提效扩展工具。</li>" +
        "<li><strong>底层与全栈工程</strong>：具备 Linux / QEMU 虚拟化经验，能独立完成从底层 C/Python 引擎到 TypeScript/WebGL 交互应用的全链路交付。</li>" +
        "</ul>",

    portfolio: [
        [
            "./images/card-gpgpu.png",
            "https://github.com/j10ha0/gpgpu_driver",
            "gpgpu_driver",
            "在自制虚拟 GPU 上运行 Qwen2-0.5B INT8 推理：从零手写 RISC-V SIMT 解释器、PCI 驱动、类 CUDA 用户态运行时库与算子库。"
        ],
        [
            "./images/card-mlsys.png",
            "https://github.com/j10ha0/mlsys-infra",
            "mlsys-infra",
            "面向实战的 ML Systems 与 AI Infra 体系沉淀，覆盖 Stanford CS149、CS229S 与 CMU 15-849 核心并行与系统工程实践。"
        ],
        [
            "./images/card-cs336.png",
            "https://github.com/j10ha0/cs336-j10-study",
            "CS336 & QEMU Systems",
            "大语言模型从零构建（Stanford CS336）与 QEMU 底层系统虚拟化（qemu_L）深度实践仓库。"
        ],
        [
            "./images/card-dsh.png",
            "https://github.com/j10ha0/dsh-remote",
            "dsh-remote",
            "DeepSeek Harness 远程工作区 AI 代理：支持 SSH 鉴权、远程 rw_* 工具执行与 SFTP 实时本地镜像同步。"
        ],
        [
            "./images/card-aix.png",
            "https://github.com/j10ha0/dsh-aix-sidebar",
            "DSH AIX Workflow Suite",
            "面向 AI 工作流的侧边栏与文献辅助扩展（dsh-aix-sidebar / dsh-aix-literature），提升上下文检索与研发效率。"
        ],
        [
            "./images/card-live2d.png",
            "https://j10ha0.github.io/maid-live2d-studio/",
            "maid-live2d-studio",
            "AI 驱动的端到端创意工作流实践：21 部件 WebGL Live2D、3D 球面九向转头、120Hz 风场物理与单文件离线 HTML（点击直达在线 Demo）。"
        ]
    ],

    work: [
        [
            "ML Systems",
            "<br>Virtual GPU &amp; Inference",
            "<p><strong>gpgpu_driver · 从零构建类 CUDA 执行栈</strong></p>" +
            "<p>独立实现 RISC-V SIMT 解释器、虚拟 PCI 驱动、用户态运行时库与基础算子库，在自制虚拟 GPU 上完成 Qwen2-0.5B INT8 推理全链路探索。</p>" +
            "<p>结合 <code>qemu_L</code> 与 <code>cs336-j10-study</code>，持续深入底层虚拟化与大语言模型系统实现。</p>"
        ],
        [
            "AI Infra",
            "<br>Parallel &amp; Distributed ML",
            "<p><strong>mlsys-infra · 机器学习基础设施体系实践</strong></p>" +
            "<p>围绕 Stanford CS149 / CS229S 与 CMU 15-849 系统化打磨并行计算、硬件感知算子优化、显存调度与高吞吐训练/推理架构。</p>"
        ],
        [
            "AI Workflows",
            "<br>Agent Tooling &amp; Pipelines",
            "<p><strong>工程代理与端到端 AI 自动化工作流</strong></p>" +
            "<p>构建 <code>dsh-remote</code>（SSH + SFTP 本地工作区镜像代理）与 <code>dsh-aix-sidebar</code> / <code>dsh-aix-literature</code> 扩展工具链，同时探索 AI 生成与前端工程结合的自动化交付管线（<code>maid-live2d-studio</code>）。</p>"
        ]
    ],

    others: [
        [
            "2026-12",
            "Maid Live2D AI 工作流上线",
            "通过 AI 拆件与 WebGL 自动化管线完成 21 部件高精度 Live2D Studio，支持 3D 九向转头、120Hz 风场与单文件离线交付。"
        ],
        [
            "2026",
            "gpgpu_driver 虚拟 GPU 推理实践",
            "从零手写 RISC-V SIMT 解释器、PCI 驱动与类 CUDA 运行时，打通自制虚拟 GPU 上的 Qwen2-0.5B INT8 推理。"
        ],
        [
            "2026",
            "DSH 远程代理与 AI 扩展套件",
            "开源 dsh-remote 远程工作区工具与 dsh-aix-sidebar / dsh-aix-literature 等 AI 工作流插件。"
        ],
        [
            "Ongoing",
            "ML Systems &amp; AI Infra 持续沉淀",
            "围绕 mlsys-infra、cs336-j10-study 与 qemu_L 持续输出系统级代码与工程笔记。"
        ]
    ],

    icon: [
        ["./svg/github.svg", "https://github.com/j10ha0", "GitHub · j10ha0"],
        ["./svg/博客.svg", "https://j10ha0.github.io/maid-live2d-studio/", "Maid Live2D Studio ↗"]
    ],

    url: [
        "./images/index_background.jpg",
        "./images/avatar.jpg",
        "./images/work-bk.png",
        "./images/4.jpg"
    ]
};
