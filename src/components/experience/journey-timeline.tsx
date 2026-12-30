import type { JourneyMilestone } from "@/data/experience";
import { JourneyItem } from "@/components/experience/journey-item";

type JourneyTimelineProps = {
  milestones: JourneyMilestone[];
};

export function JourneyTimeline({ milestones }: JourneyTimelineProps) {
  return (
    <ol className="flex flex-col gap-8 sm:gap-10">
      {milestones.map((milestone, index) => (
        <JourneyItem
          key={milestone.id}
          milestone={milestone}
          index={index}
          isLast={index === milestones.length - 1}
        />
      ))}
    </ol>
  );
}
