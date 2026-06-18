const STORAGE_KEY = "ecet-study-hub-v1";

const state = {
  mode: "engineering",
  subject: "all",
  branch: "cse",
  search: "",
  selectedUnit: null,
  completed: new Set(),
  bookmarks: new Set(),
  planDone: new Set(),
  targetScore: 150,
  lastScore: 0,
  theme: "light",
  quiz: {
    questions: [],
    index: 0,
    score: 0,
    answered: false
  },
  flashIndex: 0
};

const examModes = {
  engineering: {
    title: "Engineering diploma stream",
    duration: "180 min",
    pattern: [
      { name: "Mathematics", marks: 50, color: "#2869e6" },
      { name: "Physics", marks: 25, color: "#0c9f8a" },
      { name: "Chemistry", marks: 25, color: "#d58915" },
      { name: "Engineering Branch", marks: 100, color: "#df5b4f" }
    ]
  },
  bsc: {
    title: "B.Sc Mathematics stream",
    duration: "180 min",
    pattern: [
      { name: "Mathematics", marks: 100, color: "#2869e6" },
      { name: "Analytical Ability", marks: 50, color: "#0c9f8a" },
      { name: "Communicative English", marks: 50, color: "#7956c7" }
    ]
  },
  pharmacy: {
    title: "Pharmacy stream",
    duration: "180 min",
    pattern: [
      { name: "Pharmaceutics", marks: 50, color: "#2869e6" },
      { name: "Pharmacology", marks: 50, color: "#0c9f8a" },
      { name: "Pharmacognosy", marks: 50, color: "#d58915" },
      { name: "Pharmaceutical Chemistry", marks: 50, color: "#df5b4f" }
    ]
  }
};

