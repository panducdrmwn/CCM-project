import React, { useRef, useState } from "react";
import Button from "../atoms/Button";
import Input from "../atoms/Input";
import Typography from "../atoms/Typography";
import Datepicker from "../atoms/Datepicker";

interface FoldableProps {
  openModal: (id: number) => void;
  id: number;
  onClick: () => void;
  isOpen: boolean;
  title: React.ReactNode;
  elements: { name: string; type: string; dateFormat?: string }[];
}

export default function Foldable({
  openModal,
  id,
  isOpen,
  onClick,
  title,
  elements,
}: FoldableProps) {

  

  return (
    <div className="rounded-lg my-2 px-4 bg-white">
      <Button
        variant="custom"
        onClick={onClick}
        className="w-full flex justify-between items-center py-4 text-left focus:outline-none"
        aria-expanded={isOpen}
      >
        <Typography variant="h6">{title}</Typography>
        <svg
          className={`w-5 h-5 transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </Button>
      {isOpen && (
        <>
          <Button
            variant="outlined"
            className="mb-2"
            onClick={() => openModal(id)}
          >
            + Add Form Element
          </Button>
          {elements?.map(
            (element: { name: string; type: string; dateFormat?: string }, idx: number) => {
              

           

              return (
                <div className="pb-4 flex flex-col gap-2" key={idx}>
                  <Typography variant="lead">{element.name}</Typography>
                  {element.type === "textarea" ? (
                    <textarea
                      className="border border-gray-200 rounded-lg py-1 px-3"
                      placeholder={`Input ${element.type}`}
                    ></textarea>
                  ) : element.type === "date" ? (
                    <Datepicker element={element} />
                  ) : (
                    <Input
                      className="border border-gray-200 rounded-lg w-full py-1 px-3 text-black"
                      type={element.type}
                      placeholder={`${element.name}`}
                    />
                  )}
                </div>
              );
            }
          )}
        </>
      )}
    </div>
  );
}
