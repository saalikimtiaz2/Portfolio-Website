
import { BsFillTerminalFill } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { CiCoffeeCup } from "react-icons/ci";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  HiOutlineCpuChip,
  HiOutlineChartBarSquare,
} from "react-icons/hi2";
import { VscSettings } from "react-icons/vsc";

const getIcon = (comp: string) => {
  switch (comp.toLowerCase()) {
    case "facebook":
      return <FaFacebookF aria-hidden />;
    case "twitter":
    case "x":
      return <FaXTwitter aria-hidden />;
    case "github":
      return <FaGithub aria-hidden />;
    case "instagram":
      return <FaInstagram aria-hidden />;
    case "linkedin":
      return <FaLinkedinIn aria-hidden />;
    case "buy me a coffee":
    case "buymeacoffee":
      return <CiCoffeeCup aria-hidden />;

    // Service icons
    case "web apps development":
      return <CgWebsite aria-hidden />;
    case "ai & llm integration":
      return <HiOutlineCpuChip aria-hidden />;
    case "enterprise integrations & dashboards":
      return <HiOutlineChartBarSquare aria-hidden />;

    // Legacy service icons
    case "version control":
      return <VscSettings aria-hidden />;
    case "back-end development":
      return <BsFillTerminalFill aria-hidden />;
    case "front-end development":
      return <CgWebsite aria-hidden />;

    default:
      return null;
  }
};

export default getIcon;
