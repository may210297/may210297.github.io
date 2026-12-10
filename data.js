window.SITE_DATA = {
  profile: {
    name: "Yuan Ma",
    tagline: "AI Researcher · 📍 Beijing",
    bio: "AI Researcher at SimpleAI working on pre-training. Previously worked on embodied AI and vision-language-action models at Li Auto. M.S. from Tsinghua University and B.E. from Tongji University.",
    email: "610712916@qq.com",
    links: [
      { label: "Google Scholar", href: "https://scholar.google.com/citations?hl=en&user=pNCJBfgAAAAJ" },
      { label: "GitHub", href: "https://github.com/may210297" },
      { label: "X", href: "https://x.com/mayuan0602" },
      { label: "Email", href: "mailto:610712916@qq.com" }
    ]
  },
  education: [
    {
      period: "2022 - 2025",
      school: "Tsinghua University",
      degree: "M.S."
    },
    {
      period: "2017 - 2022",
      school: "Tongji University",
      degree: "B.E."
    }
  ],
  experience: [
    {
      period: "Present",
      org: "SimpleAI",
      role: "AI Researcher (Pre-training)"
    },
    {
      period: "Previously",
      org: "Li Auto",
      role: "AI Researcher (Embodied AI & Vision-Language-Action Models)"
    }
  ],
  publications: [
    {
      id: "fomovla",
      shortName: "FoMoVLA",
      title: "FoMoVLA: Bridging Visual Foresight and Motion Guidance for Vision-Language-Action Models",
      titleHref: "https://liauto-research.github.io/FoMoVLA/",
      venue: "AAAI 2027",
      role: "Co-First & Project Lead",
      image: "./assets/fomovla.png",
      imageAlt: "FoMoVLA architecture overview",
      authors: [
        { name: "Wei Li", marks: "*" },
        { name: "Peijin Jia", marks: "*" },
        { name: "Yuan Ma", marks: "*‡", self: true },
        { name: "Xuefeng Jiang" },
        { name: "Titong Jiang" },
        { name: "Sheng Sun" },
        { name: "Yujian Li" },
        { name: "Xin Wen" },
        { name: "Han Hong" },
        { name: "Zhikang Liu" },
        { name: "Bailin Li" },
        { name: "Kun Zhan", marks: "†" }
      ],
      summary: "Couples visual foresight with sparse 2D motion tracking during training, adding zero extra parameters at inference (98.8% LIBERO, 80.5% OOD).",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2607.14739" },
        { label: "project page", href: "https://liauto-research.github.io/FoMoVLA/" },
        { label: "code", href: "https://github.com/may210297/FoMoVLA" }
      ],
      bibtex: `@inproceedings{li2027fomovla,
  title     = {FoMoVLA: Bridging Visual Foresight and Motion Guidance for Vision-Language-Action Models},
  author    = {Wei Li and Peijin Jia and Yuan Ma and Xuefeng Jiang and Titong Jiang and Sheng Sun and Yujian Li and Xin Wen and Han Hong and Zhikang Liu and Bailin Li and Kun Zhan},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)},
  year      = {2027},
  url       = {https://arxiv.org/abs/2607.14739}
}`
    },
    {
      id: "vggtr",
      shortName: "VGGT-R",
      title: "Rethinking Efficient Multi-view 3D Geometric Perception by Exploiting Pretrained Registers as Cross-frame Proxies",
      titleHref: "https://gezbww.github.io/VGGT-R/",
      venue: "arXiv 2026",
      role: "Co-First",
      image: "./assets/vggtr.png",
      imageAlt: "VGGT-R framework with restricted attention and register-guided token selection",
      authors: [
        { name: "Xuefeng Jiang", marks: "*" },
        { name: "Zibin Geng", marks: "*" },
        { name: "Yuan Ma", marks: "*", self: true },
        { name: "Jia Li" },
        { name: "Peijin Jia" },
        { name: "Sheng Sun" },
        { name: "Wenke Huang" },
        { name: "Guoping Pan" },
        { name: "Yi Cheng" },
        { name: "Yuheng Wang" },
        { name: "Liujiang Yan", marks: "†" },
        { name: "Ke Wang", marks: "†" }
      ],
      summary: "Training-free acceleration for VGGT using pretrained register tokens as cross-frame proxies, cutting front-end attention by ~99% for a 3.2x speedup at 1,000 frames while improving 7-Scenes depth (+16.7%) and reconstruction (+28.1%).",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2612.07812" },
        { label: "project page", href: "https://gezbww.github.io/VGGT-R/" }
      ],
      bibtex: `@misc{jiang2026vggtr,
  title         = {Rethinking Efficient Multi-view {3D} Geometric Perception by Exploiting Pretrained Registers as Cross-frame Proxies},
  author        = {Xuefeng Jiang and Zibin Geng and Yuan Ma and Jia Li and Peijin Jia and Sheng Sun and Wenke Huang and Guoping Pan and Yi Cheng and Yuheng Wang and Liujiang Yan and Ke Wang},
  year          = {2026},
  eprint        = {2612.07812},
  archivePrefix = {arXiv},
  url           = {https://arxiv.org/abs/2612.07812}
}`
    },
    {
      id: "lightvla",
      shortName: "LightVLA",
      title: "The Better You Learn, The Smarter You Prune: Towards Efficient Vision-Language-Action Models via Differentiable Token Pruning",
      titleHref: "https://liauto-research.github.io/LightVLA/",
      venue: "ICRA 2026",
      role: "Project Lead",
      image: "./assets/lightvla.jpg",
      imageAlt: "LightVLA differentiable visual token pruning framework",
      authors: [
        { name: "Titong Jiang", marks: "*" },
        { name: "Xuefeng Jiang", marks: "*" },
        { name: "Yuan Ma", marks: "‡", self: true },
        { name: "Xin Wen" },
        { name: "Bailin Li" },
        { name: "Kun Zhan" },
        { name: "Peng Jia" },
        { name: "Yahui Liu" },
        { name: "Sheng Sun" },
        { name: "Xianpeng Lang" }
      ],
      summary: "Parameter-free differentiable visual token pruning for VLA models (-59.1% FLOPs, -38.2% latency, +2.6% LIBERO success).",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2509.12594" },
        { label: "project page", href: "https://liauto-research.github.io/LightVLA/" },
        { label: "code", href: "https://github.com/LiAutoAD/LightVLA" },
        { label: "checkpoints", href: "https://huggingface.co/TTJiang/models?search=lightvla" }
      ],
      bibtex: `@inproceedings{jiang2026lightvla,
  title     = {The Better You Learn, The Smarter You Prune: Towards Efficient Vision-Language-Action Models via Differentiable Token Pruning},
  author    = {Titong Jiang and Xuefeng Jiang and Yuan Ma and Xin Wen and Bailin Li and Kun Zhan and Peng Jia and Yahui Liu and Sheng Sun and Xianpeng Lang},
  booktitle = {IEEE International Conference on Robotics and Automation (ICRA)},
  year      = {2026},
  url       = {https://arxiv.org/abs/2509.12594}
}`
    }
  ],
  blogs: [
    // Add published public technical blogs here; the section renders automatically once non-empty.
    // Example:
    // {
    //   date: "2026.12",
    //   title: "Blog Title",
    //   org: "SimpleAI Tech Blog",
    //   role: "Author",
    //   href: "https://...",
    //   summary: "One-line technical takeaway."
    // }
  ],
  updates: [
    {
      date: "2026.12",
      text: "VGGT-R (training-free multi-view 3D geometric perception acceleration via pretrained registers) released on arXiv."
    },
    {
      date: "2026.11",
      text: "FoMoVLA was accepted to AAAI 2027; training and zero-overhead inference code released on GitHub."
    },
    {
      date: "2026.01",
      text: "LightVLA was accepted to ICRA 2026; code and pretrained checkpoints released."
    }
  ]
};
