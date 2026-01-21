import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Delete, Check, X } from "lucide-react";

interface NumericKeypadProps {
  value: string;
  onChange: (value: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export function NumericKeypad({ value, onChange, onConfirm, onCancel }: NumericKeypadProps) {
  const handleInput = (digit: string) => {
    if (digit === "." && value.includes(".")) return;
    onChange(value + digit);
  };

  const handleDelete = () => {
    onChange(value.slice(0, -1));
  };

  const handleClear = () => {
    onChange("");
  };

  const buttons = [
    "7", "8", "9",
    "4", "5", "6",
    "1", "2", "3",
    ".", "0", "delete",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1A1D29]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4"
    >
      {/* Display */}
      <div className="mb-4 p-4 bg-white/5 rounded-xl border border-white/10">
        <input
          type="text"
          value={value || "0"}
          readOnly
          className="w-full bg-transparent text-white text-right text-3xl font-['JetBrains_Mono'] font-bold focus:outline-none"
        />
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {buttons.map((btn, index) => {
          if (btn === "delete") {
            return (
              <Button
                key={btn}
                variant="ghost"
                onClick={handleDelete}
                onDoubleClick={handleClear}
                className="h-14 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all active:scale-95"
              >
                <Delete className="w-5 h-5" />
              </Button>
            );
          }
          return (
            <motion.div
              key={btn}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
            >
              <Button
                variant="ghost"
                onClick={() => handleInput(btn)}
                className="w-full h-14 text-xl font-semibold text-white hover:bg-white/10 rounded-xl font-['JetBrains_Mono'] transition-all active:scale-95 active:bg-[#00D9C0]/20"
              >
                {btn}
              </Button>
            </motion.div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <Button
          variant="outline"
          onClick={onCancel}
          className="h-12 bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl font-['Manrope'] transition-all flex items-center gap-2"
        >
          <X className="w-4 h-4" />
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          className="h-12 bg-gradient-to-r from-[#00D9C0] to-[#00a896] text-[#1A1D29] font-semibold rounded-xl font-['Manrope'] shadow-lg shadow-[#00D9C0]/30 transition-all active:scale-[0.98] flex items-center gap-2"
        >
          <Check className="w-4 h-4" />
          Confirm
        </Button>
      </div>
    </motion.div>
  );
}
