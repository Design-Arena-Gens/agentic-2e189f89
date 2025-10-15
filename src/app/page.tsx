import { Chart } from "@/components/Chart";
import { Signals } from "@/components/Signals";
import { Sentiment } from "@/components/Sentiment";
import { Analysis } from "@/components/Analysis";
import { AssetList } from "@/components/AssetList";

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="md:col-span-2">
        <Chart />
      </div>
      <div className="md:col-span-1">
        <AssetList />
      </div>
      <div className="md:col-span-1">
        <Signals />
      </div>
      <div className="md:col-span-1">
        <Sentiment />
      </div>
      <div className="md:col-span-1">
        <Analysis />
      </div>
    </div>
  );
}
