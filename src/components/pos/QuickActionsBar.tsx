import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { usePOS } from "@/context/POSContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  FileText, 
  BarChart3, 
  LogOut, 
  User,
  Clock,
  Menu
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatCurrency } from "@/data/mock-data";

interface QuickActionsBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onViewHeldOrders: () => void;
  onViewShiftSummary: () => void;
}

export function QuickActionsBar({
  searchQuery,
  onSearchChange,
  onViewHeldOrders,
  onViewShiftSummary,
}: QuickActionsBarProps) {
  const { user, shift, logout } = useAuth();
  const { heldOrders } = usePOS();

  return (
    <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#1A1D29]/50 backdrop-blur-xl border-b border-white/10">
      {/* Left Section - Logo & Search */}
      <div className="flex items-center gap-4 flex-1">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D9C0] to-[#00a896] flex items-center justify-center shadow-lg shadow-[#00D9C0]/20">
            <span className="text-lg font-bold text-[#1A1D29] font-['Space_Grotesk']">P</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-white font-['Space_Grotesk']">POS Kasir</h1>
            <p className="text-xs text-gray-400 font-['Manrope']">
              {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-11 h-11 bg-white/5 border-white/10 text-white placeholder:text-gray-500 rounded-xl font-['Manrope'] focus:border-[#00D9C0] focus:ring-[#00D9C0]/20"
          />
        </div>
      </div>

      {/* Right Section - Actions */}
      <div className="flex items-center gap-2">
        {/* Held Orders Button */}
        <Button
          variant="outline"
          onClick={onViewHeldOrders}
          className="relative h-11 bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl font-['Manrope'] transition-all px-4"
        >
          <FileText className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Held</span>
          {heldOrders.length > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-[#FFB84D] text-[#1A1D29] text-xs font-bold rounded-full flex items-center justify-center"
            >
              {heldOrders.length}
            </motion.span>
          )}
        </Button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="h-11 bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl font-['Manrope'] transition-all gap-2"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
              ) : (
                <User className="w-4 h-4" />
              )}
              <span className="hidden sm:inline max-w-[100px] truncate">{user?.name}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-64 bg-[#1A1D29] border-white/10 text-white p-2"
          >
            {/* User Info */}
            <div className="px-3 py-2 mb-2">
              <div className="flex items-center gap-3">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#00D9C0]/20 flex items-center justify-center">
                    <User className="w-5 h-5 text-[#00D9C0]" />
                  </div>
                )}
                <div>
                  <p className="font-['Space_Grotesk'] font-medium">{user?.name}</p>
                  <p className="text-xs text-gray-400 font-['Manrope'] capitalize">{user?.role}</p>
                </div>
              </div>
            </div>

            {/* Shift Info */}
            {shift && (
              <div className="px-3 py-2 mb-2 bg-white/5 rounded-lg">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                  <Clock className="w-3 h-3" />
                  <span className="font-['Manrope']">Active Shift</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-['Manrope']">Sales</span>
                  <span className="text-[#00D9C0] font-['JetBrains_Mono']">
                    {formatCurrency(shift.totalSales)}
                  </span>
                </div>
              </div>
            )}

            <DropdownMenuSeparator className="bg-white/10" />

            <DropdownMenuItem
              onClick={onViewShiftSummary}
              className="px-3 py-2 text-white hover:bg-white/10 rounded-lg cursor-pointer font-['Manrope']"
            >
              <BarChart3 className="w-4 h-4 mr-3 text-gray-400" />
              Shift Summary
            </DropdownMenuItem>

            <DropdownMenuSeparator className="bg-white/10" />

            <DropdownMenuItem
              onClick={logout}
              className="px-3 py-2 text-[#FF5252] hover:bg-[#FF5252]/10 rounded-lg cursor-pointer font-['Manrope']"
            >
              <LogOut className="w-4 h-4 mr-3" />
              End Shift & Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
