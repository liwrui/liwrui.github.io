// ref preserves existing page anchors. id is the permanent publication number; area sets the research track.
const papers = [
  {
    "ref": "A01",
    "area": "C",
    "id": 9,
    "year": 2026,
    "venue": "IEEE TMM",
    "title": "Task-Uncertainty-Aware Video Restoration for Time-varying Unknown Degradations",
    "authors": "Wenrui Li, Hongtao Chen, Ruyi Zhang, Zhe Yang, Wangmeng Zuo, Xiaopeng Fan#"
  },
  {
    "ref": "A02",
    "area": "C",
    "id": 22,
    "year": 2027,
    "venue": "AAAI",
    "title": "PFE-Net: A Dual-Branch Physics-Constrained Frequency Enhancement Network for Underwater Image Enhancement",
    "authors": "Zitong Hu*, Wenrui Li*, Shengwei Tian, Kui Jiang, Boyun Li, Jiantao Zhou, Xiaopeng Fan"
  },
  {
    "ref": "A03",
    "area": "A",
    "id": 7,
    "year": 2024,
    "venue": "IEEE TMM",
    "title": "Multi-Scale Spiking Pyramid Wireless Communication Framework for Food Recognition",
    "authors": "Wenrui Li, Jiahui Li, Mengyao Ma, Xiaopeng Hong, Xiaopeng Fan#"
  },
  {
    "ref": "A04",
    "area": "C",
    "id": 29,
    "year": 2026,
    "venue": "Remote Sensing",
    "title": "HAFNet: Hybrid Attention Fusion Network for Remote Sensing Pansharpening",
    "authors": "Dan Xu*, Jinyu Zhang*, Wenrui Li#, Xingtao Wang, Penghong Wang, Xiaopeng Fan",
    "doi": "10.3390/rs18030526"
  },
  {
    "ref": "A05",
    "area": "C",
    "id": 33,
    "year": 2026,
    "venue": "ACM MM Asia Workshop",
    "title": "PanoExtend: An omnidirectional image super-resolution method based on spherical expansion",
    "authors": "Xingtao Wang, Kaixin Wu, Jinyu Zhang, Yuxuan Wang, Wenrui Li#"
  },
  {
    "ref": "A06",
    "area": "A",
    "id": 34,
    "year": 2019,
    "venue": "CISP-BMEI",
    "title": "A Jacobi-Like Algorithm for the General Joint Diagonalization Problem with Its Application to Blind Source Separation",
    "authors": "Wenrui Li, Jifei Miao, Guanghui Cheng#"
  },
  {
    "ref": "A07",
    "area": "C",
    "id": 35,
    "year": 2026,
    "venue": "ICML",
    "title": "Just Noticeable Difference Modeling for Deep Visual Features",
    "authors": "Rui Zhao, Wenrui Li, Lin Zhu, Yajing Zheng, Weisi Lin#"
  },
  {
    "ref": "A08",
    "area": "A",
    "id": 40,
    "year": 2026,
    "venue": "AAAI",
    "title": "T-GVC: Trajectory-Guided Generative Video Coding at Ultra-Low Bitrates",
    "authors": "Zhitao Wang, Hengyu Man#, Wenrui Li, Xingtao Wang, Xiaopeng Fan, Debin Zhao"
  },
  {
    "ref": "A09",
    "area": "A",
    "id": 41,
    "year": 2026,
    "venue": "AAAI",
    "title": "MRT: Learning Compact Representations with Mixed RWKV-Transformer for Extreme Image Compression",
    "authors": "Han Liu, Hengyu Man#, Xingtao Wang, Wenrui Li, Debin Zhao"
  },
  {
    "ref": "A10",
    "area": "A",
    "id": 47,
    "year": 2026,
    "venue": "ACM MM Asia Workshop",
    "title": "Spike Camera Image Reconstruction Based on an Efficient Spiking Transformer",
    "authors": "Rui Zhao, Jiyuan Zhang, Yanchen Dong, Wenrui Li, Yajing Zheng#"
  },
  {
    "ref": "A11",
    "area": "C",
    "id": 49,
    "year": 2026,
    "venue": "IEEE JSTARS",
    "title": "HymNet: A Hybrid Multi-Granularity Perception Network for Small Target Detection",
    "authors": "Dongjie Zhou, Chang Liu, Jiajun Zhu, Wenrui Li, Yong Wang#, Xiaopeng Fan#"
  },
  {
    "ref": "A12",
    "area": "A",
    "id": 53,
    "year": 2026,
    "venue": "ICASSP",
    "title": "Dynamical Isometry Based Rigorous Fair Neural Architecture Search",
    "authors": "JianXiang Luo, Guanghui Cheng, Junyi Hu, Wenrui Li"
  },
  {
    "ref": "A13",
    "area": "A",
    "id": 54,
    "year": 2019,
    "venue": "Neurocomputing",
    "title": "Non-orthogonal approximate joint diagonalization of non-Hermitian matrices in the least-squares sense",
    "authors": "Jifei Miao, Guanghui Cheng#, Wenrui Li, Gong Zhang"
  },
  {
    "ref": "A14",
    "area": "A",
    "id": 55,
    "year": 2020,
    "venue": "Numerical Linear Algebra with Applications",
    "title": "A unitary joint diagonalization algorithm for nonsymmetric higher‐order tensors based on Givens‐like rotations",
    "authors": "Jifei Miao, Guanghui Cheng#, Wenrui Li, Eric Moreau"
  },
  {
    "ref": "B01",
    "area": "C",
    "id": 1,
    "year": 2026,
    "venue": "IEEE TPAMI",
    "title": "Language-Guided Graph Representation Learning for Video Summarization",
    "authors": "Wenrui Li, Wei Han, Hengyu Man, Wangmeng Zuo, Xiaopeng Fan#, Yonghong Tian",
    "arxiv": "2511.10953",
    "doi": "10.1109/TPAMI.2025.3633657",
    "figure": "video"
  },
  {
    "ref": "B02",
    "area": "B",
    "id": 4,
    "year": 2026,
    "venue": "IEEE TIP",
    "title": "Semantic-Decoupled and Knowledge-Shared Probabilistic Mapping Network for Multi-Grained Cross-Modal Retrieval",
    "authors": "Wenrui Li, Yeyu Chai, Liang-Jian Deng, Ruiqin Xiong, Xiaopeng Fan#, Yonghong Tian",
    "doi": "10.1109/TIP.2026.3697617"
  },
  {
    "ref": "B03",
    "area": "A",
    "id": 2,
    "year": 2024,
    "venue": "IEEE TIP",
    "title": "Spiking Tucker Fusion Transformer for Audio-Visual Zero-Shot Learning",
    "authors": "Wenrui Li, Penghong Wang, Ruiqin Xiong, Xiaopeng Fan#",
    "arxiv": "2407.08130",
    "doi": "10.1109/TIP.2024.3430080",
    "figure": "spiking"
  },
  {
    "ref": "B04",
    "area": "A",
    "id": 3,
    "year": 2025,
    "venue": "IEEE TIP",
    "title": "Spiking Variational Graph Representation Inference for Video Summarization",
    "authors": "Wenrui Li, Wei Han, Liang-Jian Deng, Ruiqin Xiong, Xiaopeng Fan#",
    "doi": "10.1109/TIP.2025.3602649",
    "arxiv": "2508.15389"
  },
  {
    "ref": "B05",
    "area": "B",
    "id": 5,
    "year": 2024,
    "venue": "IEEE TCSVT",
    "title": "Multi-layer Probabilistic Association Reasoning Network for Image-Text Retrieval",
    "authors": "Wenrui Li, Ruiqin Xiong, Xiaopeng Fan#",
    "doi": "10.1109/TCSVT.2024.3394551"
  },
  {
    "ref": "B06",
    "area": "A",
    "id": 6,
    "year": 2026,
    "venue": "SCIENTIA SINICA Informationis",
    "title": "SpikeMba: 用于时序视频定位的多模态脉冲显著性Mamba",
    "authors": "李文瑞, 洪晓鹏, 熊瑞勤, 左旺孟, 范晓鹏#"
  },
  {
    "ref": "B07",
    "area": "A",
    "id": 10,
    "year": 2023,
    "venue": "IEEE TCSVT",
    "title": "Neuron-Based Spiking Transmission and Reasoning Network for Robust Image-Text Retrieval",
    "authors": "Wenrui Li, Zhengyu Ma, Liang-Jian Deng, Xiaopeng Fan#, Yonghong Tian",
    "doi": "10.1109/TCSVT.2022.3233042"
  },
  {
    "ref": "B08",
    "area": "A",
    "id": 11,
    "year": 2025,
    "venue": "IEEE TCSVT",
    "title": "Multi-Timescale Motion-Decoupled Spiking Transformer for Audio-Visual Zero-Shot Learning",
    "authors": "Wenrui Li, Penghong Wang, Xingtao Wang, Wangmeng Zuo, Xiaopeng Fan#, Yonghong Tian",
    "arxiv": "2505.19938",
    "doi": "10.1109/TCSVT.2025.3574499"
  },
  {
    "ref": "B09",
    "area": "B",
    "id": 15,
    "year": 2023,
    "venue": "ACM MM",
    "title": "Reservoir Computing Transformer for Image Text Retrieval",
    "authors": "Wenrui Li, Zhengyu Ma#, Liang-Jian Deng, Penghong Wang, Jinqiao Shi, Xiaopeng Fan#"
  },
  {
    "ref": "B10",
    "area": "A",
    "id": 16,
    "year": 2023,
    "venue": "ACM MM",
    "title": "Motion Decoupled Spiking Transformer for Audio Visual Zero-Shot Learning",
    "authors": "Wenrui Li, XiLe Zhao, Zhengyu Ma#, Xingtao Wang, Xiaopeng Fan#, Yonghong Tian"
  },
  {
    "ref": "B11",
    "area": "C",
    "id": 17,
    "year": 2026,
    "venue": "ACM MM",
    "title": "Dynamic Masked Mixture-of-Experts with Sparse-Constrained Reinforcement Learning for Video Temporal Grounding",
    "authors": "Yeyu Chai, Wei Han, Haoyu Zhuang, Rui Zhao, Wenrui Li#, Xiaopeng Fan"
  },
  {
    "ref": "B12",
    "area": "B",
    "id": 18,
    "year": 2025,
    "venue": "ACM MM",
    "title": "Discrepancy-Aware Attention Network for Enhanced Audio-Visual Zero-Shot Learning",
    "authors": "RunLin Yu*, Yipu Gong*, Wenrui Li#, Aiwen Sun, Mengren Zheng",
    "arxiv": "2412.11715"
  },
  {
    "ref": "B13",
    "area": "B",
    "id": 19,
    "year": 2025,
    "venue": "IEEE TASLP",
    "title": "SHMamba: Structured Hyperbolic State Space Model for Audio-Visual Question Answering",
    "authors": "Zhe Yang, Wenrui Li#, Guanghui Cheng#"
  },
  {
    "ref": "B14",
    "area": "B",
    "id": 20,
    "year": 2027,
    "venue": "AAAI",
    "title": "Redundancy-Aware Regulation for Balanced Multimodal Learning",
    "authors": "Zhe Yang, Wenrui Li#, Hongtao Chen, Hengyu Man, Xingtao Wang, Xiaopeng Fan"
  },
  {
    "ref": "B15",
    "area": "B",
    "id": 24,
    "year": 2023,
    "venue": "IEEE SPL",
    "title": "The style transformer with common knowledge optimization for image text retrieval",
    "authors": "Wenrui Li, Zhengyu Ma, Jinqiao Shi#, Xiaopeng Fan"
  },
  {
    "ref": "B16",
    "area": "A",
    "id": 25,
    "year": 2023,
    "venue": "ICME",
    "title": "Modality Fusion Spiking Transformer Network for AudioVisual Zero Shot Learning",
    "authors": "Wenrui Li, Zhengyu Ma, Liang-Jian Deng, Xiaopeng Fan#",
    "oral": true
  },
  {
    "ref": "B17",
    "area": "B",
    "id": 26,
    "year": 2022,
    "venue": "ICASSP",
    "title": "Image-Text Alignment and Retrieval Using Light-Weight Transformer",
    "authors": "Wenrui Li, Xiaopeng Fan#"
  },
  {
    "ref": "B18",
    "area": "B",
    "id": 27,
    "year": 2026,
    "venue": "Neurocomputing",
    "title": "Fusion-regularized Alignment Modality-adaptive Audio-Visual Network for Audio-Visual Zero-Shot Learning",
    "authors": "Siteng Ma, Xiaoyu Niu, Haocheng Tang, Zhe Yang, Jisheng Chu, Wenrui Li#"
  },
  {
    "ref": "B19",
    "area": "A",
    "id": 28,
    "year": 2025,
    "venue": "Neurocomputing",
    "title": "Multi-Modal Spiking Tensor Regression Network for Audio-Visual Zero-Shot Learning",
    "authors": "Zhe Yang, Wenrui Li#, Jingxiu Hou, Guanghui Cheng#"
  },
  {
    "ref": "B20",
    "area": "B",
    "id": 30,
    "year": 2025,
    "venue": "Signal, Image and Video Processing",
    "title": "Based-CLIP early fusion transformer for image caption",
    "authors": "Jinyu Guo, Yuejia Li, Guanghui Cheng#, Wenrui Li#",
    "doi": "10.1007/s11760-024-03721-0"
  },
  {
    "ref": "B21",
    "area": "B",
    "id": 31,
    "year": 2026,
    "venue": "ICASSP",
    "title": "Semantic-Guided Pseudo-Feature Attention Network For Audio-Visual Zero-Shot Learning",
    "authors": "Siteng Ma, Wenrui Li#, Haocheng Tang, Yeyu Chai, Jisheng Chu, Xingtao Wang"
  },
  {
    "ref": "B22",
    "area": "A",
    "id": 32,
    "year": 2026,
    "venue": "ICASSP",
    "title": "Spiking Temporal-Enhanced Network for Zero-Shot Audio-Visual Learning",
    "authors": "Ziyu Wang, Wenrui Li#, Hongtao Chen, Jisheng Chu, Hengyu Man, Xiaopeng Fan"
  },
  {
    "ref": "B23",
    "area": "C",
    "id": 36,
    "year": 2026,
    "venue": "IEEE TMM",
    "title": "Large Pretrained Models with Caption-Supervised Retrieval-Augmented Generation for Dense Video Captioning",
    "authors": "Yuqian Kuang, Wenrui Li, Hongwei Wei, Penghong Wang, Xiaopeng Fan#"
  },
  {
    "ref": "B24",
    "area": "B",
    "id": 42,
    "year": 2024,
    "venue": "ACM MM",
    "title": "A Unified Understanding of Adversarial Vulnerability Regarding Unimodal Models and Vision-Language Pre-training Models",
    "authors": "Haonan Zheng, Xinyang Deng#, Wen Jiang, Wenrui Li"
  },
  {
    "ref": "B25",
    "area": "B",
    "id": 43,
    "year": 2024,
    "venue": "ACM MM",
    "title": "Sample-agnostic Adversarial Perturbation for Vision-Language Pre-training Models",
    "authors": "Haonan Zheng, Wen Jiang#, Xinyang Deng, Wenrui Li"
  },
  {
    "ref": "B26",
    "area": "A",
    "id": 51,
    "year": 2024,
    "venue": "ICME",
    "title": "SMILE: Spiking Multi-modal Interactive Label-Guided Enhancement Network for Emotion Recognition",
    "authors": "M. Guo, W. Li, C. Wang, Y. Ge, C. Wang#"
  },
  {
    "ref": "B27",
    "area": "B",
    "id": 56,
    "year": 2027,
    "venue": "ICLR",
    "title": "DIGAA: Decoupling Information Gathering and Accurate Answering in Retrieval-Augmented Diffusion Language Models",
    "authors": "Yikang Li, Shaobo Li, Yike Cui, Xinghui Zhu, Zuodi Si, Wenrui Li, Haochen Shi, Guoqing Chao, Zhenzhou Ji, Bailing Wang",
    "openreview": "https://openreview.net/forum?id=ZDx5RN3YOE"
  },
  {
    "ref": "C01",
    "area": "B",
    "id": 12,
    "year": 2026,
    "venue": "AAAI",
    "title": "Hyperbolic Hierarchical Alignment Reasoning Network for Text-3D Retrieval",
    "authors": "Wenrui Li*, Yidan Lu*, Yeyu Chai, Rui Zhao, Hengyu Man, Xiaopeng Fan#",
    "arxiv": "2511.11045",
    "oral": true,
    "code": "https://github.com/liwrui/H2ARN",
    "figure": "h2arn"
  },
  {
    "ref": "C02",
    "area": "B",
    "id": 21,
    "year": 2027,
    "venue": "AAAI",
    "title": "HEROS: Hierarchical Semantic Forest with Hyperbolic Multi-view Salience-aware Aggregation Network for Text-3D Heritage Retrieval",
    "authors": "Yeyu Chai, Wenrui Li#, Rui Zhao, Shengwei Tian, Hengyu Man, Xiaopeng Fan"
  },
  {
    "ref": "C03",
    "area": "C",
    "id": 8,
    "year": 2026,
    "venue": "IEEE TMM",
    "title": "SceneDreamer360: Text-Driven 3D-Consistent Scene Generation with Panoramic Gaussian Splatting",
    "authors": "Wenrui Li, Fucheng Cai, Yapeng Mi, Zhe Yang, Wangmeng Zuo, Xingtao Wang, Xiaopeng Fan#",
    "arxiv": "2408.13711",
    "code": "https://github.com/liwrui/SceneDreamer360",
    "project": "https://scenedreamer360.github.io/",
    "figure": "scene"
  },
  {
    "ref": "C04",
    "area": "C",
    "id": 13,
    "year": 2025,
    "venue": "AAAI",
    "title": "Hyperbolic-constraint Point Cloud Reconstruction from Single RGB-D Images",
    "authors": "Wenrui Li, Zhe Yang, Wei Han, Hengyu Man, Xingtao Wang#, Xiaopeng Fan",
    "arxiv": "2412.09055",
    "figure": "point"
  },
  {
    "ref": "C05",
    "area": "B",
    "id": 14,
    "year": 2025,
    "venue": "AAAI",
    "title": "Riemann-based Multi-scale Attention Reasoning Network for Text-3D Retrieval",
    "authors": "Wenrui Li, Wei Han, Yandu Chen, Yeyu Chai, Yidan Lu, Xingtao Wang#, Xiaopeng Fan"
  },
  {
    "ref": "C06",
    "area": "C",
    "id": 23,
    "year": 2026,
    "venue": "CAAI Transactions on Intelligence Technology",
    "title": "ControlScene: Controllable Text-to-3D Scene Generation via Structured Layout Priors",
    "authors": "Ruyi Zhang, Zhi Zhou, Wenke Quan, Wenrui Li, Wangmeng Zuo, Xiaopeng Fan"
  },
  {
    "ref": "C07",
    "area": "C",
    "id": 37,
    "year": 2027,
    "venue": "AAAI",
    "title": "Lift Robot Memory from Appearance to Geometry: Geometric Event Memory for Vision-Language-Action Models",
    "authors": "Fucheng Cai, Wenrui Li, Xuehui Yu, Rui Li, Chenglei Wu, Xiaopeng Fan#"
  },
  {
    "ref": "C08",
    "area": "C",
    "id": 38,
    "year": 2026,
    "venue": "IEEE TMC",
    "title": "DV-Hop Localization Based on Probability Distance Estimation and Expected Hop Distance Correction",
    "authors": "Penghong Wang, Hao Wang, Wenrui Li, Hengyu Man, Xin Yue, Xiaopeng Fan, Debin Zhao"
  },
  {
    "ref": "C09",
    "area": "C",
    "id": 39,
    "year": 2025,
    "venue": "AAAI",
    "title": "Digging into Intrinsic Contextual Information for High-fidelity 3D Point Cloud Completion",
    "authors": "Jisheng Chu, Wenrui Li, Xingtao Wang#, Ning Kanglin, Yidan Lu, Xiaopeng Fan"
  },
  {
    "ref": "C10",
    "area": "C",
    "id": 44,
    "year": 2024,
    "venue": "IEEE IoTJ",
    "title": "DV-Hop Localization Based On Distance Estimation Using Multi-Node and Hop Loss in IoT",
    "authors": "P. Wang, X. Wang, W. Li, X. Fan#, D. Zhao",
    "doi": "10.1109/JIOT.2024.3404492"
  },
  {
    "ref": "C11",
    "area": "C",
    "id": 45,
    "year": 2026,
    "venue": "CAAI Transactions on Intelligent Systems",
    "title": "基于深度学习的点云去噪方法综述",
    "authors": "Xingtao Wang, Mengli Dai, Jiakuo Yu, Wenrui Li, Hengyu Man, Xiaopeng Fan"
  },
  {
    "ref": "C12",
    "area": "C",
    "id": 46,
    "year": 2026,
    "venue": "ISPRS Journal of Photogrammetry and Remote Sensing",
    "title": "UrbanQGS: Large-Scale Urban Surface Reconstruction via Analytic Curvature Consistency in Quadratic Gaussian Splatting",
    "authors": "Yuanhang Cheng, Zhe Yang, Juan Lei, Jisheng Chu, Wenrui Li, Zheng Xu, Zhuo Chen, Gang Chen*"
  },
  {
    "ref": "C13",
    "area": "C",
    "id": 48,
    "year": 2026,
    "venue": "IEEE SPL",
    "title": "Hierarchical Neural Skill-Based Meta-Reinforcement Learning for Efficient Adaptability in Robotic Manipulation Tasks",
    "authors": "Hao Wang, Wenrui Li, Penghong Wang, Xianqi Zhang, Xiaopeng Fan#"
  },
  {
    "ref": "C14",
    "area": "C",
    "id": 50,
    "year": 2026,
    "venue": "ICME",
    "title": "Towards Accurate Single Panoramic 3D Detection: A Semantic Gaussian Centric Approach",
    "authors": "Kanglin Ning, Yiran Zhao, Wenrui Li, Shaoru Sun, Xingtao Wang, Xiaopeng Fan"
  },
  {
    "ref": "C15",
    "area": "C",
    "id": 52,
    "year": 2025,
    "venue": "ICASSP",
    "title": "Text-Guided Editable 3D City Scene Generation",
    "authors": "Yuchuan Feng, Jihang Jiang, Jie Ren, Ruotong Li#, Wenrui Li, Xiaopeng Fan"
  }
];

