var config = {
    /* Personal profile data for j10ha0 */
    name: "j10ha0",
    sex: "AI Systems · ML Infra · Full-Stack Builder",
    age: "China",
    phone: '<a href="https://github.com/j10ha0" target="_blank" rel="noopener noreferrer">github.com/j10ha0</a>',
    email: "3208640025@qq.com",
    address: '<a href="https://j10ha0.github.io/" target="_blank" rel="noopener noreferrer">j10ha0.github.io</a>',
    qq: '<a href="https://j10ha0.github.io/maid-live2d-studio/" target="_blank" rel="noopener noreferrer">Live Interactive Demo: Maid Live2D Motion Studio ↗</a>',
    log: "j10ha0",
    excpect_work: "AI Systems / ML Infrastructure / GPU & Agent Engineering",

    motto: [
        "一緒にトロフィーを掲げよう、千早愛音！",
        "Build from first principles — from virtual GPU drivers to WebGL graphics.",
        "Understand the metal, ship the experience.",
        "Systems engineering meets generative AI."
    ],

    welcome: "AI Systems &amp; ML Infra Engineer<br>C / C++ · Python · TypeScript · WebGL<br>Virtual GPU · ML Systems · AI Agents &amp; Live2D<br>Welcome to my homepage.",

    about: "<p>你好，我是 <strong>j10ha0</strong>，专注于 <strong>AI 底层系统（ML Systems / GPU 驱动与运行时）</strong>、<strong>AI Agent 工程工具</strong> 与 <strong>WebGL 互动图形应用</strong>。</p>" +
        "<p>热衷于从零手写底层系统来吃透原理——包括自制虚拟 GPU（RISC-V SIMT 解释器、PCI 驱动、类 CUDA 运行时与 Qwen2-0.5B INT8 推理引擎）、分布式/并行机器学习系统（CS149 / CS229S / CS336）与 QEMU 虚拟化实践。</p>" +
        "<p>同时也在探索多模态信号感知（EMG 肌电 + 视觉人机交互）以及 AI 驱动的创意工程，例如纯 WebGL + 120Hz 物理风场的高精度 Live2D Motion Studio。</p>",

    skills: [
        ["C / C++ & GPU Systems", 90, "#38bdf8"],
        ["Python & PyTorch / ML", 92, "#34d399"],
        ["ML Systems & Inference", 88, "#818cf8"],
        ["TypeScript / JavaScript", 86, "#f59e0b"],
        ["WebGL / PixiJS / Graphics", 82, "#f472b6"],
        ["Linux / QEMU / DevOps", 84, "#14b8a6"]
    ],

    skills_description: "<ul>" +
        "<li><strong>GPU 与推理系统</strong>：熟悉 SIMT 执行模型、PCI 驱动、类 CUDA 运行时抽象、算子优化与 INT8 量化推理。</li>" +
        "<li><strong>机器学习系统（MLSys）</strong>：深入实践并行计算、分布式训练、LLM 底层架构与高效推理基础设施。</li>" +
        "<li><strong>AI Agent 与开发工具</strong>：擅长构建 SSH/SFTP 远程工作区代理、AI 文献/侧边栏插件与自动化工作流。</li>" +
        "<li><strong>多模态感知与图形</strong>：具备 EMG 生物电信号域适应、HOI 视觉检测及 WebGL 2.5D 网格变形与实时面捕经验。</li>" +
        "</ul>",

    portfolio: [
        [
            "./images/card-gpgpu.png",
            "https://github.com/j10ha0/gpgpu_driver",
            "gpgpu_driver",
            "在自制虚拟 GPU 上运行 Qwen2-0.5B INT8 推理：从零手写 RISC-V SIMT 解释器、PCI 驱动、类 CUDA 用户态运行时库与算子库。"
        ],
        [
            "./images/card-live2d.png",
            "https://j10ha0.github.io/maid-live2d-studio/",
            "maid-live2d-studio",
            "高精度 WebGL Live2D Motion Studio：21 部件 PixiJS 网格、3D 球面九向转头、120Hz 分区风场物理、MediaPipe 面捕与单文件离线 HTML（点击直达在线体验）。"
        ],
        [
            "./images/card-mlsys.png",
            "https://github.com/j10ha0/mlsys-infra",
            "mlsys-infra",
            "面向工程与实战的机器学习系统知识库与代码实践，覆盖 Stanford CS149、CS229S 与 CMU 15-849 核心体系。"
        ],
        [
            "./images/card-dsh.png",
            "https://github.com/j10ha0/dsh-remote",
            "dsh-remote & AIX Suite",
            "DeepSeek Harness 远程工作区助手（SSH 鉴权、远程 rw_* 工具执行、SFTP 实时本地镜像）及 AI 文献/侧边栏扩展生态。"
        ],
        [
            "./images/card-emg.png",
            "https://github.com/j10ha0/emg_cammera",
            "EMG & HOI Vision",
            "多模态肌电信号（EMG）采集与无监督域适应（unsup_emgenh_adaptation），以及视觉人-物交互（hoi_det）检测研究。"
        ],
        [
            "./images/card-cs336.png",
            "https://github.com/j10ha0/cs336-j10-study",
            "CS336 & QEMU Systems",
            "大语言模型从零构建系统学习（Stanford CS336）与 QEMU 底层系统虚拟化实验仓库。"
        ]
    ],

    work: [
        [
            "Systems &amp; GPU",
            "<br>Virtual GPU &amp; Inference",
            "<p><strong>gpgpu_driver · 从零构建类 CUDA 执行栈</strong></p>" +
            "<p>为了彻底打通硬件指令集到大模型推理的全链路，独立实现了 RISC-V SIMT 解释器、虚拟 PCI 设备驱动、用户态运行时与算子库，并在自制虚拟 GPU 上跑通 Qwen2-0.5B INT8 推理。</p>" +
            "<p>同步系统化梳理了 Stanford CS149 / CS229S / CS336 与 CMU 15-849 的并行计算与 ML Infra 实践。</p>"
        ],
        [
            "AI Agents &amp; WebGL",
            "<br>Interactive Tools &amp; Live2D",
            "<p><strong>Developer Tools &amp; WebGL Motion Studio</strong></p>" +
            "<p>开发面向远程工程协作的 <code>dsh-remote</code>（SSH + SFTP 本地工作区镜像）与 AI 文献辅助扩展（<code>dsh-aix-sidebar</code> / <code>dsh-aix-literature</code>）。</p>" +
            "<p>结合生成式 AI 与 WebGL 图形学，打造零 Cubism 依赖的 <code>maid-live2d-studio</code>，支持 3D 球面九向转头、动态投影、120Hz 风场弹簧与实时摄像头面捕。</p>"
        ],
        [
            "Research",
            "<br>EMG &amp; Multimodal Vision",
            "<p><strong>生物电信号域适应与人-物交互视觉感知</strong></p>" +
            "<p>探索肌电（EMG）与视觉融合感知（<code>emg_cammera</code>）、无监督肌电增强与域适应（<code>unsup_emgenh_adaptation</code>）以及 HOI 交互检测（<code>hoi_det</code>）。</p>"
        ]
    ],

    others: [
        [
            "2026-12",
            "Maid Live2D Motion Studio 上线",
            "发布 21 部件高精度 WebGL Live2D 互动站，集成 3D 九向转头、120Hz 多区域风场物理、MediaPipe 面捕与 3.16 MB 单文件离线 HTML。"
        ],
        [
            "2026",
            "gpgpu_driver 虚拟 GPU 推理实践",
            "从零手写 RISC-V SIMT 解释器、PCI 驱动与类 CUDA 运行时，挑战自制虚拟 GPU 跑通 Qwen2-0.5B INT8 推理。"
        ],
        [
            "2026",
            "DeepSeek Harness 远程与文献生态",
            "开源 dsh-remote 远程工作区代理及 dsh-aix-sidebar / dsh-aix-literature 等 AI 效率工具。"
        ],
        [
            "Ongoing",
            "ML Systems &amp; 底层系统深耕",
            "持续沉淀 mlsys-infra、cs336-j10-study 与 qemu_L 学习与工程项目。"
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
