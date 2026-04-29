import {
  ChevronLeft,
  Play,
} from 'lucide-react';
import { header } from 'motion/react-client';
import { ReactNode } from 'react';

interface AppHeaderProps {
  isRunning: boolean;
  onBack?: () => void;
  onRunTest: () => void;
  rightContent?: ReactNode;
  showRunActions?: boolean;
}

export function AppHeader({
  isRunning,
  onBack,
  onRunTest,
  rightContent,
  showRunActions = true,
}: AppHeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 gap-8">
      <div className="flex items-center gap-4 shrink-0 min-w-0">

        {onBack && (
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
          >
            <ChevronLeft className="w-4 h-4" />
            Quay lại
          </button>
        )}
      </div>

      {rightContent ? (
        <div className="ml-auto min-w-0">{rightContent}</div>
      ) : showRunActions ? (
        <div className="flex items-center gap-3 ml-auto">
          <div className="flex items-center gap-2 mr-2">
            <button
              onClick={onRunTest}
              disabled={isRunning}
              className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg text-sm font-bold transition-all shadow-md active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Chạy
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
