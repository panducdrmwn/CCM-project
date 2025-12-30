import {
  useForm,
  useFieldArray,
  useWatch,
  type SubmitHandler,
} from "react-hook-form";
import Button from "../atoms/Button";
import Typography from "../atoms/Typography";
import Input from "../atoms/Input";
import type { SavedForm } from "../Main";

export type FieldElement = {
  name: string;
  type: string;
  dateFormat?: string;
};

export type FormValues = {
  title: string;
  elements: FieldElement[];
};

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitForm: (data: FormValues) => void;
  onUpdateForm: (index: number | null, updatedData: FormValues) => void;
  existingTitles?: string[];
  updateID: number | null;
  forms: SavedForm[];
}

export default function Form({
  onUpdateForm,
  updateID,
  onClose,
  onSubmitForm,
  existingTitles = [],
}: FormModalProps) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: "",
      elements: [{ name: "", type: "", dateFormat: "" }],
    },
  });

  const watchElements = useWatch({
    control,
    name: "elements",
  });

  const validateTitle = (value: string) => {
    if (!value) return "Form name is required";
    if (existingTitles.includes(value)) return "Form name already exists";
    return true;
  };

  const { fields, append } = useFieldArray({
    control,
    name: "elements",
  });

  const handleAddElement = () => {
    append({ name: "", type: "", dateFormat: "" });
  };

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onSubmitForm(data);
    onClose();
    reset({
      title: "",
      elements: [{ name: "", type: "", dateFormat: "" }],
    });
  };

  const onUpdate: SubmitHandler<FormValues> = (updatedData) => {
    onUpdateForm(updateID, updatedData);
    onClose();
    reset({
      title: "",
      elements: [{ name: "", type: "", dateFormat: "" }],
    });
  };

  return (
    <>
      <form
        onSubmit={
          updateID === null ? handleSubmit(onSubmit) : handleSubmit(onUpdate)
        }
        className="flex flex-col gap-4"
      >
        <div className="flex justify-between items-center flex-row w-full border-b">
          {updateID === null ? (
            <Typography variant="h6" className="text-black">
              New Form
            </Typography>
          ) : (
            <Typography variant="h6" className="text-black">
              {existingTitles[updateID]}
            </Typography>
          )}
          <Button
            type="button"
            variant="outlined"
            onClick={handleAddElement}
            className="cursor-pointer border-2 border-blue-500 p-1 rounded-lg text-blue-500"
          >
            <Typography variant="lead">+ Add Element </Typography>
          </Button>
        </div>

        {updateID === null && (
          <div className="flex flex-col gap-2 py-2">
            <Typography variant="lead" className="text-black">
              Form Name
            </Typography>
            <Input
              {...register("title", { validate: validateTitle })}
              name="title"
              type="text"
              placeholder="Form Name"
              className="border border-gray-200 rounded-lg w-full py-1 px-3 text-black"
            />
            {errors.title && (
              <Typography variant="paragraph" className="text-red-500">
                {errors.title.message}
              </Typography>
            )}
          </div>
        )}

        {fields.map((field, index) => (
          <div key={field.id} className="border-b border-gray-300 pb-2">
            <div className="flex flex-col gap-2 py-2">
              <Typography variant="lead" className="text-black">
                Type
              </Typography>
              <select
                {...register(`elements.${index}.type`)}
                className="border border-gray-200 rounded-lg w-full py-1 px-3 text-black"
                defaultValue=""
              >
                <option value="" disabled hidden>
                  -Please Select-
                </option>
                <option value="text">Text Input</option>
                <option value="textarea">Text Area</option>
                <option value="date">Date</option>
              </select>
            </div>

            <div className="flex flex-col gap-2 py-2">
              <Typography variant="lead" className="text-black">
                Form Element Name
              </Typography>
              <Input
                {...register(`elements.${index}.name`, { required: true })}
                type="text"
                placeholder="Form Element Name"
                className="border border-gray-200 rounded-lg w-full py-1 px-3 text-black"
              />
              {errors?.elements &&
                errors.elements[index]?.name?.type === "required" && (
                  <Typography variant="paragraph" className="text-red-500">
                    Element name is required
                  </Typography>
                )}
            </div>
            {watchElements?.[index]?.type === "date" && (
              <div className="flex flex-col gap-2 py-2   border-gray-300">
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-black">
                    <Input
                      type="radio"
                      value="dd/mm/yyyy"
                      {...register(`elements.${index}.dateFormat`)}
                    />
                    dd/mm/yyyy
                  </label>
                  <label className="flex items-center gap-2 text-black">
                    <Input
                      type="radio"
                      value="mm/dd/yyyy"
                      {...register(`elements.${index}.dateFormat`)}
                    />
                    mm/dd/yyyy
                  </label>
                </div>
              </div>
            )}
          </div>
        ))}

        <div className="flex flex-row justify-end gap-4 py-2">
          <Button type="button" variant="outlined" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" variant="filled">
            {updateID === null ? "Submit" : "Update"}
          </Button>
        </div>
      </form>
    </>
  );
}
