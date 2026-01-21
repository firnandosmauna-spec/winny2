import { useAuth } from "@/context/AuthContext";
import { formatCurrency } from "@/data/mock-data";
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { 
  Clock, 
  DollarSign, 
  TrendingUp, 
  Receipt, 
  Calendar,
  LogOut
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";

interface ShiftSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShiftSummaryModal({ isOpen, onClose }: ShiftSummaryModalProps) {
  const { user, shift, logout } = useAuth();

  if (!shift) return null;

  const shiftDuration = formatDistanceToNow(new Date(shift.startTime));

  const handleEndShift = () => {
    logout();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] bg-[#1A1D29] border-white/10 text-white p-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#00D9C0]/5 via-transparent to-[#FFB84D]/5" />
        
        <div className="relative">
          <DialogHeader className="p-6 border-b border-white/10">
            <DialogTitle className="text-xl font-['Space_Grotesk'] text-white flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-[#00D9C0]" />
              Shift Summary
            </DialogTitle>
          </DialogHeader>

          <div className="p-6">
            {/* User Info */}
            <div className="flex items-center gap-4 mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#00D9C0]/20 flex items-center justify-center">
                  <span className="text-xl font-bold text-[#00D9C0]">
                    {user?.name?.charAt(0)}
                  </span>
                </div>
              )}
              <div>
                <p className="font-['Space_Grotesk'] font-semibold text-lg">{user?.name}</p>
                <p className="text-gray-400 text-sm font-['Manrope'] capitalize">{user?.role}</p>
              </div>
            </div>

            {/* Shift Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Shift Duration */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="font-['Manrope']">Duration</span>
                </div>
                <p className="text-xl font-bold font-['Space_Grotesk'] text-white">
                  {shiftDuration}
                </p>
              </div>

              {/* Transactions */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                  <Receipt className="w-4 h-4" />
                  <span className="font-['Manrope']">Transactions</span>
                </div>
                <p className="text-xl font-bold font-['Space_Grotesk'] text-white">
                  {shift.totalTransactions}
                </p>
              </div>

              {/* Starting Cash */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                  <DollarSign className="w-4 h-4" />
                  <span className="font-['Manrope']">Starting Cash</span>
                </div>
                <p className="text-xl font-bold font-['JetBrains_Mono'] text-white">
                  {formatCurrency(shift.startingCash)}
                </p>
              </div>

              {/* Total Sales */}
              <div className="bg-[#00D9C0]/10 rounded-xl p-4 border border-[#00D9C0]/30">
                <div className="flex items-center gap-2 text-[#00D9C0] text-sm mb-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-['Manrope']">Total Sales</span>
                </div>
                <p className="text-xl font-bold font-['JetBrains_Mono'] text-[#00D9C0]">
                  {formatCurrency(shift.totalSales)}
                </p>
              </div>
            </div>

            {/* Shift Time Details */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-6">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                <Calendar className="w-4 h-4" />
                <span className="font-['Manrope']">Shift Details</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-['Manrope']">Started</span>
                  <span className="text-white font-['JetBrains_Mono']">
                    {format(new Date(shift.startTime), "MMM dd, yyyy HH:mm")}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-['Manrope']">Expected Cash</span>
                  <span className="text-white font-['JetBrains_Mono']">
                    {formatCurrency(shift.startingCash + shift.totalSales)}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="w-full h-12 bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl font-['Manrope']"
              >
                Continue Working
              </Button>
              <Button
                onClick={handleEndShift}
                variant="outline"
                className="w-full h-12 bg-[#FF5252]/10 border-[#FF5252]/30 text-[#FF5252] hover:bg-[#FF5252]/20 rounded-xl font-['Manrope'] flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                End Shift & Logout
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
