-- ============================================================================
-- 002_seed_arpan_data.sql
-- Seed grounded portfolio data for Arpan Bhuva (https://github.com/Arpanbhuva)
-- ============================================================================

INSERT INTO public.site_settings (id, draft_payload, published_payload, has_unpublished_changes)
VALUES (
  1,
  '{
    "homepage": {
      "heading": "Arpan Bhuva",
      "role_badge": "VLSI & Semiconductor Design Engineer",
      "tagline": "From Logic Gates to Silicon — Building the Future, One Design at a Time.",
      "introduction": "Aspiring VLSI and Semiconductor Engineer focused on RTL design, SystemVerilog/Verilog verification, finite state machine architectures, and FPGA hardware prototyping.",
      "profile_image_url": "https://avatars.githubusercontent.com/u/159265317?v=4",
      "hero_illustration_mode": "silicon_die"
    },
    "about": {
      "heading": "Engineering at the Silicon Frontier",
      "introduction": "I am an Electronics & Communication Engineering undergraduate at Dharmsinh Desai University, Nadiad, driven by how digital abstraction transforms transistors into deterministic, high-speed computing architectures.",
      "paragraphs": [
        "My engineering focus centers on RTL design in Verilog and SystemVerilog—structuring clean datapaths, finite state machines, and self-checking testbenches verified through functional and timing simulation.",
        "Alongside digital VLSI, I build embedded hardware and sensor-interfaced prototypes, bridging low-level logic synthesis with real-world electronic systems."
      ],
      "interests": [
        "RTL Design & Synthesis",
        "Digital System Architecture",
        "ASIC & FPGA Prototyping",
        "FSM & Datapath Verification",
        "Low-Power Logic Design",
        "Embedded Hardware Systems"
      ],
      "current_focus": "Designing parameterized SystemVerilog datapaths, ALU/register-file microarchitectures, and rigorous simulation testbenches for ASIC/FPGA flows.",
      "professional_objective": "Seeking VLSI, RTL Design, or Digital Verification engineering opportunities where I can contribute to silicon architecture, timing closure, and hardware verification.",
      "images": []
    },
    "contact": {
      "email": "arpanbhuva27@gmail.com",
      "github": "https://github.com/Arpanbhuva",
      "linkedin": "https://www.linkedin.com/in/arpan-bhuva",
      "location": "Gujarat, India",
      "availability_note": "Open to VLSI, RTL Design, and Embedded Systems internships and collaborations.",
      "other_links": []
    },
    "appearance": {
      "accent_primary": "#00F0FF",
      "accent_secondary": "#8B5CF6",
      "logo_text": "AB // SILICON",
      "logo_url": "",
      "section_order": ["hero", "about", "projects", "experience", "research", "contact"],
      "enabled_sections": {
        "hero": true,
        "about": true,
        "projects": true,
        "experience": true,
        "research": true,
        "contact": true
      }
    }
  }'::jsonb,
  '{
    "homepage": {
      "heading": "Arpan Bhuva",
      "role_badge": "VLSI & Semiconductor Design Engineer",
      "tagline": "From Logic Gates to Silicon — Building the Future, One Design at a Time.",
      "introduction": "Aspiring VLSI and Semiconductor Engineer focused on RTL design, SystemVerilog/Verilog verification, finite state machine architectures, and FPGA hardware prototyping.",
      "profile_image_url": "https://avatars.githubusercontent.com/u/159265317?v=4",
      "hero_illustration_mode": "silicon_die"
    },
    "about": {
      "heading": "Engineering at the Silicon Frontier",
      "introduction": "I am an Electronics & Communication Engineering undergraduate at Dharmsinh Desai University, Nadiad, driven by how digital abstraction transforms transistors into deterministic, high-speed computing architectures.",
      "paragraphs": [
        "My engineering focus centers on RTL design in Verilog and SystemVerilog—structuring clean datapaths, finite state machines, and self-checking testbenches verified through functional and timing simulation.",
        "Alongside digital VLSI, I build embedded hardware and sensor-interfaced prototypes, bridging low-level logic synthesis with real-world electronic systems."
      ],
      "interests": [
        "RTL Design & Synthesis",
        "Digital System Architecture",
        "ASIC & FPGA Prototyping",
        "FSM & Datapath Verification",
        "Low-Power Logic Design",
        "Embedded Hardware Systems"
      ],
      "current_focus": "Designing parameterized SystemVerilog datapaths, ALU/register-file microarchitectures, and rigorous simulation testbenches for ASIC/FPGA flows.",
      "professional_objective": "Seeking VLSI, RTL Design, or Digital Verification engineering opportunities where I can contribute to silicon architecture, timing closure, and hardware verification.",
      "images": []
    },
    "contact": {
      "email": "arpanbhuva27@gmail.com",
      "github": "https://github.com/Arpanbhuva",
      "linkedin": "https://www.linkedin.com/in/arpan-bhuva",
      "location": "Gujarat, India",
      "availability_note": "Open to VLSI, RTL Design, and Embedded Systems internships and collaborations.",
      "other_links": []
    },
    "appearance": {
      "accent_primary": "#00F0FF",
      "accent_secondary": "#8B5CF6",
      "logo_text": "AB // SILICON",
      "logo_url": "",
      "section_order": ["hero", "about", "projects", "experience", "research", "contact"],
      "enabled_sections": {
        "hero": true,
        "about": true,
        "projects": true,
        "experience": true,
        "research": true,
        "contact": true
      }
    }
  }'::jsonb,
  FALSE
)
ON CONFLICT (id) DO NOTHING;

