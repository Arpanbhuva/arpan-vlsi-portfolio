export const DEFAULT_SITE_PAYLOAD = {
  homepage: {
    heading: 'Arpan Bhuva',
    role_badge: 'VLSI & Semiconductor Design Engineer',
    tagline: 'From Logic Gates to Silicon — Building the Future, One Design at a Time.',
    introduction:
      'Aspiring VLSI and Semiconductor Engineer focused on RTL design, SystemVerilog/Verilog verification, finite state machine architectures, and FPGA hardware prototyping.',
    profile_image_url: 'https://avatars.githubusercontent.com/u/159265317?v=4',
    hero_illustration_mode: 'silicon_die',
  },
  about: {
    heading: 'Engineering at the Silicon Frontier',
    introduction:
      'I am an Electronics & Communication Engineering undergraduate at Dharmsinh Desai University, Nadiad, driven by how digital abstraction transforms transistors into deterministic, high-speed computing architectures.',
    paragraphs: [
      'My engineering focus centers on RTL design in Verilog and SystemVerilog—structuring clean datapaths, finite state machines, and self-checking testbenches verified through functional and timing simulation.',
      'Alongside digital VLSI, I build embedded hardware and sensor-interfaced prototypes, bridging low-level logic synthesis with real-world electronic systems.',
    ],
    interests: [
      'RTL Design & Synthesis',
      'Digital System Architecture',
      'ASIC & FPGA Prototyping',
      'FSM & Datapath Verification',
      'Low-Power Logic Design',
      'Embedded Hardware Systems',
    ],
    current_focus:
      'Designing parameterized SystemVerilog datapaths, ALU/register-file microarchitectures, and rigorous simulation testbenches for ASIC/FPGA flows.',
    professional_objective:
      'Seeking VLSI, RTL Design, or Digital Verification engineering opportunities where I can contribute to silicon architecture, timing closure, and hardware verification.',
    images: [],
  },
  contact: {
    email: 'arpanbhuva27@gmail.com',
    github: 'https://github.com/Arpanbhuva',
    linkedin: 'https://www.linkedin.com/in/arpan-bhuva',
    location: 'Gujarat, India',
    availability_note:
      'Open to VLSI, RTL Design, and Embedded Systems internships and collaborations.',
    other_links: [],
  },
  appearance: {
    accent_primary: '#00F0FF',
    accent_secondary: '#8B5CF6',
    logo_text: 'AB // SILICON',
    logo_url: '',
    section_order: ['hero', 'about', 'projects', 'experience', 'research', 'contact'],
    enabled_sections: {
      hero: true,
      about: true,
      projects: true,
      experience: true,
      research: true,
      contact: true,
    },
  },
};

