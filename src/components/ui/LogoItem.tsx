import { LogoItem as LogoItemType } from "../../types";

const LogoItem: React.FC<LogoItemType> = ({ icon: Icon, label }) => (
  <div className="flex items-center gap-2 text-xl sm:text-2xl md:text-3xl lg:text-4xl">
    <Icon />
    <span>{label}</span>
  </div>
);

export default LogoItem;
