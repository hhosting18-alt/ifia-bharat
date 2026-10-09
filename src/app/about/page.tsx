
// import MissionVision from './components/MissionVision'
// import GlobalPresence from "./components/GlobalPresence";
import ImpactMetrics from "./components/ImpactMetrics";
// import LeadershipHeritage from './components/leadershipHeritage'
// import GlobalNetwork from './components/globalnetwork'
import HistoryIFIA from "./components/history_ifia";
import Mission_Objectives from "./components/mission_objectives";
import { President } from "./components/president";
import IFIASupportAndMembership from "./components/support";
import WorldMap from "./components/world-map";
// import DirectorMessage from './components/DirectMessage'
// import Leadership from './components/Leardership'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-background/80">
      {/* <Hero /> */}
      
      <President />

      <div className="mt-4 mb-12">
        <WorldMap  />
      </div>
      <HistoryIFIA />
      
      {/* <LeadershipHeritage /> */}
      {/* <MissionVision /> */}
      <Mission_Objectives />
      {/* <GlobalNetwork/> */}
      {/* <GlobalPresence /> */}
      {/* <InnovationSupportFramework/> */}
      <IFIASupportAndMembership />
      <ImpactMetrics />
    </main>
  );
}
