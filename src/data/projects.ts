export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  sourceUrl?: string;
  demoUrl: string;
}

export const projects: Project[] = [
  {
    id: "flowfloor-twinworks",
    title: "Smart Factory AGV Digital Twin",
    description:
      "Interactive digital twin and control room simulator for a smart factory material-handling system. Simulates real-time AGV fleet routing, mission dispatching, workstation inventory buffers, interactive fault injection, and incident replay.",
    tags: ["Digital Twin", "AGV Fleet Control", "Industry 4.0", "React", "Simulation"],
    image: "/images/flowfloor-twinworks.png",
    demoUrl: "https://flowfloor-twinworks.lovable.app",
  },
  {
    id: "mazesim",
    title: "MazeBot — 3D Local-Sensor Maze Simulation",
    description:
      "Interactive 3D autonomous rover simulator exploring unseen mazes using 6 local ToF laser rangefinders, visited-cell memory, and lookahead. Compare DFS Backtrack, Flood Fill, Wall Follower, Dijkstra, and A* with live telemetry, a custom maze editor, and 50-maze benchmarking.",
    tags: ["Robotics", "3D Simulation", "Pathfinding", "ToF Sensors", "Algorithms"],
    image: "/images/mazesim.png",
    demoUrl: "https://mazesim.lovable.app",
  },
  {
    id: "lfsim",
    title: "LineBot Lab — 3D Line Follower & Maze Solver Simulator",
    description:
      "3D WebGL simulator for tuning PID line-following rovers and solving line mazes with LSRB, RSLB, Trémaux, Dijkstra, A*, and Floodfill. Features an IR reflectance sensor bar, real-time PID & PWM waveforms, automatic PID tuning, custom track editing, and multi-rover race mode.",
    tags: ["PID Control", "Line Follower", "3D Simulation", "IR Sensors", "Maze Solver"],
    image: "/images/lfsim.png",
    demoUrl: "https://lfsim.lovable.app",
  },
];
