import { Play, Square } from 'lucide-react';

export default function ClockButton({ isActive, isCompleted, isLoading, onClick }) {
  if (isCompleted) {
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="w-48 h-48 rounded-full bg-green-100 border-4 border-green-400 flex items-center justify-center">
          <div className="text-center">
            <p className="text-green-600 font-bold text-lg">Tugadi ✓</p>
            <p className="text-green-500 text-sm mt-1">Bugun ish yakunlandi</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className={`
        w-48 h-48 rounded-full flex flex-col items-center justify-center gap-3
        transition-all duration-300 shadow-xl active:scale-95
        disabled:opacity-60 disabled:cursor-not-allowed
        ${isActive
          ? 'bg-red-500 hover:bg-red-600 border-4 border-red-300'
          : 'bg-primary-700 hover:bg-primary-800 border-4 border-primary-400'
        }
      `}
    >
      {isLoading ? (
        <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin" />
      ) : isActive ? (
        <>
          <Square size={40} className="text-white fill-white" />
          <span className="text-white font-bold text-xl">Ish tugadi</span>
        </>
      ) : (
        <>
          <Play size={40} className="text-white fill-white ml-1" />
          <span className="text-white font-bold text-xl">Ish boshlash</span>
        </>
      )}
    </button>
  );
}
