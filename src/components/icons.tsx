import {
  ShieldCheck, FlaskConical, GraduationCap, Users, Layers, Thermometer,
  Warehouse, Leaf, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  shield: ShieldCheck, flask: FlaskConical, grad: GraduationCap, users: Users,
  layers: Layers, thermo: Thermometer, warehouse: Warehouse, leaf: Leaf,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? ShieldCheck;
  return <C className={className} aria-hidden />;
}
