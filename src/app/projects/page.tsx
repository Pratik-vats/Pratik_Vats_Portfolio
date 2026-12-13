import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import ProjectsArchive from "@/components/ProjectsArchive";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore all full-stack, Spring Boot, MERN, and real-time systems built by Pratik Vats.",
};

export default function AllProjectsPage() {
  return (
    <SmoothScroll>
      <Cursor />
      <Navbar />
      <ProjectsArchive />
      <Footer />
    </SmoothScroll>
  );
}
