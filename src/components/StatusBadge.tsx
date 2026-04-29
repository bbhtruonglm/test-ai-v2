import { Activity, CheckCircle2, Clock, Info, XCircle } from 'lucide-react';
import { Status } from '../types';

const getStatusColor = (status: Status) => {
  switch (status) {
    case 'PASSED':
    case 'APPROVED':
      return 'bg-green-100 text-green-700 border-green-200';
    case 'FAILED':
    case 'REJECTED':
      return 'bg-red-100 text-red-700 border-red-200';
    case 'TESTING':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'PENDING':
      return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'IDLE':
      return 'bg-gray-100 text-gray-700 border-gray-200';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

const getStatusIcon = (status: Status) => {
  switch (status) {
    case 'PASSED':
    case 'APPROVED':
      return <CheckCircle2 className="w-4 h-4 text-green-500" />;
    case 'FAILED':
    case 'REJECTED':
      return <XCircle className="w-4 h-4 text-red-500" />;
    case 'TESTING':
      return <Activity className="w-4 h-4 text-blue-500 animate-pulse" />;
    case 'PENDING':
      return <Clock className="w-4 h-4 text-amber-500" />;
    case 'IDLE':
      return <Info className="w-4 h-4 text-gray-400" />;
    default:
      return null;
  }
};

const getStatusText = (status: Status) => {
  switch (status) {
    case 'PASSED': return 'THÀNH CÔNG';
    case 'APPROVED': return 'PHÊ DUYỆT';
    case 'FAILED': return 'THẤT BẠI';
    case 'REJECTED': return 'TỪ CHỐI';
    case 'TESTING': return 'ĐANG CHẠY';
    case 'PENDING': return 'CHỜ XỬ LÝ';
    case 'IDLE': return 'CHƯA CHẠY';
    default: return status;
  }
};

interface StatusBadgeProps {
  status: Status;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-bold border ${getStatusColor(
        status,
      )}`}
    >
      {getStatusIcon(status)}
      {getStatusText(status)}
    </div>
  );
}
