import React from "react";
import { useDrag } from "react-dnd";

const Draggable = ({ field }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "form-field",
    item: {
      id: crypto.randomUUID(),
      type: field.type,
      name: field.name,
    },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className="cursor-grab"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <div className="bg-white border border-[#E4E7EC] rounded-lg py-4 px-6 flex items-center justify-center mb-1 min-h-16">
        {field.icon}
      </div>
      <p className="capitalize text-[#344054] text-center text-sm">
        {field.name}
      </p>
    </div>
  );
};

export default Draggable;
