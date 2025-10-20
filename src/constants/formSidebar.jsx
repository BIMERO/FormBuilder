import { GoHash } from "react-icons/go";
import { PiLinkSimpleBold, PiRadioButtonFill } from "react-icons/pi";
import { MdOutlineCheckBox } from "react-icons/md";
import { IoImageOutline } from "react-icons/io5";
import { LuCalendarRange } from "react-icons/lu";
import { LuType, LuAlignLeft } from "react-icons/lu";
import { IoIosArrowDown } from "react-icons/io";
import { FiFileText } from "react-icons/fi";

export const formSidebar = [
  {
    id: 1,
    title: "Information",
    fields: [
      {
        name: "short text",
        type: "short text",
        icon: <LuType color="#40B869" />,
      },
      {
        name: "long text",
        type: "long text",
        icon: <LuAlignLeft color="#40B869" />,
      },
      {
        name: "number",
        type: "number",
        icon: <GoHash color="#40B869" size={30} />,
      },
      {
        name: "link",
        type: "link",
        icon: <PiLinkSimpleBold color="#40B869" size={30} />,
      },
    ],
  },

  {
    id: 2,
    title: "Choices",
    fields: [
      {
        name: "dropdown",
        type: "dropdown",
        icon: <IoIosArrowDown color="#8350E9" size={30} />,
      },
      {
        name: "checkboxes",
        type: "checkboxes",
        icon: <MdOutlineCheckBox color="#8350E9" size={30} />,
      },
      {
        name: "radio",
        type: "radio",
        icon: <PiRadioButtonFill color="#8350E9" size={30} />,
      },
    ],
  },

  {
    id: 3,
    title: "Uploads",
    fields: [
      {
        name: "image",
        type: "image",
        icon: <IoImageOutline color="#514A4A" size={30} />,
      },
      {
        name: "file",
        type: "file",
        icon: <FiFileText color="#514A4A" size={30} />,
      },
    ],
  },

  {
    id: 4,
    title: "Date",
    fields: [
      {
        name: "date",
        type: "date",
        icon: <LuCalendarRange color="#DD900D" size={30} />,
      },
    ],
  },
];
