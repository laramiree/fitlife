import { ProtocolDetail } from "../../services/drinkService";
import Icon from "../ui/Icon";

type Props = {
  protocol: ProtocolDetail;
};

function ProtocolCard({ protocol }: Props) {
  return (
    <div className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm flex flex-col gap-space-sm">
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
        <Icon name={protocol.icon} />
      </div>

      <h4 className="font-headline-sm text-headline-sm font-bold text-on-surface">
        {protocol.title}
      </h4>

      <p className="font-body-sm text-body-sm text-secondary leading-relaxed">
        {protocol.description}
      </p>

      <div className="mt-auto pt-space-sm text-primary font-label-md text-label-md flex items-center gap-1">
        <Icon name="check" className="text-[16px]" />
        {protocol.note}
      </div>
    </div>
  );
}

export default ProtocolCard;
