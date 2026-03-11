interface SectionHeaderProps {
  icon: string;
  title: string;
  iconColor: string;
}

export default function SectionHeader({ icon, title, iconColor }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className={`material-symbols-outlined ${iconColor} text-3xl`} style={{ fontVariationSettings: "'wght' 700" }}>
        {icon}
      </span>
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
    </div>
  );
}
