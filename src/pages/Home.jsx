import { useState } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/home/HeroSection";
import StudyImage from "../components/home/StudyImage";
import UpdatesPanel from "../components/home/UpdatesPanel";
import LearnCards from "../components/learn/LearnCards"; // your 3 cards container
import NotesCards from "../components/notes/NotesCards";
import ContactSection from "../components/contact/ContactSection";

export default function Home() {
  const [view, setView] = useState("home");

  return (
    <div className="flex flex-col min-h-screen">
      
      <Header setPage={setView} />

      <main
        className="relative flex-grow w-full px-3 py-2 mt-2"
        style={{
          backgroundImage: `url(${require("../assets/images/bg-classroom.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay for dim + blur */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

        <div className="relative grid grid-cols-1 md:grid-cols-10 gap-2 min-h-[75vh]">
          
          {view === "home" && (
            <>
              {/* 50% Hero */}
              <div className="md:col-span-5 flex justify-center items-center">
                <HeroSection />
              </div>

              {/* 30% Image */}
              <div className="md:col-span-3">
                <StudyImage />
              </div>

              {/* 20% Updates */}
              <div className="md:col-span-2 flex flex-col border-l-2 border-green-300 pl-2">
                <UpdatesPanel />
              </div>
            </>
          )}

          {view === "learn" && (
            <>
              {/* 80% Learn Cards */}
              <div className="md:col-span-8 flex flex-col gap-6 px-2 justify-center">
                <LearnCards />
              </div>

              {/* 20% Updates remain */}
              <div className="md:col-span-2 flex flex-col border-l-2 border-green-300 pl-2">
                <UpdatesPanel />
              </div>
            </>
          )}
          
          {view === "notes" && (
            <>
              {/* 80% Learn Cards */}
              <div className="md:col-span-8 flex flex-col gap-6 px-2 justify-center">
                <NotesCards />
              </div>

              {/* 20% Updates remain */}
              <div className="md:col-span-2 flex flex-col border-l-2 border-green-300 pl-2">
                <UpdatesPanel />
              </div>
            </>
          )}

          {view === "contact" && (
            <>
              {/* 80% Learn Cards */}
              <div className="md:col-span-8 flex flex-col gap-6 px-2 justify-center">
                <ContactSection />
              </div>

              {/* 20% Updates remain */}
              <div className="md:col-span-2 flex flex-col border-l-2 border-green-300 pl-2">
                <UpdatesPanel />
              </div>
            </>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}