const commonUnits = [
  {
    id: "math-matrices",
    subject: "math",
    subjectLabel: "Mathematics",
    title: "Matrices, Determinants and Partial Fractions",
    summary: "Matrix types, determinant properties, inverse, solving three-variable equations, logarithms, and partial fractions.",
    tags: ["Cramer's rule", "Adjoint", "Logarithms"],
    keyPoints: [
      "Check whether the determinant is zero before using inverse methods.",
      "For third-order systems, practise Cramer's rule and Gauss-Jordan elimination.",
      "Partial fractions become faster when you identify repeated and irreducible quadratic factors first."
    ],
    formulas: [
      "A inverse = adj(A) / |A|, if |A| is not zero",
      "log(ab) = log a + log b",
      "log(a^n) = n log a"
    ],
    prompts: [
      "Solve one 3x3 linear equation set by Cramer's rule.",
      "Decompose a rational expression with a repeated linear factor."
    ]
  },
  {
    id: "math-trig-complex",
    subject: "math",
    subjectLabel: "Mathematics",
    title: "Trigonometry and Complex Numbers",
    summary: "Compound angles, multiple angles, triangle rules, inverse trigonometry, hyperbolic functions, and polar form.",
    tags: ["Sine rule", "Euler form", "Inverse trig"],
    keyPoints: [
      "Memorise compound-angle identities before working on transformations.",
      "Use sine rule, cosine rule, and projection rule for triangle questions.",
      "Convert complex numbers between rectangular, polar, and exponential forms."
    ],
    formulas: [
      "sin(A+B) = sin A cos B + cos A sin B",
      "a/sin A = b/sin B = c/sin C",
      "z = r(cos theta + i sin theta)"
    ],
    prompts: [
      "Find modulus and argument for three complex numbers.",
      "Solve a triangle using SSS and then verify with cosine rule."
    ]
  },
  {
    id: "math-geometry",
    subject: "math",
    subjectLabel: "Mathematics",
    title: "Analytical Geometry",
    summary: "Straight lines, circles, tangent and normal, parabola, ellipse, hyperbola, and distance formulas.",
    tags: ["Lines", "Circles", "Conics"],
    keyPoints: [
      "Keep all straight-line forms ready: slope-intercept, two-point, intercept, and normal form.",
      "Circle questions often reduce to finding centre and radius from the general equation.",
      "Conic questions in ECET usually focus on standard forms and basic properties."
    ],
    formulas: [
      "Distance from point to line = |ax1 + by1 + c| / sqrt(a^2 + b^2)",
      "Circle: (x-a)^2 + (y-b)^2 = r^2",
      "Parabola: y^2 = 4ax"
    ],
    prompts: [
      "Find the equation of a tangent to a circle at a given point.",
      "Convert a general circle equation into centre-radius form."
    ]
  },
  {
    id: "math-calculus",
    subject: "math",
    subjectLabel: "Mathematics",
    title: "Differentiation and Integration",
    summary: "Limits, derivatives, tangent-normal applications, maxima-minima, integration methods, definite integrals, and area.",
    tags: ["Limits", "Maxima", "Area"],
    keyPoints: [
      "Standard limits and derivative rules are the fastest marks in the paper.",
      "For maxima-minima, find critical points and verify using the second derivative.",
      "Integration by parts is common when algebraic and trigonometric or logarithmic terms are mixed."
    ],
    formulas: [
      "d/dx(sin x) = cos x",
      "Integral u dv = uv - Integral v du",
      "Area under curve = Integral y dx"
    ],
    prompts: [
      "Differentiate an implicit function and find the tangent slope.",
      "Evaluate one definite integral using substitution."
    ]
  },
  {
    id: "math-de-laplace",
    subject: "math",
    subjectLabel: "Mathematics",
    title: "Differential Equations, Laplace and Fourier",
    summary: "First-order differential equations, second-order linear equations, Laplace transforms, inverse transforms, and Fourier series basics.",
    tags: ["DE", "Laplace", "Fourier"],
    keyPoints: [
      "Classify the differential equation before choosing a method.",
      "For Laplace transforms, master linearity, shifting, derivatives, and partial fraction inverse transforms.",
      "Fourier series questions often check even, odd, sine, and cosine half-range series."
    ],
    formulas: [
      "L{e^(at)} = 1 / (s-a)",
      "L{sin at} = a / (s^2 + a^2)",
      "dy/dx + Py = Q is a linear first-order form"
    ],
    prompts: [
      "Solve one first-order linear differential equation.",
      "Find inverse Laplace transform after partial fraction split."
    ]
  },
  {
    id: "physics-units-vectors",
    subject: "physics",
    subjectLabel: "Physics",
    title: "Units, Dimensions and Vectors",
    summary: "SI units, dimensional analysis, vector resolution, scalar product, vector product, work, torque, and resultant vectors.",
    tags: ["SI units", "Vectors", "Torque"],
    keyPoints: [
      "Dimensional analysis is useful for checking formula validity and unit conversion.",
      "Resolve vectors into i, j, k components before adding or subtracting.",
      "Dot product links to work; cross product links to torque and area."
    ],
    formulas: [
      "A dot B = AB cos theta",
      "A cross B = AB sin theta n",
      "Work = F dot s"
    ],
    prompts: [
      "Check the dimensional correctness of a mechanics equation.",
      "Find resultant magnitude and direction for two inclined vectors."
    ]
  },
  {
    id: "physics-mechanics",
    subject: "physics",
    subjectLabel: "Physics",
    title: "Mechanics, Friction and Circular Motion",
    summary: "Friction, inclined planes, projectile motion, circular motion, banking of roads, and centripetal force.",
    tags: ["Projectile", "Friction", "Circular motion"],
    keyPoints: [
      "Draw a force diagram before solving friction and inclined plane problems.",
      "Projectile questions become direct once horizontal and vertical motions are separated.",
      "Centripetal force always acts toward the centre of the circular path."
    ],
    formulas: [
      "Range = u^2 sin(2 theta) / g",
      "Centripetal force = mv^2 / r",
      "Limiting friction = mu R"
    ],
    prompts: [
      "Solve one projectile problem for maximum height and range.",
      "Find acceleration on a rough inclined plane."
    ]
  },
  {
    id: "physics-matter-heat",
    subject: "physics",
    subjectLabel: "Physics",
    title: "Properties of Matter and Heat",
    summary: "Elasticity, surface tension, viscosity, Bernoulli theorem, thermal expansion, gas laws, and thermodynamics.",
    tags: ["Elasticity", "Bernoulli", "Thermodynamics"],
    keyPoints: [
      "Stress-strain and moduli formulas are direct scoring areas.",
      "Use Bernoulli theorem only along streamline flow assumptions.",
      "Differentiate isothermal and adiabatic processes clearly."
    ],
    formulas: [
      "Young's modulus = stress / strain",
      "PV = nRT",
      "First law: dQ = dU + dW"
    ],
    prompts: [
      "Compare isothermal and adiabatic work formulas.",
      "Solve one viscosity or surface tension numerical."
    ]
  },
  {
    id: "physics-electricity-modern",
    subject: "physics",
    subjectLabel: "Physics",
    title: "Electricity, Optics and Modern Physics",
    summary: "Kirchhoff laws, Wheatstone bridge, electromagnetic induction, optics, photoelectric effect, lasers, optical fibre, semiconductors.",
    tags: ["KCL", "Optics", "Diode"],
    keyPoints: [
      "Practise Kirchhoff loop and junction equations with sign convention.",
      "Photoelectric effect questions often ask threshold frequency and work function.",
      "For PN junctions, know forward bias, reverse bias, rectifier action, LED, and solar cell."
    ],
    formulas: [
      "V = IR",
      "Transformer ratio: Vs/Vp = Ns/Np",
      "Einstein equation: h nu = phi + KEmax"
    ],
    prompts: [
      "Solve a Wheatstone bridge balance condition problem.",
      "Draw and explain half-wave rectifier output."
    ]
  },
  {
    id: "chem-fundamentals",
    subject: "chemistry",
    subjectLabel: "Chemistry",
    title: "Atomic Structure, Bonding and Redox",
    summary: "Atomic number, isotopes, Bohr model, orbitals, electronic configuration, bonding, hydrogen bonding, oxidation number.",
    tags: ["Orbitals", "Bonding", "Redox"],
    keyPoints: [
      "Electronic configuration is easier when Aufbau, Pauli, and Hund rules are applied in order.",
      "Compare ionic, covalent, coordinate, metallic, and hydrogen bonding by examples.",
      "Oxidation number questions need charge balance."
    ],
    formulas: [
      "n + l rule decides orbital filling order",
      "Oxidation number sum = ion charge",
      "Mass number = protons + neutrons"
    ],
    prompts: [
      "Write electronic configuration for five common elements.",
      "Calculate oxidation numbers in acidic and basic radicals."
    ]
  },
  {
    id: "chem-solutions-acids",
    subject: "chemistry",
    subjectLabel: "Chemistry",
    title: "Solutions, Colloids, Acids and Bases",
    summary: "Mole concept, molarity, normality, colloid properties, pH, buffer action, and acid-base theories.",
    tags: ["Mole", "pH", "Buffers"],
    keyPoints: [
      "Molarity and normality numericals are frequent and formula-based.",
      "Colloid questions check types, properties, protective colloids, and applications.",
      "Know Arrhenius, Bronsted-Lowry, and Lewis concepts with limitations."
    ],
    formulas: [
      "Molarity = moles of solute / litre of solution",
      "Normality = gram equivalents / litre",
      "pH = -log[H+]"
    ],
    prompts: [
      "Solve two molarity-normality conversions.",
      "Explain buffer action with one acidic buffer example."
    ]
  },
  {
    id: "chem-water-electro",
    subject: "chemistry",
    subjectLabel: "Chemistry",
    title: "Water Technology and Electrochemistry",
    summary: "Hardness of water, softening methods, reverse osmosis, electrolysis, Faraday laws, galvanic cells, batteries, and fuel cells.",
    tags: ["Hardness", "Faraday", "Batteries"],
    keyPoints: [
      "Hardness numericals need units and equivalent weight clarity.",
      "Faraday laws connect deposited mass with current, time, and equivalent weight.",
      "Differentiate electrolytic cells and galvanic cells."
    ],
    formulas: [
      "m = ZIt",
      "Equivalent weight = molecular weight / valency factor",
      "EMF cell = E cathode - E anode"
    ],
    prompts: [
      "Calculate mass deposited during electrolysis.",
      "Compare zeolite and ion-exchange water softening."
    ]
  },
  {
    id: "chem-industry-environment",
    subject: "chemistry",
    subjectLabel: "Chemistry",
    title: "Metallurgy, Polymers, Fuels and Environment",
    summary: "Ore concentration, corrosion, alloys, plastics, rubber, fibres, fuels, lubricants, pollution, e-waste, and carbon trading.",
    tags: ["Alloys", "Polymers", "Pollution"],
    keyPoints: [
      "Metallurgy terms such as ore, gangue, flux, and slag are direct theory marks.",
      "Corrosion prevention methods include coatings and cathodic protection.",
      "Polymer questions often ask preparation and uses of common plastics and fibres."
    ],
    formulas: [
      "Calorific value: heat released per unit fuel",
      "LCV = HCV - latent heat loss",
      "Rusting needs iron, oxygen, and moisture"
    ],
    prompts: [
      "List uses of PVC, Teflon, Bakelite, Nylon 6,6, and PET.",
      "Write air, water, and soil pollution control methods."
    ]
  }
];

