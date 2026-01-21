import { motion } from "framer-motion";
import { categories } from "@/data/mock-data";
import { 
  Grid3X3, 
  Coffee, 
  Leaf, 
  UtensilsCrossed, 
  Cake, 
  GlassWater 
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Grid3X3: <Grid3X3 className="w-4 h-4" />,
  Coffee: <Coffee className="w-4 h-4" />,
  Leaf: <Leaf className="w-4 h-4" />,
  UtensilsCrossed: <UtensilsCrossed className="w-4 h-4" />,
  Cake: <Cake className="w-4 h-4" />,
  GlassWater: <GlassWater className="w-4 h-4" />,
};

export function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category, index) => {
        const isSelected = selectedCategory === category.id;
        return (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelectCategory(category.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition-all duration-200 font-['Manrope'] text-sm font-medium",
              isSelected
                ? "bg-[#00D9C0] text-[#1A1D29] shadow-lg shadow-[#00D9C0]/30"
                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
            )}
          >
            {category.icon && iconMap[category.icon]}
            <span>{category.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
