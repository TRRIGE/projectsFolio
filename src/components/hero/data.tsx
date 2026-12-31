import { FaLinkedinIn } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";

export const title = {
  plainText: "",
  entryPoint: "Hi, my name is",
  glowText: "Pratik Samarth",
  subTitle:
    "A Software Development Engineer with 2.5 years of experience building AI-native applications as a Forward Deployed Engineer, Full-Stack AI Developer, and Generative AI Engineer.",
  highlight: ["AI-native", "Forward Deployed", "Full-Stack AI", "Generative AI"],
};

export const navBar = {
  subTitle: "Pratik Samarth",
  highlight: ["Pratik", "Samarth"],
};

export const profileCard = {
  title: "Pratik Samarth",
  subTitle: "Full-Stack AI & Gen AI Engineer",
  body: `Building production RAG pipelines, AI agents, and MCP-powered workflows directly with clients—turning complex business requirements into scalable, AI-native software.`,
  socialUrls: [
    {
      url: "https://www.linkedin.com/in/pratik-samarth-ps",
      icon: <FaLinkedinIn size={20} />,
    },
    {
      url: "https://github.com/TRRIGE",
      icon: <IoLogoGithub size={20} />,
    },
  ],
  tooltip: {
    imagePath: "/images/profile.png",
    title: "Hey...",
    subTitle: "That's me!",
  },
};
