import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import CTASection from "./components/CTASection";
import ChatInterface from "./components/ChatInterface";
import DashboardSection from "./components/DashboardSection";
import DocumentGenerator from "./components/DocumentGenerator";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import TimelineSection from "./components/TimelineSection";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [chatOpen, setChatOpen] = useState(false);
  const [initialMessage, setInitialMessage] = useState("");

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const openChat = (message: string) => {
    setInitialMessage(message);
    setChatOpen(true);
    setTimeout(() => {
      document
        .getElementById("chat-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className={theme}>
      <div className="min-h-screen bg-background text-foreground font-jakarta">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <HeroSection onSubmit={openChat} />
          <div id="chat-section">
            <ChatInterface open={chatOpen} initialMessage={initialMessage} />
          </div>
          <FeaturesSection onFeatureClick={openChat} />
          <DashboardSection />
          <DocumentGenerator />
          <TimelineSection />
          <CTASection
            onTryAI={() => {
              setChatOpen(true);
              document
                .getElementById("chat-section")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </main>
        <Footer />
        <Toaster />
      </div>
    </div>
  );
}
