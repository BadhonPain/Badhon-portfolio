import type { JourneyMilestone } from "@/data/experience";
import { JourneyItem } from "@/components/experience/journey-item";
import { Reveal } from "@/components/ui/reveal";

type JourneyTimelineProps = {
  milestones: JourneyMilestone[];
};

export function JourneyTimeline({ milestones }: JourneyTimelineProps) {
  return (
    <ol className="flex flex-col gap-8 sm:gap-10">
      {milestones.map((milestone, index) => (
        <li key={milestone.id} className="list-none">
          <Reveal delay={index * 0.05} y={10}>
            <JourneyItem
              milestone={milestone}
              index={index}
              isLast={index === milestones.length - 1}
            />
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