export const DEFAULT_PROJECTS = [
  {
    id: 'seed-proj-1',
    slug: 'arithmetic-calculator-systemverilog',
    title: 'Arithmetic Calculator (SystemVerilog Datapath & ALU)',
    category: 'RTL Design',
    short_description:
      'SystemVerilog-based arithmetic calculator featuring an FSM-controlled datapath, register file, and ALU supporting addition, subtraction, multiplication, and division.',
    full_description:
      'Designed in SystemVerilog with a dedicated FSM control unit coordinating an ALU and register file. Supports multi-operation arithmetic execution (addition, subtraction, multiplication, division) and includes simulation and verification using a custom testbench.',
    technologies: ['SystemVerilog', 'FSM Control', 'ALU', 'Register File', 'Testbench Verification'],
    github_url: 'https://github.com/Arpanbhuva/Arithmetic-Calculator',
    github_repo_name: 'Arithmetic-Calculator',
    thumbnail_url: '',
    architecture_diagram_url: '',
    waveform_url: '',
    rtl_screenshot_url: '',
    is_featured: true,
    display_order: 1,
    status: 'published',
  },
  {
    id: 'seed-proj-2',
    slug: 'lift-controller-fsm',
    title: 'FSM-Based Lift Controller',
    category: 'VLSI',
    short_description:
      'Finite State Machine based Lift Controller implemented in Verilog HDL with functional and timing simulation waveforms in Intel Quartus.',
    full_description:
      'Implements a compact 2-state FSM sequential logic model in Verilog HDL where direction is tracked via output signaling, alongside idle-timeout counter logic for automatic ground-floor recovery. Verified with both functional and timing simulations and custom testbench in Intel Quartus.',
    technologies: ['Verilog HDL', 'FSM', 'Intel Quartus', 'Timing Simulation', 'Testbench'],
    github_url: 'https://github.com/Arpanbhuva/Lift_Controller',
    github_repo_name: 'Lift_Controller',
    thumbnail_url: '',
    architecture_diagram_url: '',
    waveform_url: '',
    rtl_screenshot_url: '',
    is_featured: true,
    display_order: 2,
    status: 'published',
  },
  {
    id: 'seed-proj-3',
    slug: 'traffic-light-controller',
    title: 'Traffic Light Controller (Verilog FSM)',
    category: 'VLSI',
    short_description:
      'Traffic light controller using Verilog HDL based on a Finite State Machine managing Red, Yellow, and Green intersection signals with deterministic timing.',
    full_description:
      'Sequential digital control system modeled as a deterministic Finite State Machine in Verilog HDL. Coordinates Red, Yellow, and Green intersection phases with predefined state durations, demonstrating clean state encoding and digital logic synthesis.',
    technologies: ['Verilog HDL', 'FSM', 'Sequential Logic', 'Digital Control'],
    github_url: 'https://github.com/Arpanbhuva/Traffic_control',
    github_repo_name: 'Traffic_control',
    thumbnail_url: '',
    architecture_diagram_url: '',
    waveform_url: '',
    rtl_screenshot_url: '',
    is_featured: true,
    display_order: 3,
    status: 'published',
  },
  {
    id: 'seed-proj-4',
    slug: 'vending-machine-controller',
    title: 'Vending Machine Controller (Verilog FSM)',
    category: 'RTL Design',
    short_description:
      'Verilog HDL Finite State Machine controller that processes coin inputs, verifies total amount, dispenses selected items, and returns change.',
    full_description:
      'Sequential FSM-based vending machine architecture written in Verilog HDL. Handles coin input accumulation, threshold verification, product dispense signaling, and exact change return logic.',
    technologies: ['Verilog HDL', 'FSM', 'Sequential Logic', 'Digital Design'],
    github_url: 'https://github.com/Arpanbhuva/Vending_Machine',
    github_repo_name: 'Vending_Machine',
    thumbnail_url: '',
    architecture_diagram_url: '',
    waveform_url: '',
    rtl_screenshot_url: '',
    is_featured: false,
    display_order: 4,
    status: 'published',
  },
  {
    id: 'seed-proj-5',
    slug: 'automatic-power-saving-system',
    title: 'Automatic Power Saving System (Bidirectional IR)',
    category: 'Hardware',
    short_description:
      'Hardware-based room occupancy and power-saving controller using bidirectional IR sensors, counter IC, optocoupler, and relay switching.',
    full_description:
      'Hardware circuit design using dual bidirectional IR sensors to detect entry and exit events. A digital counter IC tracks real-time room occupancy and drives optocoupler-isolated relay loads to switch electrical power automatically.',
    technologies: ['Digital Electronics', 'Counter IC', 'IR Sensors', 'Optocoupler', 'Proteus'],
    github_url:
      'https://github.com/Arpanbhuva/Automatic-Power-Saving-System-Using-Bidirectional-IRs',
    github_repo_name: 'Automatic-Power-Saving-System-Using-Bidirectional-IRs',
    thumbnail_url: '',
    architecture_diagram_url: '',
    waveform_url: '',
    rtl_screenshot_url: '',
    is_featured: false,
    display_order: 5,
    status: 'published',
  },
  {
    id: 'seed-proj-6',
    slug: 'smart-surveillance-system',
    title: 'Smart Surveillance System',
    category: 'Embedded & IoT',
    short_description:
      'IoT-based real-time monitoring and security system using sensors and camera modules for motion detection, gas alerts, and remote access.',
    full_description:
      'Embedded C++ and IoT architecture integrating sensor arrays and camera modules for real-time motion detection, environmental alerts, and remote monitoring.',
    technologies: ['C++', 'Embedded Systems', 'IoT', 'Sensors'],
    github_url: 'https://github.com/Arpanbhuva/Smart-Surveillance-System',
    github_repo_name: 'Smart-Surveillance-System',
    thumbnail_url: '',
    architecture_diagram_url: '',
    waveform_url: '',
    rtl_screenshot_url: '',
    is_featured: false,
    display_order: 6,
    status: 'published',
  },
];

