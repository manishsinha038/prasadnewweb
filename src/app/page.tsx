import { Navbar } from "@/components/Navbar";
import { CoverSheet } from "@/components/CoverSheet";
import { CapabilitiesSheet } from "@/components/CapabilitiesSheet";
import { ImpactDarkSheet } from "@/components/ImpactDarkSheet";
import { ExperienceSheet } from "@/components/ExperienceSheet";
import { PortfolioSheet } from "@/components/PortfolioSheet";
import { CredentialsFaqSheet } from "@/components/CredentialsFaqSheet";
import { ColophonFooter } from "@/components/ColophonFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#e4e4e0] text-[#0c0c0c]">
      <Navbar />
      <main className="flex flex-col gap-10 pb-14">
        <CoverSheet />
        <CapabilitiesSheet />
        <ImpactDarkSheet />
        <ExperienceSheet />
        <PortfolioSheet />
        <CredentialsFaqSheet />
      </main>
      <ColophonFooter />
    </div>
  );
}
