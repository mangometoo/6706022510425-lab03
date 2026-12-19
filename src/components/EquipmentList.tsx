import type { Equipment } from "../types";
import { EquipmentRow } from "./EquipmentRow";

// CP1: สร้างแถวด้วย map และ key={item.id}
// CP2: รับ onBorrow, onReturn, onRemove จาก App แล้วส่งต่อให้ EquipmentRow
interface ListProps {
  items: Equipment[];
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentList({ items, onBorrow, onReturn, onRemove }: ListProps) {
  return (
    <ul>
      {items.map((item) => (
        <EquipmentRow
          key={item.id}
          item={item}
          onBorrow={onBorrow}
          onReturn={onReturn}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}
