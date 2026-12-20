import {
  BookOpen,
  Diamond,
  Layers,
  Palette,
  Scissors,
  Share2,
  Smartphone,
  Sparkles,
  Volume2,
} from 'lucide-react'
import { FaCss3Alt, FaGitAlt, FaHtml5, FaJs, FaReact } from 'react-icons/fa'

export const webSkills = [
  { label: 'HTML', icon: FaHtml5 },
  { label: 'CSS', icon: FaCss3Alt },
  { label: 'JavaScript', icon: FaJs },
  { label: 'React', icon: FaReact },
  { label: 'Responsive Web Design', icon: Smartphone },
  { label: 'Git and GitHub', icon: FaGitAlt },
]

export const videoSkills = [
  { label: 'Video Cutting and Sequencing', icon: Scissors },
  { label: 'Color Correction and Grading', icon: Palette },
  { label: 'Sound Design', icon: Volume2 },
  { label: 'Motion Graphics', icon: Sparkles },
  { label: 'Keyframing', icon: Diamond },
  { label: 'Masking and Transitions', icon: Layers },
  { label: 'Social Media Video Editing', icon: Share2 },
  { label: 'Visual Storytelling', icon: BookOpen },
]

// CUSTOMIZE: list ONLY the programs you actually use. Anything you add here is
// shown in the Skills section; empty lists show nothing.
//   Example:  { label: 'Premiere Pro', icon: SiAdobepremierepro }
// Brand icons come from 'react-icons/si' (check the name exists before using it).
export const software = {
  web: [],
  video: [],
}