export const DEFAULT_EXPERIENCES = [
  {
    id: 'seed-exp-1',
    title: 'B.Tech — Electronics & Communication Engineering',
    organization: 'Dharmsinh Desai University (DDU)',
    role_type: 'Education',
    start_date: '2023',
    end_date: '2027',
    is_current: true,
    location: 'Nadiad, Gujarat, India',
    description:
      'Undergraduate engineering program focused on Digital System Design, VLSI fundamentals, Microprocessors, Embedded Systems, and Signal Processing.',
    highlights: [
      'Core focus on RTL Design using Verilog & SystemVerilog',
      'FPGA synthesis and functional/timing simulation workflows',
      'Hands-on circuit design and hardware prototyping',
    ],
    logo_url: '',
    display_order: 1,
    status: 'published',
  },
  {
    id: 'seed-exp-2',
    title: 'Higher Secondary (12th) — Science (PCM)',
    organization: 'Nalanda Vidhyalay',
    role_type: 'Education',
    start_date: '2021',
    end_date: '2023',
    is_current: false,
    location: 'Morbi, Gujarat, India',
    description:
      'Completed Higher Secondary education in Physics, Chemistry, and Mathematics, building the analytical foundation for electronics and semiconductor engineering.',
    highlights: ['Physics, Chemistry, and Mathematics (PCM) stream'],
    logo_url: '',
    display_order: 2,
    status: 'published',
  },
];

export const DEFAULT_RESEARCH = [
  {
    id: 'seed-res-1',
    title: 'FSM State-Encoding & Idle-Recovery Trade-offs in Verilog Controllers',
    category: 'RTL Experiment',
    summary:
      'Engineering notes from implementing compact 2-state vs. multi-state FSM controllers in Intel Quartus, comparing functional and gate-level timing simulation behavior.',
    content_markdown:
      '### Overview\nWhen designing sequential controllers such as lift and intersection controllers in Verilog HDL, separating direction/phase indicators from core state registers reduces state-encoding complexity and simplifies idle-timeout recovery.\n\n### Key Observations\n- **Compact State Modeling**: Encoding direction as a registered output rather than duplicating per-direction states keeps the state transition graph concise.\n- **Functional vs. Timing Simulation**: Gate-level timing simulation in Intel Quartus highlights propagation delays and glitch sensitivity on combinational next-state logic that ideal functional simulation masks.\n- **Testbench Verification**: Structured stimulus sequences covering edge transitions (simultaneous requests, idle timeout, and reset recovery) are essential before FPGA pin mapping.',
    document_url: '',
    image_url: '',
    external_url: 'https://github.com/Arpanbhuva/Lift_Controller',
    tags: ['Verilog', 'FSM', 'Intel Quartus', 'Timing Simulation'],
    published_date: '2026-06',
    display_order: 1,
    status: 'published',
  },
  {
    id: 'seed-res-2',
    title: 'Datapath & Control Partitioning for SystemVerilog Arithmetic Units',
    category: 'Digital Architecture',
    summary:
      'Architectural breakdown of separating FSM control signaling from ALU execution and register-file storage in a multi-operation SystemVerilog calculator.',
    content_markdown:
      '### Architectural Partitioning\nClean RTL design separates **control path** (FSM sequencing states such as FETCH, DECODE, EXECUTE, WRITEBACK) from **datapath** (ALU combinational/sequential logic and register file).\n\n### Benefits for ASIC/FPGA Flows\n- **Modularity**: Independent verification of ALU opcodes prior to full-chip FSM integration.\n- **Scalability**: Parameterized bit-widths allow rapid scaling from 8-bit prototypes to wider bus architectures.',
    document_url: '',
    image_url: '',
    external_url: 'https://github.com/Arpanbhuva/Arithmetic-Calculator',
    tags: ['SystemVerilog', 'Datapath', 'ALU', 'Register File'],
    published_date: '2026-07',
    display_order: 2,
    status: 'published',
  },
];
