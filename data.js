window.SITE_DATA = {
  profile: {
    name: "Yuan Ma",
    tagline: "AI Researcher & Builder · Beijing",
    bio: [
      "Exploring open problems in AI and building systems that work. Selected papers and open-source releases are listed below."
    ],
    email: "yma020178@gmail.com",
    links: [
      {
        label: "Google Scholar",
        href: "https://scholar.google.com/citations?hl=en&user=pNCJBfgAAAAJ",
        icon: "scholar"
      },
      {
        label: "GitHub",
        href: "https://github.com/may210297",
        icon: "github"
      },
      {
        label: "X",
        href: "https://x.com/mayuan0602",
        icon: "x"
      },
      {
        label: "Email",
        href: "mailto:yma020178@gmail.com",
        icon: "mail"
      }
    ]
  },
  publications: [
    {
      id: "fomovla",
      shortName: "FoMoVLA",
      title: "FoMoVLA: Bridging Visual Foresight and Motion Guidance for Vision-Language-Action Models",
      venue: "AAAI 2027",
      role: "Co-First & Project Lead",
      year: 2027,
      image: "./assets/fomovla.png",
      imageAlt: "FoMoVLA framework architecture coupling visual foresight prediction with sparse 2D point tracking via Future-Conditioned Cross-Attention",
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
      summary: "Couples compact visual foresight feature prediction with patch-aligned sparse 2D point tracking through Future-Conditioned Cross-Attention during training. All auxiliary decoders and teacher trackers are discarded at deployment, adding zero extra inference parameters.",
      metrics: [
        "98.8% LIBERO",
        "80.5% LIBERO-Plus OOD",
        "56.9% RoboCasa GR-1",
        "0 Extra Inference Params"
      ],
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2607.14739" },
        { label: "Project Page", href: "https://liauto-research.github.io/FoMoVLA/" },
        { label: "Code", href: "https://github.com/may210297/FoMoVLA" }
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
      id: "lightvla",
      shortName: "LightVLA",
      title: "The Better You Learn, The Smarter You Prune: Towards Efficient Vision-Language-Action Models via Differentiable Token Pruning",
      venue: "ICRA 2026",
      role: "Project Lead",
      year: 2026,
      image: "./assets/lightvla.jpg",
      imageAlt: "LightVLA differentiable visual token pruning framework using dynamic queries and Gumbel-Softmax selection",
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
      summary: "Introduces parameter-free, performance-driven visual token pruning via dynamic queries and Gumbel-Softmax selection, retaining task-critical visual tokens without heuristic thresholds to improve both inference speed and manipulation success.",
      metrics: [
        "-59.1% FLOPs",
        "-38.2% Latency",
        "+2.6% LIBERO Success",
        "0 Extra Trainable Params"
      ],
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2509.12594" },
        { label: "Project Page", href: "https://liauto-research.github.io/LightVLA/" },
        { label: "Code", href: "https://github.com/LiAutoAD/LightVLA" },
        { label: "Checkpoints", href: "https://huggingface.co/TTJiang/models?search=lightvla" }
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
  updates: [
    {
      date: "2026.11",
      text: "FoMoVLA was accepted to AAAI 2027, with clean open-source training and zero-overhead inference code released on GitHub."
    },
    {
      date: "2026.01",
      text: "LightVLA was accepted to ICRA 2026, with code and pretrained checkpoints publicly released."
    }
  ]
};
