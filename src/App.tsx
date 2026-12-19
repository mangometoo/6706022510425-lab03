import { useState } from "react";
import {
  addItem,
  borrowItem,
  listAvailable,
  removeItem,
  returnItem,
} from "./domain/borrowRules";
import { loadItems, saveItems } from "./data/store";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";
import { useDocumentTitle } from "./hooks/useDocumentTitle";
import type { Equipment } from "./types";

// CP2 ยืม คืน ลบ
//   - เปลี่ยน items เป็น useState<Equipment[]>(loadItems)
//   - เขียน handleBorrow, handleReturn, handleRemove
//     แต่ละตัว: เรียกกฎจาก borrowRules.ts ได้ array ใหม่ → setItems → saveItems
//   - ส่งฟังก์ชันลงไปทาง props: onBorrow, onReturn, onRemove
//
// CP3 ฟอร์มและข้อความ error
//   - เพิ่ม state message แล้วแสดงด้วย <p role="alert"> เมื่อมีข้อความ
//   - เขียน handleAdd ส่งให้ <AddForm> คืน true เมื่อเพิ่มสำเร็จ
//   - ครอบด้วย try/catch คำนวณค่าใหม่ให้เสร็จก่อน แล้วค่อย set
//
// CP4 ชื่อแท็บ และซ่อนฟอร์ม
//   1. useEffect ตั้ง document.title เป็น "ว่าง 2 ชิ้น" ตามจำนวนที่ว่าง
//   2. เพิ่ม state open (เริ่มที่ true) กับปุ่ม "ซ่อนฟอร์ม" / "เปิดฟอร์ม"
//      แล้วแสดงฟอร์มด้วย {open && <AddForm ... />}
//   3. หลังเรียนช่วง F: ย้าย useEffect จากข้อ 1 ไปไว้ที่ src/hooks/useDocumentTitle.ts

const USER_ID = "ก้อง";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);
  const availableCount = listAvailable(items).length;
  useDocumentTitle(`ว่าง ${availableCount} ชิ้น`);

  function handleBorrow(id: number) {
    let next: Equipment[];
    try {
      next = borrowItem(items, id, USER_ID);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
      return;
    }
    setItems(next);
    saveItems(next);
    setMessage("");
  }

  function handleReturn(id: number) {
    let next: Equipment[];
    try {
      next = returnItem(items, id);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
      return;
    }
    setItems(next);
    saveItems(next);
    setMessage("");
  }

  function handleRemove(id: number) {
    const next = removeItem(items, id);
    setItems(next);
    saveItems(next);
    setMessage("");
  }

  function handleAdd(name: string): boolean {
    let next: Equipment[];
    try {
      next = addItem(items, name);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เกิดข้อผิดพลาด");
      return false;
    }
    setItems(next);
    saveItems(next);
    setMessage("");
    return true;
  }

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <button type="button" onClick={() => setOpen((isOpen) => !isOpen)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>
      {open && <AddForm onAdd={handleAdd} />}
      {message && <p role="alert">{message}</p>}
      <p>มีอุปกรณ์ {items.length} รายการ · ว่าง {availableCount}</p>
      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}
