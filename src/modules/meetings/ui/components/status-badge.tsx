import {
    CircleCheckIcon,
    CircleXIcon,
    ClockArrowUpIcon,
    LoaderIcon,
    VideoIcon,
    type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { MeetingStatus } from "../../types";

interface StatusConfig {
    label: string;
    icon: LucideIcon;
    className: string;
    /** Just the text colour, for icons shown outside the badge (filters). */
    textClassName: string;
    iconClassName?: string;
}

export const meetingStatusConfig: Record<MeetingStatus, StatusConfig> = {
    [MeetingStatus.Upcoming]: {
        label: "Upcoming",
        icon: ClockArrowUpIcon,
        className: "border-warning/25 bg-warning/10 text-warning",
        textClassName: "text-warning",
    },
    [MeetingStatus.Active]: {
        label: "Active",
        icon: VideoIcon,
        className: "border-info/25 bg-info/10 text-info",
        textClassName: "text-info",
    },
    [MeetingStatus.Processing]: {
        label: "Processing",
        icon: LoaderIcon,
        className: "border-processing/25 bg-processing/10 text-processing",
        textClassName: "text-processing",
        iconClassName: "animate-spin",
    },
    [MeetingStatus.Completed]: {
        label: "Completed",
        icon: CircleCheckIcon,
        className: "border-success/25 bg-success/10 text-success",
        textClassName: "text-success",
    },
    [MeetingStatus.Cancelled]: {
        label: "Cancelled",
        icon: CircleXIcon,
        className: "border-destructive/25 bg-destructive/10 text-destructive",
        textClassName: "text-destructive",
    },
};

const isMeetingStatus = (status: string): status is MeetingStatus =>
    Object.values<string>(MeetingStatus).includes(status);

interface Props {
    status: string;
    className?: string;
}

export const StatusBadge = ({ status, className }: Props) => {
    if (!isMeetingStatus(status)) {
        return (
            <Badge variant="outline" className={cn("capitalize", className)}>
                {status}
            </Badge>
        );
    }
    const config = meetingStatusConfig[status];
    const Icon = config.icon;
    return (
        <Badge
            variant="outline"
            className={cn("gap-1.5 rounded-full px-2.5 font-medium [&>svg]:size-3.5", config.className, className)}
        >
            <Icon aria-hidden className={cn("text-current", config.iconClassName)} />
            {config.label}
        </Badge>
    );
};