const branchUnits = {
  cse: [
    {
      id: "branch-cse-digital",
      subject: "branch",
      subjectLabel: "Computer Science",
      title: "Digital Electronics",
      summary: "Number systems, codes, logic gates, Boolean algebra, K-map, combinational and sequential circuits, registers, counters, RAM and ROM.",
      tags: ["K-map", "Flip-flops", "Memory"],
      keyPoints: [
        "Practise number conversions between decimal, binary, octal, and hexadecimal.",
        "K-map simplification up to four variables is a high-value skill.",
        "Separate combinational circuits from sequential circuits before answering."
      ],
      formulas: ["De Morgan: (AB)' = A' + B'", "De Morgan: (A+B)' = A'B'", "1 byte = 8 bits"],
      prompts: ["Simplify one SOP expression using K-map.", "Compare RAM, ROM, and flash memory."]
    },
    {
      id: "branch-cse-architecture",
      subject: "branch",
      subjectLabel: "Computer Science",
      title: "Computer Architecture and Operating Systems",
      summary: "Stored program concept, addressing modes, memory hierarchy, cache, virtual memory, I/O, interrupts, DMA, process management and deadlocks.",
      tags: ["Cache", "DMA", "Deadlock"],
      keyPoints: [
        "Know fixed-point and floating-point number representation basics.",
        "Cache, virtual memory, and associative memory are frequent theory areas.",
        "For OS, revise process states, scheduling, synchronization, and deadlock conditions."
      ],
      formulas: ["Average access time = hit time + miss rate x miss penalty", "CPU time = cycles x clock period"],
      prompts: ["Draw memory hierarchy from registers to secondary storage.", "Explain DMA versus interrupt-driven I/O."]
    },
    {
      id: "branch-cse-programming-dbms",
      subject: "branch",
      subjectLabel: "Computer Science",
      title: "C Programming, Data Structures and DBMS",
      summary: "C tokens, arrays, strings, pointers, functions, stacks, queues, linked lists, trees, sorting, SQL, normalization and transactions.",
      tags: ["Pointers", "Stacks", "SQL"],
      keyPoints: [
        "Trace loops and arrays carefully; many MCQs are output-based.",
        "Stack, queue, and linked-list operations are core data-structure marks.",
        "DBMS questions often ask keys, normalization, joins, and ACID properties."
      ],
      formulas: ["Stack: LIFO", "Queue: FIFO", "2NF removes partial dependency"],
      prompts: ["Trace one C pointer-output question.", "Write SQL for join, group by, and order by."]
    }
  ],
  ece: [
    {
      id: "branch-ece-devices",
      subject: "branch",
      subjectLabel: "ECE",
      title: "Electronic Devices and Circuits",
      summary: "Semiconductors, PN junction, rectifiers, filters, BJT, FET, biasing, amplifiers, oscillators, and op-amp basics.",
      tags: ["BJT", "FET", "Op-amp"],
      keyPoints: [
        "Understand diode biasing and rectifier waveforms.",
        "Compare BJT and FET construction, control variable, and input impedance.",
        "Op-amp ideal characteristics and common circuits are quick revision marks."
      ],
      formulas: ["Av = Vout / Vin", "Ripple factor for half-wave rectifier approx 1.21", "BJT current: IE = IC + IB"],
      prompts: ["Draw CE amplifier and mark input-output phase.", "Compare half-wave and full-wave rectifiers."]
    },
    {
      id: "branch-ece-communication",
      subject: "branch",
      subjectLabel: "ECE",
      title: "Communication Systems",
      summary: "AM, FM, PM, transmitters, receivers, antennas, pulse modulation, digital communication, and noise.",
      tags: ["AM", "FM", "Noise"],
      keyPoints: [
        "Know modulation need, modulation index, bandwidth, and sidebands.",
        "Differentiate analog pulse modulation and digital pulse modulation.",
        "Revise antenna parameters and communication block diagrams."
      ],
      formulas: ["AM bandwidth = 2fm", "Modulation index AM = Vm / Vc", "Noise figure compares input and output SNR"],
      prompts: ["Calculate AM sideband frequencies.", "Draw superheterodyne receiver blocks."]
    },
    {
      id: "branch-ece-digital-micro",
      subject: "branch",
      subjectLabel: "ECE",
      title: "Digital Electronics and Microcontrollers",
      summary: "Logic gates, Boolean algebra, multiplexers, flip-flops, counters, ADC/DAC, 8085 basics, and microcontroller architecture.",
      tags: ["ADC", "Counters", "8085"],
      keyPoints: [
        "Logic minimization overlaps with CSE digital electronics.",
        "ADC and DAC conversion types are frequent comparison questions.",
        "For processors, revise registers, buses, interrupts, and instruction cycle."
      ],
      formulas: ["Resolution ADC = Vref / 2^n", "Counter modulus = number of states"],
      prompts: ["Design a mod-10 counter conceptually.", "List 8085 flags and their purpose."]
    }
  ],
  eee: [
    {
      id: "branch-eee-circuits",
      subject: "branch",
      subjectLabel: "EEE",
      title: "Electrical Circuits and Networks",
      summary: "Ohm law, Kirchhoff laws, network theorems, AC fundamentals, resonance, three-phase circuits, and transient basics.",
      tags: ["KVL", "Thevenin", "3-phase"],
      keyPoints: [
        "Write KCL and KVL equations neatly before simplification.",
        "Thevenin and Norton conversions are common numerical areas.",
        "For AC, revise impedance, power factor, resonance, and three-phase relations."
      ],
      formulas: ["V = IR", "P = VI cos phi", "Z = R + jX"],
      prompts: ["Find Thevenin equivalent for a two-source network.", "Solve an RLC resonance frequency problem."]
    },
    {
      id: "branch-eee-machines",
      subject: "branch",
      subjectLabel: "EEE",
      title: "Electrical Machines",
      summary: "DC machines, transformers, induction motors, alternators, synchronous motors, losses, efficiency and speed control.",
      tags: ["Transformer", "Induction motor", "Efficiency"],
      keyPoints: [
        "Transformer EMF equation and equivalent circuit are important.",
        "DC motor types and speed control methods are direct questions.",
        "Induction motor slip and torque relations appear often."
      ],
      formulas: ["Transformer EMF: E = 4.44 f N phi", "Slip = (Ns - N) / Ns", "Efficiency = output / input"],
      prompts: ["Calculate transformer turns ratio.", "Compare squirrel-cage and slip-ring induction motors."]
    },
    {
      id: "branch-eee-power",
      subject: "branch",
      subjectLabel: "EEE",
      title: "Power Systems and Measurements",
      summary: "Generation, transmission, distribution, protection, circuit breakers, measuring instruments, errors, and transducers.",
      tags: ["Protection", "Meters", "Transmission"],
      keyPoints: [
        "Transmission questions often ask voltage levels, losses, and power factor correction.",
        "Know fuse, relay, and circuit breaker roles.",
        "Measurement topics include PMMC, MI instruments, wattmeters, and energy meters."
      ],
      formulas: ["Line loss = I^2R", "Regulation = (no-load V - full-load V) / full-load V"],
      prompts: ["Explain why high voltage is used for transmission.", "Compare PMMC and moving iron instruments."]
    }
  ],
  mech: [
    {
      id: "branch-mech-thermal",
      subject: "branch",
      subjectLabel: "Mechanical",
      title: "Thermal Engineering",
      summary: "Thermodynamic laws, boilers, steam turbines, IC engines, refrigeration, air conditioning, and heat transfer.",
      tags: ["IC engine", "Boilers", "Refrigeration"],
      keyPoints: [
        "Keep Otto, Diesel, and dual cycle differences clear.",
        "Boiler mountings and accessories are theory-rich.",
        "COP and efficiency numericals are direct scoring areas."
      ],
      formulas: ["Efficiency = work output / heat input", "COP refrigerator = desired cooling / work input", "PV = mRT"],
      prompts: ["Compare two-stroke and four-stroke engines.", "Solve one simple COP problem."]
    },
    {
      id: "branch-mech-manufacturing",
      subject: "branch",
      subjectLabel: "Mechanical",
      title: "Manufacturing and Workshop Technology",
      summary: "Casting, welding, machining, lathe operations, drilling, milling, grinding, metrology, and CNC basics.",
      tags: ["Lathe", "Welding", "Metrology"],
      keyPoints: [
        "Lathe operations and tool geometry are frequent.",
        "Casting defects and welding defects are easy theory marks.",
        "Metrology needs least count, limits, fits, and tolerances."
      ],
      formulas: ["Cutting speed = pi DN / 1000", "Feed rate = feed x rpm"],
      prompts: ["List lathe operations with one use each.", "Compare arc welding and gas welding."]
    },
    {
      id: "branch-mech-design",
      subject: "branch",
      subjectLabel: "Mechanical",
      title: "Strength of Materials and Machine Design",
      summary: "Stress, strain, bending, torsion, columns, shafts, springs, riveted joints, welded joints, bearings and gears.",
      tags: ["Bending", "Torsion", "Gears"],
      keyPoints: [
        "Stress-strain basics connect with physics but go deeper in branch paper.",
        "Bending moment and shear force diagrams need repeated practice.",
        "Shaft, spring, and gear formulas are high-frequency revision items."
      ],
      formulas: ["Stress = load / area", "Strain = change in length / original length", "Torsion: T/J = tau/r = G theta/L"],
      prompts: ["Draw SFD and BMD for a simply supported beam.", "Calculate stress in a circular shaft under torque."]
    }
  ],
  civil: [
    {
      id: "branch-civil-structures",
      subject: "branch",
      subjectLabel: "Civil",
      title: "Strength of Materials and RCC",
      summary: "Simple stresses, beams, bending, shear, columns, RCC basics, working stress, limit state concepts, slabs and beams.",
      tags: ["Beams", "RCC", "Columns"],
      keyPoints: [
        "Practise shear force and bending moment diagrams regularly.",
        "Know assumptions in theory of simple bending.",
        "RCC design questions often test terminology, reinforcement, and failure modes."
      ],
      formulas: ["Bending equation: M/I = sigma/y = E/R", "Stress = P/A", "Modular ratio links steel and concrete stresses"],
      prompts: ["Draw BMD for a cantilever with point load.", "List RCC beam reinforcement details."]
    },
    {
      id: "branch-civil-survey",
      subject: "branch",
      subjectLabel: "Civil",
      title: "Surveying and Transportation",
      summary: "Chain surveying, compass surveying, levelling, theodolite, curves, roads, railways, airport basics and traffic engineering.",
      tags: ["Levelling", "Curves", "Roads"],
      keyPoints: [
        "Levelling problems need rise-fall or height of instrument methods.",
        "Compass survey questions often include bearings and local attraction.",
        "Transportation topics include pavement materials, road geometry, and traffic signs."
      ],
      formulas: ["Reduced level = HI - staff reading", "Gradient = rise / horizontal distance"],
      prompts: ["Solve a levelling table.", "Convert whole circle bearing to reduced bearing."]
    },
    {
      id: "branch-civil-water",
      subject: "branch",
      subjectLabel: "Civil",
      title: "Hydraulics, Irrigation and Environmental Engineering",
      summary: "Fluid properties, flow measurement, pumps, open-channel flow, irrigation, water supply, sewage, and pollution control.",
      tags: ["Flow", "Pumps", "Water supply"],
      keyPoints: [
        "Continuity and Bernoulli equations are core hydraulics tools.",
        "Irrigation questions test duty, delta, crop period, and canal basics.",
        "Environmental topics include water treatment, sewage treatment, and solid waste."
      ],
      formulas: ["Q = A V", "Duty x delta = 8.64 x base period", "Bernoulli: pressure head + velocity head + datum head = constant"],
      prompts: ["Calculate discharge through a pipe.", "List water treatment stages."]
    }
  ],
  chemical: [
    {
      id: "branch-chemical-process",
      subject: "branch",
      subjectLabel: "Chemical",
      title: "Process Calculations and Chemical Technology",
      summary: "Material balance, energy balance, unit processes, fertilizers, cement, glass, petroleum, sugar, paper and polymers.",
      tags: ["Balance", "Fertilizers", "Petroleum"],
      keyPoints: [
        "Material balance needs a clear basis before calculation.",
        "Revise flow sheets for major industrial processes.",
        "Chemical technology questions are often process steps and uses."
      ],
      formulas: ["Input - output + generation - consumption = accumulation", "Yield = actual product / theoretical product"],
      prompts: ["Set a basis for one material-balance problem.", "Draw a simple fertilizer manufacture flow sequence."]
    },
    {
      id: "branch-chemical-operations",
      subject: "branch",
      subjectLabel: "Chemical",
      title: "Mechanical and Heat Transfer Operations",
      summary: "Size reduction, filtration, sedimentation, mixing, evaporation, heat exchangers, conduction, convection and radiation.",
      tags: ["Filtration", "Heat exchanger", "Evaporation"],
      keyPoints: [
        "Unit operation questions usually ask principle, equipment, and applications.",
        "Heat transfer needs formula selection by mode.",
        "Evaporator and heat exchanger comparisons are common."
      ],
      formulas: ["Q = UA Delta Tm", "Fourier law: q = -kA dT/dx", "Re = rho v D / mu"],
      prompts: ["Compare plate-and-frame and rotary drum filters.", "Solve one heat-transfer rate problem."]
    },
    {
      id: "branch-chemical-reaction",
      subject: "branch",
      subjectLabel: "Chemical",
      title: "Reaction Engineering and Instrumentation",
      summary: "Reaction rate, order, reactors, catalysis, process control, measuring instruments, valves, and safety.",
      tags: ["Reactors", "Control", "Safety"],
      keyPoints: [
        "Know batch, CSTR, and plug flow reactor differences.",
        "Instrumentation questions test sensors, control loops, and final control elements.",
        "Safety topics include hazards, PPE, and fire prevention."
      ],
      formulas: ["Rate = k C^n", "Conversion = reactant consumed / reactant fed"],
      prompts: ["Compare CSTR and PFR.", "Draw a basic feedback control loop."]
    }
  ],
  mining: [
    {
      id: "branch-mining-methods",
      subject: "branch",
      subjectLabel: "Mining",
      title: "Mining Methods and Mine Surveying",
      summary: "Surface mining, underground mining, drilling, blasting, mine surveying, levels, plans, and mine development.",
      tags: ["Drilling", "Blasting", "Surveying"],
      keyPoints: [
        "Separate surface and underground methods by deposit condition.",
        "Drilling and blasting questions often ask equipment and safety.",
        "Mine surveying needs bearings, levels, and plan interpretation."
      ],
      formulas: ["Powder factor = rock blasted / explosive used", "Gradient = rise / run"],
      prompts: ["Compare open cast and underground mining.", "List blasting safety precautions."]
    },
    {
      id: "branch-mining-ventilation",
      subject: "branch",
      subjectLabel: "Mining",
      title: "Mine Ventilation and Safety",
      summary: "Mine gases, ventilation circuits, fans, dust control, explosions, rescue, illumination, and safety regulations.",
      tags: ["Ventilation", "Mine gases", "Safety"],
      keyPoints: [
        "Know properties and hazards of common mine gases.",
        "Ventilation calculations use quantity, velocity, and area.",
        "Safety questions reward clear preventive measures."
      ],
      formulas: ["Q = A V", "Fan power depends on pressure and airflow"],
      prompts: ["Identify methane hazards and controls.", "Calculate air quantity in a mine airway."]
    }
  ],
  metallurgy: [
    {
      id: "branch-metallurgy-extraction",
      subject: "branch",
      subjectLabel: "Metallurgy",
      title: "Extractive Metallurgy",
      summary: "Ore dressing, pyrometallurgy, hydrometallurgy, electrometallurgy, iron making, steel making, and non-ferrous extraction.",
      tags: ["Ore dressing", "Steel", "Non-ferrous"],
      keyPoints: [
        "Keep roasting, calcination, smelting, and refining distinct.",
        "Iron and steel making flow steps are high-frequency theory.",
        "Non-ferrous extraction questions often compare aluminium, copper, and zinc routes."
      ],
      formulas: ["Recovery = metal recovered / metal in feed", "Slag combines flux and gangue"],
      prompts: ["List steps in blast furnace iron making.", "Compare roasting and calcination."]
    },
    {
      id: "branch-metallurgy-materials",
      subject: "branch",
      subjectLabel: "Metallurgy",
      title: "Physical Metallurgy and Testing",
      summary: "Crystal structure, phase diagrams, heat treatment, mechanical testing, corrosion, powder metallurgy, and alloys.",
      tags: ["Phase diagram", "Heat treatment", "Alloys"],
      keyPoints: [
        "Iron-carbon diagram basics are essential.",
        "Heat treatment terms include annealing, normalising, hardening, and tempering.",
        "Testing questions ask hardness, tensile, impact, and fatigue tests."
      ],
      formulas: ["Brinell hardness uses load and indentation area", "Stress = load / area"],
      prompts: ["Sketch main regions of iron-carbon diagram.", "Compare annealing and normalising."]
    }
  ]
};

