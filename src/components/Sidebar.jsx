import React from "react";
import { formSidebar } from "../constants/formSidebar";
import Draggable from "./Draggable";

const Sidebar = () => {
  return (
    <section className="hidden lg:block w-full max-w-80 bg-[#FFFFFF] border-r border-[#E4E7EC] overflow-auto py-[2.5rem] px-[1.25rem] formsidebar">
      <h1 className="text-[#101928] text-xl mb-8 px-8 font-medium">
        Form Fields
      </h1>
      <div>
        {formSidebar.map((section, i) => (
          <div key={i}>
            <h2 className="text-[#98A2B3] bg-[#F0F2F5] font-medium text-sm py-2 px-8 capitalize rounded-b-sm">
              {section.title}
            </h2>
            <div className="grid grid-cols-2 gap-2 py-6 pl-5 pr-10">
              {section.fields.map((type, j) => (
                <Draggable key={j} field={type} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Sidebar;
