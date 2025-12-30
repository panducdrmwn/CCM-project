import { useRef, useState, type ChangeEvent } from "react";
import Input from "./Input";

type datePickerProps ={
    element: { name: string; type: string; dateFormat?: string }
}
export default function Datepicker({ element }: datePickerProps) {
    const [selctedDate, setSelectedDate] = useState<string>("");

    const dateRef = useRef<HTMLInputElement>(null);

    const openPicker = () => {
        if (dateRef.current) {
           if (typeof dateRef.current.showPicker === 'function') {
            dateRef.current.showPicker();
        } else {
            dateRef.current.focus();
        }
    };
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSelectedDate(e.target.value);
    }

    const formatDateForDisplay = (dateString:string) => {
        if (!dateString) return '';
        // Input value is in YYYY-MM-DD format
        const [year, month, day] = dateString.split('-');
        if (element.dateFormat === "mm/dd/yyyy") {
        return `${month}/${day}/${year}`;
        } else {
        return `${day}/${month}/${year}`;
        }
      };
    

  return (
    
    <>
    <Input
    type="text"
    placeholder={element.dateFormat}
    value={formatDateForDisplay(selctedDate)}
    onClick={openPicker}
    readOnly
    className="border border-gray-200 rounded-lg w-full py-1 px-3 text-black"
    />

    <Input
    type="date"
    ref={dateRef}
    onChange={handleChange}
    className="hidden"
    />

    </>
  )
}
