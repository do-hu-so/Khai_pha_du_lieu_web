import Chat from "@/components/Chat";
import { OVERVIEW, topicStarters } from "@/lib/overview";

export default function Home() {
  const { docs, sources, topics } = OVERVIEW.totals;
  return <Chat topics={topicStarters()} totals={{ docs, sources, topics }} />;
}