const plannerItems = [
  ["Day 1", "Matrices and determinants", "Solve 20 determinant and inverse problems."],
  ["Day 2", "Trigonometry", "Revise identities and solve triangle-rule questions."],
  ["Day 3", "Straight lines and circles", "Practise tangent, normal and distance problems."],
  ["Day 4", "Differentiation", "Complete limits, derivative rules and maxima-minima."],
  ["Day 5", "Integration", "Revise substitution, parts, definite integral and area."],
  ["Day 6", "Differential equations", "Solve separable, linear and second-order examples."],
  ["Day 7", "Math mock", "Attempt 50 marks with a 45-minute timer."],
  ["Day 8", "Units, dimensions and vectors", "Finish formula revision plus 25 MCQs."],
  ["Day 9", "Mechanics", "Work on friction, projectile and circular motion."],
  ["Day 10", "Properties of matter", "Revise elasticity, viscosity and Bernoulli theorem."],
  ["Day 11", "Heat and SHM", "Practise gas laws, first law and pendulum numericals."],
  ["Day 12", "Electricity and magnetism", "Solve circuits, bridge and transformer problems."],
  ["Day 13", "Optics and modern physics", "Revise photoelectric effect, lasers and semiconductors."],
  ["Day 14", "Physics mock", "Attempt 25 marks and review every mistake."],
  ["Day 15", "Chemistry fundamentals", "Atomic structure, bonding and redox."],
  ["Day 16", "Solutions and acids", "Mole concept, normality, pH and buffers."],
  ["Day 17", "Water and electrochemistry", "Hardness, Faraday laws, cells and batteries."],
  ["Day 18", "Metallurgy and corrosion", "Extraction terms, alloys and corrosion control."],
  ["Day 19", "Polymers, fuels and environment", "Revise examples, uses and pollution control."],
  ["Day 20", "Chemistry mock", "Attempt 25 marks in 25 minutes."],
  ["Day 21", "Branch paper unit 1", "Read theory and solve 30 MCQs."],
  ["Day 22", "Branch paper unit 2", "Prepare diagrams, formulas and definitions."],
  ["Day 23", "Branch paper unit 3", "Solve previous-paper style questions."],
  ["Day 24", "Branch paper unit 4", "Revise weak areas from your branch."],
  ["Day 25", "Branch paper mock", "Attempt 100 marks with strict timing."],
  ["Day 26", "Formula marathon", "Rewrite all common formulas without looking."],
  ["Day 27", "Mixed mock 1", "Attempt 200 marks and classify mistakes."],
  ["Day 28", "Weak-topic repair", "Spend the day only on low-score topics."],
  ["Day 29", "Mixed mock 2", "Target accuracy and time control."],
  ["Day 30", "Final revision", "Bookmarks, formulas, official instructions and rest."]
];

