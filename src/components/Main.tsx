import { useState, useEffect } from "react";
import Foldable from "./molecules/Foldable";
import Modal from "./molecules/Modal";
import Button from "./atoms/Button";
import Typography from "./atoms/Typography";
import type { FormValues } from "./molecules/Form";

type FieldElement = {
  name: string;
  type: string;
};

export type SavedForm = {
  title: string;
  elements: FieldElement[];
};

const getInitialForms = (): SavedForm[] => {
  try {
    const stored = localStorage.getItem("forms");
    if (stored) {
      return JSON.parse(stored) as SavedForm[];
    }
  } catch (e) {
    console.error("Failed to load forms from localStorage", e);
  }
  return [];
};

export default function Main() {
  const [showModal, setShowModal] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [forms, setForms] = useState<SavedForm[]>(getInitialForms());
  const [updateID, setUpdateID] = useState<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem("forms", JSON.stringify(forms));
    } catch (e) {
      console.error("Failed to save forms to localStorage", e);
    }
  }, [forms]);

  const handleUpdateForm = (id: number) => {
    setShowModal(true);
    setUpdateID(id);
  };

  const handleAddForm = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setUpdateID(null);
  };

  const handleSubmitForm = (data: FormValues) => {
    const newForm: SavedForm = {
      title: data.title,
      elements: data.elements,
    };
    setForms((prev) => [...prev, newForm]);
  };

  const handleSubmitUpdateForm = (index: number | null, updatedData: FormValues) => {
    if (index === null) return;

    setForms((prevForms) =>
      prevForms.map((form, idx) =>
        idx === index
          ? {
              ...form,
              elements: [...form.elements, ...(updatedData.elements || [])],
            }
          : form
      )
    );
  };

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="bg-gray-200 rounded-lg p-4 text-black  w-full h-full">
        <div className="flex justify-between items-center flex-row border-b border-gray-300 pb-4">
          <Typography variant="h6">Saved Form</Typography>
          <Button
            variant="outlined"
            onClick={handleAddForm}
            className="cursor-pointer border-2 border-blue-500 py-1 px-2 rounded-lg text-blue-500"
          >
            <Typography variant="h6">+ Create Form</Typography>
          </Button>
        </div>

        {forms.map((form, index) => (
          <Foldable
            openModal={handleUpdateForm}
            id={index}
            key={index}
            title={form.title}
            elements={form.elements}
            isOpen={openIndex === index}
            onClick={() => toggleAccordion(index)}
          />
        ))}
      </div>

      <Modal
        onUpdateForm={handleSubmitUpdateForm}
        forms={forms}
        updateID={updateID}
        isOpen={showModal}
        onClose={handleCloseModal}
        onSubmitForm={handleSubmitForm}
        existingTitles={forms.map((form) => form.title)}
      />
    </>
  );
}
