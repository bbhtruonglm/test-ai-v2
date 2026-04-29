import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { Campaign } from '../types';

interface AppSidebarProps {
  activeCampaign: string;
  campaigns: Campaign[];
  onCreateCampaign: () => void;
  onSelectCampaign: (campaignId: string) => void;
}

export function AppSidebar({ activeCampaign, campaigns, onCreateCampaign, onSelectCampaign }: AppSidebarProps) {
  return (
    <aside className="w-64 border-r border-slate-200 bg-white flex flex-col shrink-0">
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center justify-between mb-3 text-xs font-bold text-slate-400 uppercase tracking-widest">
          Campaign đang hoạt động
          <button
            type="button"
            onClick={onCreateCampaign}
            className="inline-flex h-5 w-5 items-center justify-center rounded text-blue-600 transition-colors hover:bg-blue-50"
            aria-label="Thêm campaign"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-3">
          {campaigns.map((campaign) => (
            <button
              key={campaign.id}
              onClick={() => onSelectCampaign(campaign.id)}
              className={`w-full text-left p-3 rounded-xl border transition-all ${
                activeCampaign === campaign.id
                  ? 'border-blue-200 bg-blue-50/50 shadow-sm'
                  : 'border-transparent hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1 text-slate-800">
                <span
                  className={`text-sm font-bold ${
                    activeCampaign === campaign.id ? 'text-blue-700' : 'text-slate-700'
                  }`}
                >
                  {campaign.name}
                </span>
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    campaign.status === 'ACTIVE' ? 'bg-blue-600' : 'bg-slate-300'
                  }`}
                />
              </div>
              <p className="text-xs text-slate-500 line-clamp-1 mb-2 font-medium">
                {campaign.description}
              </p>
              {campaign.progress > 0 && (
                <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${campaign.progress}%` }}
                    className="h-full bg-blue-500"
                  />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