const formulaWall = [
  ["Matrix inverse", "A inverse = adj(A) / |A|"],
  ["Projectile range", "R = u^2 sin(2 theta) / g"],
  ["Centripetal force", "F = mv^2 / r"],
  ["Ohm law", "V = IR"],
  ["Young's modulus", "Y = stress / strain"],
  ["Molarity", "M = moles / litre"],
  ["Faraday law", "m = ZIt"],
  ["pH", "pH = -log[H+]"],
  ["Transformer", "Vs / Vp = Ns / Np"],
  ["Continuity", "Q = A V"]
];

const quizBank = [
  {
    subject: "math",
    question: "If |A| is zero, which statement is correct?",
    options: ["A has no inverse", "A inverse is adj(A)", "A is always diagonal", "A has determinant one"],
    answer: 0,
    explanation: "A square matrix has an inverse only when its determinant is not zero."
  },
  {
    subject: "math",
    question: "The distance of point (x1, y1) from line ax + by + c = 0 is:",
    options: ["|ax1 + by1 + c| / sqrt(a^2 + b^2)", "sqrt(a^2 + b^2) / c", "ax1 + by1", "a^2 + b^2 + c^2"],
    answer: 0,
    explanation: "Use the perpendicular distance formula with absolute value in the numerator."
  },
  {
    subject: "math",
    question: "L{sin at} equals:",
    options: ["a / (s^2 + a^2)", "s / (s^2 + a^2)", "1 / (s - a)", "a / (s - a)^2"],
    answer: 0,
    explanation: "The standard Laplace transform of sin at is a divided by s squared plus a squared."
  },
  {
    subject: "physics",
    question: "The dimensional formula of force is:",
    options: ["MLT^-2", "ML^2T^-2", "ML^-1T^-2", "M^0LT^-1"],
    answer: 0,
    explanation: "Force equals mass times acceleration, so its dimensions are MLT^-2."
  },
  {
    subject: "physics",
    question: "For maximum range in projectile motion, the angle of projection is:",
    options: ["45 degrees", "30 degrees", "60 degrees", "90 degrees"],
    answer: 0,
    explanation: "Range is proportional to sin 2 theta, which is maximum when 2 theta is 90 degrees."
  },
  {
    subject: "physics",
    question: "Wheatstone bridge is balanced when:",
    options: ["P/Q = R/S", "P + Q = R + S", "PQ = R + S", "P/R = Q + S"],
    answer: 0,
    explanation: "At balance, the galvanometer current is zero and the ratio of arms is equal."
  },
  {
    subject: "chemistry",
    question: "pH is defined as:",
    options: ["-log[H+]", "log[OH-]", "[H+] x [OH-]", "1 / [H+]"],
    answer: 0,
    explanation: "pH is the negative logarithm of hydrogen ion concentration."
  },
  {
    subject: "chemistry",
    question: "Faraday's first law of electrolysis is represented by:",
    options: ["m = ZIt", "PV = nRT", "E = mc^2", "V = IR"],
    answer: 0,
    explanation: "The mass deposited is proportional to current and time; Z is electrochemical equivalent."
  },
  {
    subject: "chemistry",
    question: "The process used to convert natural rubber into a tougher material is:",
    options: ["Vulcanization", "Saponification", "Distillation", "Calcination"],
    answer: 0,
    explanation: "Vulcanization forms sulphur cross-links in rubber."
  },
  {
    subject: "branch",
    branch: "cse",
    question: "A stack follows which principle?",
    options: ["LIFO", "FIFO", "Round robin", "Shortest job first"],
    answer: 0,
    explanation: "Stack insertion and deletion happen at the same end, so the last item added is removed first."
  },
  {
    subject: "branch",
    branch: "cse",
    question: "Which normal form removes partial dependency?",
    options: ["2NF", "1NF", "BCNF", "4NF"],
    answer: 0,
    explanation: "Second normal form removes partial dependency from a relation."
  },
  {
    subject: "branch",
    branch: "ece",
    question: "AM bandwidth is equal to:",
    options: ["2fm", "fm", "fc", "fc + fm"],
    answer: 0,
    explanation: "Amplitude modulation has upper and lower sidebands, so bandwidth is twice the message frequency."
  },
  {
    subject: "branch",
    branch: "eee",
    question: "Transformer EMF equation contains which factor?",
    options: ["4.44 f N phi", "2 pi N T", "I squared R", "mv squared by r"],
    answer: 0,
    explanation: "The RMS induced EMF of a sinusoidal transformer winding is 4.44 f N phi."
  },
  {
    subject: "branch",
    branch: "mech",
    question: "Cutting speed on a lathe is commonly given by:",
    options: ["pi D N / 1000", "D / N", "N / pi D", "feed x depth"],
    answer: 0,
    explanation: "Cutting speed depends on work diameter and rotational speed."
  },
  {
    subject: "branch",
    branch: "civil",
    question: "The continuity equation in hydraulics is:",
    options: ["Q = A V", "P = VI", "M/I = sigma/y", "R = u^2 sin 2 theta / g"],
    answer: 0,
    explanation: "Discharge equals cross-sectional area times average velocity."
  },
  {
    subject: "branch",
    branch: "chemical",
    question: "A basic material-balance expression is:",
    options: ["Input - output + generation - consumption = accumulation", "V = IR", "pH = -log[H+]", "E = 4.44 f N phi"],
    answer: 0,
    explanation: "Material balances track all material entering, leaving, forming, reacting, and accumulating."
  }
];

