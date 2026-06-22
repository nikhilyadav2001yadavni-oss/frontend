
"use client";

import {
    Timeline,
    TimelineBody,
    TimelineContent,
    TimelineItem,
    TimelinePoint,
    TimelineTime,
    TimelineTitle,
} from "flowbite-react";
import { LuBitcoin, LuZap, LuHeadset } from "react-icons/lu";

const AboutTimeLine = () => {
    const TIMELINE_LIST = [
        {
            timeline: "Advice and guides",
            title: "We are helpers",
            description: "We stay ahead of market trends and technological advancements to deliver timely insights that help you optimize your trading strategy, minimize risks, and maximize profits.",
            icon: LuBitcoin
        },
        {
            timeline: "Tools and calculators",
            title: "Quick & smart",
            description: "Empower your cryptocurrency trading experience with our suite of advanced tools and calculators designed for both beginners and seasoned traders.",
            icon: LuZap
        },
        {
            timeline: "Support in person",
            title: "Friendly support",
            description: "At {APP_NAME}, we understand that navigating the world of cryptocurrency can come with challenges, and having reliable support is essential for a seamless experience.",
            icon: LuHeadset
        },
    ];
    const APP_NAME = import.meta.env.VITE_APP_NAME;
    const replaceAppName = (text:string) => text.replace(/{APP_NAME}/g, APP_NAME);
    return (
        <section className="bg-white dark:bg-gray-900 px-8 py-8 lg:py-12" id="time-line">
            <Timeline horizontal>
                {TIMELINE_LIST.map((timeline, index) => (
                    <TimelineItem key={index}>
                        <TimelinePoint icon={timeline.icon} />
                        <TimelineContent className="mt-6">
                            <TimelineTime>{timeline.timeline}</TimelineTime>
                            <TimelineTitle className="text-2xl py-1">{timeline.title}</TimelineTitle>
                            <TimelineBody>
                            {replaceAppName(timeline.description)}
                            </TimelineBody>
                        </TimelineContent>
                    </TimelineItem>
                ))}
            </Timeline>
        </section>
    );
}

export default AboutTimeLine;