-- Seed Arpan Bhuva's actual GitHub projects
INSERT INTO public.projects (
  slug, title, category, short_description, full_description, technologies,
  github_url, github_repo_name, is_featured, display_order, status
)
VALUES
  (
    'arithmetic-calculator-systemverilog',
    'Arithmetic Calculator (SystemVerilog Datapath & ALU)',
    'RTL Design',
    'SystemVerilog-based arithmetic calculator featuring an FSM-controlled datapath, register file, and ALU supporting addition, subtraction, multiplication, and division.',
    'Designed in SystemVerilog with a dedicated FSM control unit coordinating an ALU and register file. Supports multi-operation arithmetic execution (addition, subtraction, multiplication, division) and includes simulation and verification using a custom testbench.',
    ARRAY['SystemVerilog', 'FSM Control', 'ALU', 'Register File', 'Testbench Verification'],
    'https://github.com/Arpanbhuva/Arithmetic-Calculator',
    'Arithmetic-Calculator',
    TRUE,
    1,
    'published'
  ),
  (
    'lift-controller-fsm',
    'FSM-Based Lift Controller',
    'VLSI',
    'Finite State Machine based Lift Controller implemented in Verilog HDL with functional and timing simulation waveforms in Intel Quartus.',
    'Implements a compact 2-state FSM sequential logic model in Verilog HDL where direction is tracked via output signaling, alongside idle-timeout counter logic for automatic ground-floor recovery. Verified with both functional and timing simulations and custom testbench in Intel Quartus.',
    ARRAY['Verilog HDL', 'FSM', 'Intel Quartus', 'Timing Simulation', 'Testbench'],
    'https://github.com/Arpanbhuva/Lift_Controller',
    'Lift_Controller',
    TRUE,
    2,
    'published'
  ),
  (
    'traffic-light-controller',
    'Traffic Light Controller (Verilog FSM)',
    'VLSI',
    'Traffic light controller using Verilog HDL based on a Finite State Machine managing Red, Yellow, and Green intersection signals with deterministic timing.',
    'Sequential digital control system modeled as a deterministic Finite State Machine in Verilog HDL. Coordinates Red, Yellow, and Green intersection phases with predefined state durations, demonstrating clean state encoding and digital logic synthesis.',
    ARRAY['Verilog HDL', 'FSM', 'Sequential Logic', 'Digital Control'],
    'https://github.com/Arpanbhuva/Traffic_control',
    'Traffic_control',
    TRUE,
    3,
    'published'
  ),
  (
    'vending-machine-controller',
    'Vending Machine Controller (Verilog FSM)',
    'RTL Design',
    'Verilog HDL Finite State Machine controller that processes coin inputs, verifies total amount, dispenses selected items, and returns change.',
    'Sequential FSM-based vending machine architecture written in Verilog HDL. Handles asynchronous/synchronous coin input accumulation, threshold verification, product dispense signaling, and exact change return logic.',
    ARRAY['Verilog HDL', 'FSM', 'Sequential Logic', 'Digital Design'],
    'https://github.com/Arpanbhuva/Vending_Machine',
    'Vending_Machine',
    FALSE,
    4,
    'published'
  ),
  (
    'automatic-power-saving-system',
    'Automatic Power Saving System (Bidirectional IR)',
    'Hardware',
    'Hardware-based room occupancy and power-saving controller using bidirectional IR sensors, counter IC, optocoupler, and relay switching.',
    'Hardware circuit design using dual bidirectional IR sensors to detect entry and exit events. A digital counter IC tracks real-time room occupancy and drives optocoupler-isolated relay loads to switch electrical power automatically.',
    ARRAY['Digital Electronics', 'Counter IC', 'IR Sensors', 'Optocoupler', 'Proteus'],
    'https://github.com/Arpanbhuva/Automatic-Power-Saving-System-Using-Bidirectional-IRs',
    'Automatic-Power-Saving-System-Using-Bidirectional-IRs',
    FALSE,
    5,
    'published'
  ),
  (
    'smart-surveillance-system',
    'Smart Surveillance System',
    'Embedded & IoT',
    'IoT-based real-time monitoring and security system using sensors and camera modules for motion detection, gas alerts, and remote access.',
    'Embedded C++ and IoT architecture integrating sensor arrays and camera modules for real-time motion detection, environmental alerts, and remote monitoring.',
    ARRAY['C++', 'Embedded Systems', 'IoT', 'Sensors'],
    'https://github.com/Arpanbhuva/Smart-Surveillance-System',
    'Smart-Surveillance-System',
    FALSE,
    6,
    'published'
  )