const flashcards = [
  ["What is the engineering ECET mark split?", "Mathematics 50, Physics 25, Chemistry 25, Engineering branch 100, total 200."],
  ["When is a matrix singular?", "When its determinant is zero."],
  ["Which physics formula connects work and force?", "Work is the dot product of force and displacement."],
  ["What does pH measure?", "It measures hydrogen ion concentration on a negative logarithmic scale."],
  ["What is the branch paper weight for engineering diploma ECET?", "The branch paper carries 100 marks."],
  ["What does KCL state?", "The algebraic sum of currents at a node is zero."],
  ["What is 2NF in DBMS?", "A relation is in 2NF when it is in 1NF and has no partial dependency."],
  ["What is duty in irrigation?", "Duty relates the area irrigated to discharge supplied over the crop period."],
  ["What is COP?", "Coefficient of performance is desired refrigeration effect divided by work input."],
  ["What is Faraday's first law?", "Mass deposited during electrolysis is proportional to current and time."]
];

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  loadState();
  bindEvents();
  renderAll();
  startQuiz();
  renderFlashcard();
});

function cacheElements() {
  els.modeButtons = [...document.querySelectorAll("[data-mode]")];
  els.viewLinks = [...document.querySelectorAll("[data-view-link]")];
  els.views = [...document.querySelectorAll("[data-view]")];
  els.targetScore = document.querySelector("#target-score");
  els.targetScoreValue = document.querySelector("#target-score-value");
  els.patternTitle = document.querySelector("#pattern-title");
  els.examDuration = document.querySelector("#exam-duration");
  els.patternList = document.querySelector("#pattern-list");
  els.todayFocus = document.querySelector("#today-focus");
  els.progressRing = document.querySelector("#progress-ring");
  els.progressPercent = document.querySelector("#progress-percent");
  els.completedCount = document.querySelector("#completed-count");
  els.completedCopy = document.querySelector("#completed-copy");
  els.bookmarkCount = document.querySelector("#bookmark-count");
  els.lastScore = document.querySelector("#last-score");
  els.subjectTabs = [...document.querySelectorAll("[data-subject]")];
  els.branchSelect = document.querySelector("#branch-select");
  els.materialSearch = document.querySelector("#material-search");
  els.materialList = document.querySelector("#material-list");
  els.notePanel = document.querySelector("#note-panel");
  els.quizSubject = document.querySelector("#quiz-subject");
  els.newQuiz = document.querySelector("#new-quiz");
  els.quizStep = document.querySelector("#quiz-step");
  els.quizScore = document.querySelector("#quiz-score");
  els.quizQuestion = document.querySelector("#quiz-question");
  els.answerList = document.querySelector("#answer-list");
  els.quizExplanation = document.querySelector("#quiz-explanation");
  els.nextQuestion = document.querySelector("#next-question");
  els.resetQuiz = document.querySelector("#reset-quiz");
  els.flashFront = document.querySelector("#flash-front");
  els.flashBack = document.querySelector("#flash-back");
  els.flashCounter = document.querySelector("#flash-counter");
  els.flipCard = document.querySelector("#flip-card");
  els.nextCard = document.querySelector("#next-card");
  els.plannerList = document.querySelector("#planner-list");
  els.planPercent = document.querySelector("#plan-percent");
  els.planBar = document.querySelector("#plan-bar");
  els.resetPlan = document.querySelector("#reset-plan");
  els.doubtNote = document.querySelector("#doubt-note");
  els.formulaList = document.querySelector("#formula-list");
  els.bookmarksList = document.querySelector("#bookmarks-list");
  els.themeToggle = document.querySelector("#theme-toggle");
}

