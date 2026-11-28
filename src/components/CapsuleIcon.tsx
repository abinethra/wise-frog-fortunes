import React from 'react';
import {
  Bell,
  Bird,
  BookOpen,
  CloudRain,
  Coffee,
  Compass,
  Crown,
  Droplets,
  Feather,
  Flame,
  Flower2,
  Footprints,
  Gem,
  Gift,
  Glasses,
  Heart,
  KeyRound,
  Leaf,
  Moon,
  Music,
  PenTool,
  Shell,
  Smile,
  Sprout,
  Star,
  Sun,
  Umbrella,
  Wind,
} from 'lucide-react';
import type { CapsuleIconName } from '../data/frogCapsules';

interface CapsuleIconProps {
  name: CapsuleIconName;
  className?: string;
}

const ICON_MAP: Record<CapsuleIconName, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  moon: Moon,
  star: Star,
  sun: Sun,
  'cloud-rain': CloudRain,
  feather: Feather,
  compass: Compass,
  leaf: Leaf,
  coffee: Coffee,
  heart: Heart,
  flower: Flower2,
  book: BookOpen,
  footprints: Footprints,
  music: Music,
  droplets: Droplets,
  shell: Shell,
  smile: Smile,
  crown: Crown,
  key: KeyRound,
  flame: Flame,
  sprout: Sprout,
  wind: Wind,
  bell: Bell,
  bird: Bird,
  glasses: Glasses,
  umbrella: Umbrella,
  pen: PenTool,
  gem: Gem,
  gift: Gift,
};

export const CapsuleIcon: React.FC<CapsuleIconProps> = ({
  name,
  className = 'w-6 h-6 text-[#473226]',
}) => {
  const IconComponent = ICON_MAP[name] ?? Star;
  return <IconComponent className={className} strokeWidth={2} aria-hidden="true" />;
};
