import { profile } from "./profile";

type Experiment = {
  name: string;
  area: string;
  description: string;
  stack: string;
  links?: { label: string; href: string }[];
  note?: string;
};

export const experiments: Experiment[] = [
  {
    name: "x86 bootloader experiments",
    area: "Boot process",
    description: "Small real-mode boot sectors for keyboard input, text output, and reading a disk sector through BIOS services. The menu assumes its examples have been loaded at fixed addresses.",
    stack: "x86 assembly / NASM / QEMU",
    note: "Costum-Assembly-Bootloader · private repository",
  },
  {
    name: "Rust command-line experiments",
    area: "Developer tooling",
    description: "A Rust sandbox organized into feature modules. One timer module reads a duration from standard input, validates it, and reports when the wait ends.",
    stack: "Rust",
    note: "CLI-command-tools-rust · private repository",
  },
  {
    name: "PureEntities & PureEntitiesX",
    area: "Plugin forks",
    description: "Forks of PocketMine-MP plugins for Minecraft Bedrock entities. PureEntities includes A* pathfinding code. PureEntitiesX includes commands for summoning mobs and removing entities.",
    stack: "PHP / PocketMine-MP",
    links: [
      { label: "PureEntities", href: `${profile.github}/PureEntities` },
      { label: "PureEntitiesX", href: `${profile.github}/PureEntitiesX` },
    ],
  },
];
