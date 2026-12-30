import {
  BarChart2,
  BookOpenCheck,
  Boxes,
  FunctionSquare,
  Globe2,
  Grid3x3,
  Landmark,
  Megaphone,
  MessageSquare,
  ReceiptText,
  Scale,
  Table2,
  TrendingUp,
  Users
} from 'lucide-react';
import { SubjectIconName } from '../types';

const ICONS = {
  BookOpenCheck,
  TrendingUp,
  Globe2,
  FunctionSquare,
  Grid3x3,
  BarChart2,
  Users,
  Megaphone,
  ReceiptText,
  Landmark,
  Boxes,
  Scale,
  MessageSquare,
  Table2
};

interface SubjectIconProps {
  name: SubjectIconName;
  className?: string;
}

export function SubjectIcon({ name, className = 'h-5 w-5' }: SubjectIconProps) {
  const Icon = ICONS[name] ?? BookOpenCheck;
  return <Icon className={className} strokeWidth={2} />;
}
