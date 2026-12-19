import type { Equipment } from "../types";
import "./EquipmentRow.css";

// CP2: รับ onBorrow, onReturn, onRemove แล้วส่ง id ให้ callback ที่เกี่ยวข้อง
interface RowProps {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentRow({ item, onBorrow, onReturn, onRemove }: RowProps) {
  const isAvailable = item.status === "available";
  const status = isAvailable ? "ว่าง" : `${item.borrowedBy ?? "ถูก"}ยืม`;

  return (
    <li className={isAvailable ? "row free" : "row busy"}>
      <span>{item.name} · {status}</span>
      <button
        type="button"
        onClick={() => (isAvailable ? onBorrow(item.id) : onReturn(item.id))}
      >
        {isAvailable ? "ยืม" : "คืน"}
      </button>
      <button type="button" onClick={() => onRemove(item.id)}>ลบ</button>
    </li>
  );
}
