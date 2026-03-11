import MetricLineChart from '@/app/ecobase/water/dashboard/components/MetricLineChart';
import { MonthlySumData } from '@/app/ecobase/water/dashboard/utils/types';

interface MetricChartsGridProps {
  data: MonthlySumData[];
  onPointClick?: (year: number, month: number, metricKey: keyof MonthlySumData, metricTitle: string, unit: string, strokeColor: string) => void;
}

export default function MetricChartsGrid({ data, onPointClick }: MetricChartsGridProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {([
        { metricKey: 'electricity_usage_sum', title: 'การใช้ไฟฟ้า', unit: 'kWh', color: 'text-amber-500', icon: 'bolt', strokeColor: '#f59e0b', fillColor: '#fef3c7' },
        { metricKey: 'water_usage_sum', title: 'การใช้น้ำ', unit: 'm³', color: 'text-emerald-500', icon: 'water_drop', strokeColor: '#10b981', fillColor: '#d1fae5' },
        { metricKey: 'wastewater_inflow_sum', title: 'ปริมาณน้ำเสียเข้า', unit: 'm³', color: 'text-teal-500', icon: 'opacity', strokeColor: '#14b8a6', fillColor: '#ccfbf1' },
        { metricKey: 'wastewater_outflow_sum', title: 'ปริมาณน้ำเสียออก', unit: 'm³', color: 'text-cyan-500', icon: 'water', strokeColor: '#06b6d4', fillColor: '#cffafe' },
        { metricKey: 'chemical_usage_sum', title: 'การใช้สารเคมี', unit: 'kg', color: 'text-violet-500', icon: 'science', strokeColor: '#8b5cf6', fillColor: '#ede9fe' },
        { metricKey: 'sludge_removal_sum', title: 'การกำจัดกากตะกอน', unit: 'kg', color: 'text-orange-500', icon: 'delete_sweep', strokeColor: '#f97316', fillColor: '#ffedd5' },
      ] as const).map(cfg => (
        <MetricLineChart
          key={cfg.metricKey}
          data={data}
          metricKey={cfg.metricKey}
          title={cfg.title}
          unit={cfg.unit}
          color={cfg.color}
          icon={cfg.icon}
          strokeColor={cfg.strokeColor}
          fillColor={cfg.fillColor}
          onPointClick={(year, month) => onPointClick?.(year, month, cfg.metricKey, cfg.title, cfg.unit, cfg.strokeColor)}
        />
      ))}
    </div>
  );
}
