"use client";

import {
  Activity,
  AlertCircle,
  Apple,
  Baby,
  Bone,
  Brain,
  ClipboardList,
  Clock,
  Droplets,
  Flower2,
  HeartPulse,
  Layers,
  Leaf,
  RefreshCw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Stethoscope,
  Sun,
  Thermometer,
  Wind,
} from "lucide-react";

const ICON_MAP = {
  Activity,
  AlertCircle,
  Apple,
  Baby,
  Bone,
  Brain,
  ClipboardList,
  Clock,
  Droplets,
  Flower2,
  HeartPulse,
  Layers,
  Leaf,
  RefreshCw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Stethoscope,
  Sun,
  Thermometer,
  Wind,
} as const;

export function ClinicIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] || Stethoscope;
  return <Icon className={className} aria-hidden="true" />;
}
