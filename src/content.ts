export const profile = {
  name: 'Kushal Dhakal',
  summary: 'I’m a senior studying computer science at the University of Central Florida, graduating in May 2027. I build software that turns camera input into something people can use, from a hands-free mouse to a tool for comparing satellite images of buildings. I also work across the web stack, from React interfaces to the APIs and deployment workflows behind them.',
  photo: '/media/portrait.png',
  github: 'https://github.com/Dhakal-Kushal',
  linkedin: 'https://www.linkedin.com/in/kushal-dhakal-127772227/',
  resume: '/resume.pdf',
  email: 'kushald592@gmail.com',
}

export interface Project {
  slug: string
  title: string
  summary: string
  description: string[]
  image: string
  imageAlt: string
  demo: string
  autoplayDemo?: boolean
  stack: string[]
  libraries: string[]
  frameworks: string[]
  tools: string[]
}

export const projects: Project[] = [
  {
    slug: "ar-visualization", title: "OpenAR",
    summary: "Point a webcam at a reference image and OpenAR draws a 3D model over it. The model follows the image as it moves or tilts.",
    description: [
      "I matched visual features between the reference image and each webcam frame using SIFT and FLANN, with ORB and Hamming-distance matching as a fallback. RANSAC filters out mismatches before the pipeline estimates how the reference plane maps onto the camera frame.",
      "I used that mapping and the camera intrinsics to project faces loaded by a lightweight Wavefront OBJ parser. Averaging the last three frame estimates reduced visible jitter, although tracking stability remained a limitation of the prototype.",
    ],
    image: '/media/demo/openar-cover.webp', imageAlt: 'OpenAR tracking a playing card through a webcam', demo: '/media/demo/ardemo.gif',
    stack: ["Python", "Wavefront OBJ"], libraries: ["OpenCV", "NumPy"],
    frameworks: [], tools: [],
  },
  {
    slug: "note-detector", title: "Note Detector Pro",
    summary: "A desktop tuner listens to a microphone and shows the detected note, how sharp or flat it is, and whether it fits a selected key and scale.",
    description: [
      "I used Praat through Parselmouth to estimate the fundamental frequency of incoming audio. The app converts that frequency into a note and an offset in cents, which drives a tuner needle and a scrolling pitch graph.",
      "Audio capture runs in a background worker. A bounded queue feeds the interface, and a fixed-length pitch history keeps the graph responsive. Musicians can export a session as CSV to review their tuning afterward.",
    ],
    image: '/media/demo/note-detector-cover.webp', imageAlt: 'Note Detector Pro showing a detected C5 and a pitch history graph', demo: '/media/demo/notedetectordemo.gif',
    stack: ["Python", "PortAudio"], libraries: ["PyAudio", "NumPy", "Parselmouth", "Matplotlib"],
    frameworks: ["Tkinter"], tools: ["Praat"],
  },
  {
    slug: "hotkey-monitor", title: "Hotkey Monitor",
    summary: "A native Windows utility counts presses of up to eight configurable Ctrl shortcuts, charts their use live, and saves events to a local SQLite database.",
    description: [
      "I wrote a background worker that polls keyboard state and counts each shortcut once per press, even when the keys stay held. Atomic counters and messages to the Win32 interface thread let the chart update independently of keyboard polling.",
      "I drew the bar chart with Windows GDI and used prepared SQLite statements to record shortcut events locally.",
    ],
    image: '/media/demo/hotkey-monitor-cover.webp', imageAlt: 'Hotkey Monitor showing three shortcut counts in a bar chart', demo: '/media/demo/hotkeydemo.gif',
    stack: ["C", "Windows", "SQLite"], libraries: ["Win32 API", "Windows GDI"],
    frameworks: [], tools: ["MinGW-w64", "GCC"],
  },
  {
    slug: "satellite-damage-assessment", title: "L12DemoMVP",
    summary: "This team prototype compares aligned satellite images taken before and after an event. It highlights visual changes on individual roofs for a reviewer to inspect.",
    description: [
      "I integrated the building detection and anomaly assessment stages. RemoteCLIP screens each image pair for relevance and visibility. Tiled OWLv2 detection locates buildings in the earlier image, overlapping detections are filtered by confidence, and SAM 2 outlines the roofs.",
      "AnomalyDINO compares corresponding building crops. Its scores are projected back onto the later image as roof-masked heatmaps. Shared run IDs, image hashes, and JSON reports tie each result to its inputs. Confirming how well the scores indicate damage requires validation against labeled examples.",
    ],
    image: '/media/demo/l12demomvp-cover.webp', imageAlt: 'Satellite image with a damage heatmap highlighting individual roofs',
    demo: '/media/demo/l12demomvp.mp4', autoplayDemo: true,
    stack: ["Python"], libraries: ["OpenCLIP", "Hugging Face Transformers", "OpenCV", "NumPy", "Pillow"],
    frameworks: ["PyTorch", "Anomalib"], tools: ["RemoteCLIP", "OWLv2", "SAM 2", "AnomalyDINO"],
  },
]

export const experience = [
  {
    id: 'target', role: 'Front of Store Attendant', organization: 'Target Corporation',
    period: 'March 2023 – present', location: 'Oviedo, FL',
    description: 'I work with teammates and customers to resolve point-of-sale errors and keep checkout moving. I work 15 hours a week alongside a full-time computer science course load.',
  },
]

export const technicalStack = [
  { label: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'C', 'C++', 'HTML/CSS'] },
  { label: 'Frameworks and libraries', items: ['PyTorch', 'Hugging Face Transformers', 'Anomalib', 'NumPy', 'OpenCV', 'MediaPipe', 'React', 'Node.js', 'Express'] },
  { label: 'Tools and environments', items: ['Git', 'GitHub Actions', 'Linux', 'MongoDB', 'SQLite', 'Postman', 'Python unittest', 'Vitest', 'Nginx', 'PM2'] },
]
