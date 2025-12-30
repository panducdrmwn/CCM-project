import type { SavedForm } from "../Main";
import Form from "./Form";
import type { FormValues } from "./Form";

interface FormModalProps {
  forms: SavedForm[];
  isOpen: boolean;
  onClose: () => void;
  onSubmitForm: (data: FormValues) => void;
  onUpdateForm: (index: number | null, updatedData: FormValues) => void;
  existingTitles?: string[];
  updateID: number | null;
}

export default function Modal({
  onUpdateForm,
  forms,
  updateID,
  isOpen,
  onClose,
  onSubmitForm,
  existingTitles = [],
}: FormModalProps) {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-10 overflow-y-auto">
        <div
          className="fixed inset-0 w-full h-full bg-black opacity-40"
          onClick={onClose}
        ></div>
        <div className="flex items-center min-h-screen px-4 py-8">
          <div className="relative w-full max-w-lg px-4 py-5 mx-auto bg-white rounded-md shadow-lg">
            <Form
              onUpdateForm={onUpdateForm}
              forms={forms}
              updateID={updateID}
              isOpen={isOpen}
              onClose={onClose}
              onSubmitForm={onSubmitForm}
              existingTitles={existingTitles}
            />
          </div>
        </div>
      </div>
    </>
  );
}
