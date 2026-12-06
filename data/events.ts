export type EventStatus = "open" | "closed" | "opening-soon" | "ended" | "past";

export interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  category: string;
  status: EventStatus;
  registrationLink: string;
  registrationLinkText: string;
}

export const events: Event[] = [
  {
    id: 7,
    title: "AI Prep 101: Exploring the World of Artificial Intelligence",
    date: "December 12, 2026",
    time: "9:30 AM onwards",
    location: "A11 201, Faculty of Science, University of Kelaniya",
    description:
      "An introductory session designed to help students understand AI fundamentals, explore Generative AI and modern AI technologies, and navigate the evolving AI landscape. Featuring guest speakers Mr. Tharuka Vishwajith (Senior Lead AI Engineer at Virtusa) and Mr. Amod Sahabandu (Head of Engineering at RealAIzation), covering real-world applications, AI tools and trends, and an interactive Q&A. Open for University of Kelaniya students.",
    image: "/ai-prep-101-event.jpg",
    category: "Technical Session",
    status: "open",
    registrationLink: "https://www.meetup.com/aws-sbg-at-university-of-kelaniya/events/317659986/",
    registrationLinkText: "RSVP on Meetup",
  },
  {
    id: 6,
    title: "Containers 102: From Docker Image to Running Task",
    date: "December 3, 2026",
    time: "3:00 PM – 5:00 PM",
    location: "A07 B01, University of Kelaniya",
    description:
      "A hands-on session exploring how to deploy and run containerized applications using Amazon ECS and AWS Fargate. Featuring guest speaker Mr. Nikila Fernando (DevOps Engineer at Sysco LABS), covering Docker images and containers, deploying workloads with ECS, serverless container execution with Fargate, and an interactive Q&A.",
    image: "/containers-102-event.jpg",
    category: "Technical Session",
    status: "ended",
    registrationLink: "#",
    registrationLinkText: "Event Ended",
  },
  {
    id: 5,
    title: "CloudPrep 101: AWS Certification Readiness",
    date: "November 28, 2026",
    time: "9:30 AM onwards",
    location: "A11 201, University of Kelaniya",
    description:
      "A certification preparation session designed to help students prepare for the AWS Certified Cloud Practitioner (CLF-C02) exam. Featuring guest speakers Mr. Thilina Viraj (Senior Lead - Cloud Services at Sysco LABS) and Mr. Ashan Dimantha (Software Engineer at Fortude), covering core AWS cloud concepts, exam preparation strategies, and a giveaway of 15 AWS Certification Vouchers.",
    image: "/cloudprep-event.jpg",
    category: "Technical Session",
    status: "ended",
    registrationLink: "#",
    registrationLinkText: "Event Ended",
  },
  {
    id: 4,
    title: "Containers 101: From Code to Containers with Docker",
    date: "October 25, 2026",
    time: "4:00 PM – 6:00 PM",
    location: "Online via Zoom",
    description:
      "Join the AWS Student Builder Group at the University of Kelaniya for an exciting session introducing you to Docker and containerization! Featuring guest speaker Mr. Nikila Fernando (DevOps Engineer at Sysco LABS), discover how Docker helps developers package, run, and deploy applications across environments with practical insights and an interactive Q&A.",
    image: "/docker-containers-event.png",
    category: "Technical Session",
    status: "ended",
    registrationLink: "#",
    registrationLinkText: "Event Ended",
  },
  {
    id: 1,
    title: "CloudSpark – An Introduction to Cloud Computing and AWS",
    date: "September 30, 2026",
    time: "4:00 PM – 6:00 PM",
    location: "Faculty Board Room, Faculty of Science, University of Kelaniya",
    description:
      "An introductory session on cloud computing and AWS fundamentals featuring guest speaker Mr. Ravindu Nirmal Fernando (Vice President of Engineering, Emojot). Covering cloud computing essentials, core AWS services, real-world applications, industry insights, and an open Q&A session. Open exclusively for University of Kelaniya students.",
    image: "/cloudspark-event.png",
    category: "Technical Session",
    status: "ended",
    registrationLink: "#",
    registrationLinkText: "Event Ended",
  },
  {
    id: 2,
    title: "AWS Student Community Day Sri Lanka 2026",
    date: "25 April 2026",
    time: "8 am - 6 pm",
    location: "A8 Auditorium, Faculty of Science,University of Kelaniya",
    description:
      "Get ready for the first AWS Student Community Day in Sri Lanka. Join us for a day filled with insightful sessions, hands on workshops, and networking opportunities with AWS experts and fellow cloud enthusiasts.",
    image: "/event-1.png",
    category: "Conference",
    status: "ended",
    registrationLink: "#",
    registrationLinkText: "Event Ended",
  },
  {
    id: 3,
    title: "Annual General Meeting 2026",
    date: "30 April 2026",
    time: "12:00 PM - 1:00 PM",
    location: "A7 406, Faculty of Science, University of Kelaniya",
    description:
      "Join us for our annual general meeting where we'll discuss the year's achievements, plan for the coming year, and elect the new board members.",
    image: "/event-2.png",
    category: "Meeting",
    status: "ended",
    registrationLink: "#",
    registrationLinkText: "Event Ended",
  },
];