function bindEvents() {
  els.modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      saveState();
      renderAll();
    });
  });

  els.viewLinks.forEach((link) => {
    link.addEventListener("click", () => setView(link.dataset.viewLink));
  });

  document.querySelectorAll("[data-jump]").forEach((link) => {
    link.addEventListener("click", () => setView(link.dataset.jump));
  });

  window.addEventListener("hashchange", () => {
    const view = location.hash.replace("#", "");
    if (view) setView(view);
  });

  els.targetScore.addEventListener("input", () => {
    state.targetScore = Number(els.targetScore.value);
    saveState();
    renderDashboard();
  });

  els.subjectTabs.forEach((button) => {
    button.addEventListener("click", () => {
      state.subject = button.dataset.subject;
      renderMaterials();
    });
  });

  els.branchSelect.addEventListener("change", () => {
    state.branch = els.branchSelect.value;
    state.selectedUnit = null;
    saveState();
    renderMaterials();
    startQuiz();
  });

  els.materialSearch.addEventListener("input", () => {
    state.search = els.materialSearch.value.trim().toLowerCase();
    renderMaterials();
  });

  els.newQuiz.addEventListener("click", startQuiz);
  els.resetQuiz.addEventListener("click", startQuiz);
  els.nextQuestion.addEventListener("click", nextQuestion);

  els.flipCard.addEventListener("click", () => {
    els.flashBack.hidden = !els.flashBack.hidden;
  });

  els.nextCard.addEventListener("click", () => {
    state.flashIndex = (state.flashIndex + 1) % flashcards.length;
    renderFlashcard();
  });

  els.resetPlan.addEventListener("click", () => {
    state.planDone.clear();
    saveState();
    renderPlanner();
  });

  els.doubtNote.addEventListener("input", () => {
    localStorage.setItem(`${STORAGE_KEY}-notes`, els.doubtNote.value);
  });

  els.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });
}

function setView(viewName) {
  if (!els.views.some((view) => view.dataset.view === viewName)) return;
  els.views.forEach((view) => view.classList.toggle("active", view.dataset.view === viewName));
  els.viewLinks.forEach((link) => link.classList.toggle("active", link.dataset.viewLink === viewName));
}

function getUnits() {
  return [...commonUnits, ...(branchUnits[state.branch] || branchUnits.cse)];
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    state.mode = saved.mode || state.mode;
    state.subject = saved.subject || state.subject;
    state.branch = saved.branch || state.branch;
    state.selectedUnit = saved.selectedUnit || state.selectedUnit;
    state.completed = new Set(saved.completed || []);
    state.bookmarks = new Set(saved.bookmarks || []);
    state.planDone = new Set(saved.planDone || []);
    state.targetScore = saved.targetScore || state.targetScore;
    state.lastScore = saved.lastScore || state.lastScore;
    state.theme = saved.theme || state.theme;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }

  if (!examModes[state.mode]) state.mode = "engineering";
  if (!branchUnits[state.branch]) state.branch = "cse";
  if (!["all", "math", "physics", "chemistry", "branch"].includes(state.subject)) state.subject = "all";

  els.targetScore.value = String(state.targetScore);
  els.branchSelect.value = state.branch;
  els.doubtNote.value = localStorage.getItem(`${STORAGE_KEY}-notes`) || "";
  applyTheme();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    mode: state.mode,
    subject: state.subject,
    branch: state.branch,
    selectedUnit: state.selectedUnit,
    completed: [...state.completed],
    bookmarks: [...state.bookmarks],
    planDone: [...state.planDone],
    targetScore: state.targetScore,
    lastScore: state.lastScore,
    theme: state.theme
  }));
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme === "dark" ? "dark" : "light";
  els.themeToggle.querySelector("span").textContent = state.theme === "dark" ? "L" : "T";
}

function renderAll() {
  renderDashboard();
  renderMaterials();
  renderPlanner();
  renderRevision();
  els.modeButtons.forEach((button) => button.classList.toggle("active", button.dataset.mode === state.mode));
}

function renderDashboard() {
  const mode = examModes[state.mode];
  const totalUnits = getUnits().length;
  const completedCount = getUnits().filter((unit) => state.completed.has(unit.id)).length;
  const progress = totalUnits ? Math.round((completedCount / totalUnits) * 100) : 0;
  const circumference = 2 * Math.PI * 48;

  els.targetScoreValue.textContent = state.targetScore;
  els.patternTitle.textContent = mode.title;
  els.examDuration.textContent = mode.duration;
  els.progressRing.style.strokeDashoffset = String(circumference - (progress / 100) * circumference);
  els.progressPercent.textContent = `${progress}%`;
  els.completedCount.textContent = completedCount;
  els.completedCopy.textContent = `${Math.max(totalUnits - completedCount, 0)} units remaining.`;
  els.bookmarkCount.textContent = state.bookmarks.size;
  els.lastScore.textContent = `${state.lastScore}%`;

  els.patternList.innerHTML = mode.pattern.map((item) => {
    const width = `${(item.marks / 200) * 100}%`;
    return `
      <div class="pattern-row">
        <strong>${item.name}</strong>
        <div class="pattern-track"><i style="--width:${width};--color:${item.color}"></i></div>
        <span>${item.marks} marks</span>
      </div>
    `;
  }).join("");

  const units = getUnits();
  const suggested = units.filter((unit) => !state.completed.has(unit.id)).slice(0, 3);
  const fallback = units.slice(0, 3);
  els.todayFocus.innerHTML = (suggested.length ? suggested : fallback).map((unit) => `
    <div class="focus-item">
      <strong>${unit.title}</strong>
      <span>${unit.subjectLabel} - ${unit.tags.slice(0, 2).join(", ")}</span>
    </div>
  `).join("");
}