// Venue labels use CCF (7th edition), CCF Chinese journal tiers (2025),
// and the 2025 CAS broad-subject zones. Workshops have their own entries.
const venueRanks = {
  'AAAI': ['CCF-A'], 'ACM MM': ['CCF-A'], 'ICLR': ['CCF-A'], 'ICML': ['CCF-A'],
  'IEEE TPAMI': ['CCF-A', 'CAS1'], 'IEEE TIP': ['CCF-A', 'CAS1'], 'IEEE TMC': ['CCF-A', 'CAS1'], 'IEEE TMM': ['CCF-A', 'CAS1'],
  'IEEE TCSVT': ['CAS1', 'CCF-B'], 'CAAI Transactions on Intelligence Technology': ['CAS1'],
  'ISPRS Journal of Photogrammetry and Remote Sensing': ['CAS1'],
  'SCIENTIA SINICA Informationis': ['CCF-T1'],
  'ICASSP': ['CCF-B'], 'ICME': ['CCF-B'], 'IEEE TASLP': ['CCF-B'],
  'CAAI Transactions on Intelligent Systems': ['CCF-T2'],
  'IEEE IoTJ': ['CAS2', 'CCF-C'], 'Remote Sensing': ['CAS2'], 'IEEE JSTARS': ['CAS2'],
  'Neurocomputing': ['CCF-C', 'CAS2'], 'IEEE SPL': ['CCF-C', 'CAS3'],
  'Numerical Linear Algebra with Applications': ['CAS3'],
  'Signal, Image and Video Processing': ['CAS4']
};