ON CONFLICT (slug) DO NOTHING;

-- Seed Arpan Bhuva's actual Education & Engineering Journey
INSERT INTO public.experiences (
  title, organization, role_type, start_date, end_date, is_current, location, description, highlights, display_order, status
)
VALUES
  (
    'B.Tech — Electronics & Communication Engineering',
    'Dharmsinh Desai University (DDU)',
    'Education',
    '2023',
    '2027',
    TRUE,
    'Nadiad, Gujarat, India',
    'Undergraduate engineering program focused on Digital System Design, VLSI fundamentals, Microprocessors, Embedded Systems, and Signal Processing.',
    ARRAY[
      'Core focus on RTL Design using Verilog & SystemVerilog',
      'FPGA synthesis and functional/timing simulation workflows',
      'Hands-on circuit design and hardware prototyping'
    ],
    1,
    'published'
  ),
  (
    'Higher Secondary (12th) — Science (PCM)',
    'Nalanda Vidhyalay',
    'Education',
    '2021',
    '2023',
    FALSE,
    'Morbi, Gujarat, India',
    'Completed Higher Secondary education in Physics, Chemistry, and Mathematics, building the analytical foundation for electronics and semiconductor engineering.',
    ARRAY[
      'Physics, Chemistry, and Mathematics (PCM) stream'
    ],
    2,
    'published'
  );

-- Seed initial Research & Engineering note (editable/deletable from Admin)
INSERT INTO public.research_items (
  title, category, summary, content_markdown, tags, published_date, display_order, status
)
VALUES
  (
    'FSM State-Encoding & Idle-Recovery Trade-offs in Verilog Controllers',
    'RTL Experiment',
    'Engineering notes from implementing compact 2-state vs. multi-state FSM controllers in Intel Quartus, comparing functional and gate-level timing simulation behavior.',
    '### Overview\nWhen designing sequential controllers such as lift and intersection controllers in Verilog HDL, separating direction/phase indicators from core state registers reduces state-encoding complexity and simplifies idle-timeout recovery.\n\n### Key Observations\n- **Compact State Modeling**: Encoding direction as a registered output rather than duplicating per-direction states keeps the state transition graph concise.\n- **Functional vs. Timing Simulation**: Gate-level timing simulation in Intel Quartus highlights propagation delays and glitch sensitivity on combinational next-state logic that ideal functional simulation masks.\n- **Testbench Verification**: Structured stimulus sequences covering edge transitions (simultaneous requests, idle timeout, and reset recovery) are essential before FPGA pin mapping.',
    ARRAY['Verilog', 'FSM', 'Intel Quartus', 'Timing Simulation'],
    '2026-06',
    1,
    'published'
  ),
  (
    'Datapath & Control Partitioning for SystemVerilog Arithmetic Units',
    'Digital Architecture',
    'Architectural breakdown of separating FSM control signaling from ALU execution and register-file storage in a multi-operation SystemVerilog calculator.',
    '### Architectural Partitioning\nClean RTL design separates **control path** (FSM sequencing states such as FETCH, DECODE, EXECUTE, WRITEBACK) from **datapath** (ALU combinational/sequential logic and register file).\n\n### Benefits for ASIC/FPGA Flows\n- **Modularity**: Independent verification of ALU opcodes prior to full-chip FSM integration.\n- **Scalability**: Parameterized bit-widths allow rapid scaling from 8-bit prototypes to wider bus architectures.',
    ARRAY['SystemVerilog', 'Datapath', 'ALU', 'Register File'],
    '2026-07',
    2,
    'published'
  );