function renderMaterials() {
  els.subjectTabs.forEach((button) => button.classList.toggle("active", button.dataset.subject === state.subject));
  els.branchSelect.value = state.branch;

  const query = state.search;
  const units = getUnits().filter((unit) => {
    const subjectMatch = state.subject === "all" || unit.subject === state.subject;
    const searchText = `${unit.title} ${unit.summary} ${unit.tags.join(" ")} ${unit.keyPoints.join(" ")}`.toLowerCase();
    return subjectMatch && (!query || searchText.includes(query));
  });

  if (!state.selectedUnit || !getUnits().some((unit) => unit.id === state.selectedUnit)) {
    state.selectedUnit = units[0]?.id || null;
  }

  els.materialList.innerHTML = units.length ? units.map((unit) => {
    const complete = state.completed.has(unit.id);
    const bookmarked = state.bookmarks.has(unit.id);
    return `
      <article class="material-card ${state.selectedUnit === unit.id ? "is-selected" : ""}">
        <div class="card-top">
          <span class="subject-pill">${unit.subjectLabel}</span>
          <button class="small-button ${bookmarked ? "bookmarked" : ""}" type="button" data-bookmark="${unit.id}" aria-label="Bookmark ${unit.title}">Save</button>
        </div>
        <h3>${unit.title}</h3>
        <p>${unit.summary}</p>
        <div class="chip-row">${unit.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        <div class="card-actions">
          <button class="small-button" type="button" data-select="${unit.id}">Open</button>
          <button class="small-button ${complete ? "active" : ""}" type="button" data-complete="${unit.id}">${complete ? "Done" : "Mark done"}</button>
        </div>
      </article>
    `;
  }).join("") : `<div class="empty-state">No matching study material found.</div>`;

  els.materialList.querySelectorAll("[data-select]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedUnit = button.dataset.select;
      saveState();
      renderMaterials();
    });
  });

  els.materialList.querySelectorAll("[data-complete]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleSet(state.completed, button.dataset.complete);
      saveState();
      renderAll();
    });
  });

  els.materialList.querySelectorAll("[data-bookmark]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleSet(state.bookmarks, button.dataset.bookmark);
      saveState();
      renderAll();
    });
  });

  renderNotePanel();
}

function renderNotePanel() {
  const unit = getUnits().find((item) => item.id === state.selectedUnit);
  if (!unit) {
    els.notePanel.innerHTML = `
      <p class="section-label">Selected Unit</p>
      <h3>Select a topic</h3>
      <p>Choose any material card to see key points, formulas, and practice prompts.</p>
    `;
    return;
  }

  els.notePanel.innerHTML = `
    <p class="section-label">${unit.subjectLabel}</p>
    <h3>${unit.title}</h3>
    <p>${unit.summary}</p>
    <div class="note-section">
      <h4>Key points</h4>
      <ul>${unit.keyPoints.map((point) => `<li>${point}</li>`).join("")}</ul>
    </div>
    <div class="note-section">
      <h4>Formulas</h4>
      <ul>${unit.formulas.map((formula) => `<li>${formula}</li>`).join("")}</ul>
    </div>
    <div class="note-section">
      <h4>Practice prompts</h4>
      <ul>${unit.prompts.map((prompt) => `<li>${prompt}</li>`).join("")}</ul>
    </div>
  `;
}

function renderPlanner() {
  els.plannerList.innerHTML = plannerItems.map(([day, title, task], index) => {
    const id = `plan-${index}`;
    return `
      <label class="plan-item">
        <input type="checkbox" data-plan="${id}" ${state.planDone.has(id) ? "checked" : ""}>
        <span>
          <strong>${title}</strong>
          <span>${task}</span>
        </span>
        <small>${day}</small>
      </label>
    `;
  }).join("");

  els.plannerList.querySelectorAll("[data-plan]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      toggleSet(state.planDone, checkbox.dataset.plan, checkbox.checked);
      saveState();
      updatePlanProgress();
    });
  });

  updatePlanProgress();
}

function updatePlanProgress() {
  const percent = Math.round((state.planDone.size / plannerItems.length) * 100);
  els.planPercent.textContent = `${percent}%`;
  els.planBar.style.width = `${percent}%`;
}

function renderRevision() {
  els.formulaList.innerHTML = formulaWall.map(([title, formula]) => `
    <div class="formula-item">
      <strong>${title}</strong>
      <code>${formula}</code>
    </div>
  `).join("");

  const bookmarkedUnits = getUnits().filter((unit) => state.bookmarks.has(unit.id));
  els.bookmarksList.innerHTML = bookmarkedUnits.length ? bookmarkedUnits.map((unit) => `
    <div class="bookmark-item">
      <strong>${unit.title}</strong>
      <span>${unit.subjectLabel}</span>
    </div>
  `).join("") : `<div class="empty-state">No saved topics yet.</div>`;
}

function startQuiz() {
  const selectedSubject = els.quizSubject.value;
  let pool = quizBank.filter((item) => {
    if (selectedSubject !== "all" && item.subject !== selectedSubject) return false;
    if (item.subject === "branch" && item.branch && item.branch !== state.branch) return false;
    return true;
  });

  if (pool.length < 5) {
    pool = quizBank.filter((item) => item.subject !== "branch" || !item.branch || item.branch === state.branch);
  }

  state.quiz.questions = shuffle(pool).slice(0, Math.min(8, pool.length));
  state.quiz.index = 0;
  state.quiz.score = 0;
  state.quiz.answered = false;
  renderQuestion();
}

function renderQuestion() {
  const question = state.quiz.questions[state.quiz.index];
  if (!question) {
    els.quizQuestion.textContent = "No questions available.";
    els.answerList.innerHTML = "";
    return;
  }

  els.quizStep.textContent = `Question ${state.quiz.index + 1} of ${state.quiz.questions.length}`;
  els.quizScore.textContent = `Score ${state.quiz.score}`;
  els.quizQuestion.textContent = question.question;
  els.quizExplanation.textContent = "";
  els.answerList.innerHTML = question.options.map((option, index) => `
    <button class="answer-button" type="button" data-answer="${index}">${option}</button>
  `).join("");

  els.answerList.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => answerQuestion(Number(button.dataset.answer)));
  });
}

function answerQuestion(answerIndex) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;
  const question = state.quiz.questions[state.quiz.index];
  const correct = answerIndex === question.answer;
  if (correct) state.quiz.score += 1;

  els.answerList.querySelectorAll("[data-answer]").forEach((button) => {
    const index = Number(button.dataset.answer);
    button.disabled = true;
    button.classList.toggle("correct", index === question.answer);
    button.classList.toggle("wrong", index === answerIndex && !correct);
  });

  els.quizScore.textContent = `Score ${state.quiz.score}`;
  els.quizExplanation.textContent = `${correct ? "Correct." : "Review this."} ${question.explanation}`;
  updateLastScoreIfFinished();
}

function nextQuestion() {
  if (state.quiz.index < state.quiz.questions.length - 1) {
    state.quiz.index += 1;
    state.quiz.answered = false;
    renderQuestion();
    return;
  }
  updateLastScoreIfFinished(true);
  startQuiz();
}

function updateLastScoreIfFinished(force = false) {
  const isLast = state.quiz.index === state.quiz.questions.length - 1;
  if (!force && !isLast) return;
  const percent = Math.round((state.quiz.score / state.quiz.questions.length) * 100);
  state.lastScore = Number.isFinite(percent) ? percent : 0;
  saveState();
  renderDashboard();
}

function renderFlashcard() {
  const [front, back] = flashcards[state.flashIndex];
  els.flashFront.textContent = front;
  els.flashBack.textContent = back;
  els.flashBack.hidden = true;
  els.flashCounter.textContent = `${state.flashIndex + 1}/${flashcards.length}`;
}

function toggleSet(set, value, force) {
  if (typeof force === "boolean") {
    if (force) set.add(value);
    else set.delete(value);
    return;
  }
  if (set.has(value)) set.delete(value);
  else set.add(value);
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const next = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[next]] = [copy[next], copy[index]];
  }
  return copy;
}
