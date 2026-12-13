export interface EventItem {
  id: string;
  title: string;
  popupTitle: string;
  description: string;
  originalImagePath: string;
  imageSrc?: string;
  dateLabel: string;
}

export interface EventYearGroup {
  id: string;
  year: string;
  events: EventItem[];
}

export const eventsPageData = {
  bannerOriginalPath: 'assets/img/banners/events.png',
  groups: [
    {
      id: 'year-2024-2025',
      year: '2024-2025',
      events: [
        {
          id: 'rc-workshop-24-25',
          title: 'RC Workshop',
          popupTitle: 'RC Workshop',
          dateLabel: 'October 5–6, 2024',
          originalImagePath: 'assets/img/events/rcw24-25.png', imageSrc: '/images/events/rc-workshop-2024-25.png',
          description:
            'Aeroclub Nitte organized an RC Aeromodelling Workshop at NMAM Institute of Technology on October 5th and 6th, 2024, from 9:00 am to 5:30 pm. The event saw 149 participants from various branches, guided by 37 core team volunteers across 24 teams. Four glue stations and one simulation setup enhanced the learning experience, with each participant enjoying 5 minutes of simulation time. A dedicated team of 33 volunteers assisted on both days.',
        },
        {
          id: 'quadcopter-workshop-24-25',
          title: 'Quadcopter Workshop',
          popupTitle: 'Quadcopter Workshop',
          dateLabel: 'November 16–17, 2024',
          originalImagePath: 'assets/img/events/quad_workshop_2024.jpg', imageSrc: '/images/events/quadcopter-workshop-2024-25.jpg',
          description:
            'The Aeroclub Nitte conducted a Quadcopter Workshop at NMAMIT on 16-17 November 2024, with 57 participants divided into 10 teams and supported by 24-25 volunteers and a social media team. The workshop included presentations on quadcopter basics, electronics, and mission planning, followed by hands-on assembly and simulations. Teams completed their quadcopters and conducted successful flight tests despite minor rain and technical issues. Positive feedback highlighted active participation, efficient volunteer support, and an engaging learning experience. The workshop was led by Shainil S Shetty and Chinmay Kulkarni under Dr. Gururaj Upadhyaya’s guidance.',
        },
        {
          id: 'outreach-tech-talk-24-25',
          title: 'Outreach Tech-Talk',
          popupTitle: 'Outreach Tech-Talk',
          dateLabel: 'November 30, 2024',
          originalImagePath: 'assets/img/events/outreach_24.png', imageSrc: '/images/events/outreach-tech-talk-2024-25.png',
          description:
            'The AeroClub of NMAM Institute of Technology, in collaboration with the STACS Team of NRAM Polytechnic College, conducted an outreach talk on UAVs and RC planes on November 30th at Shambhavi Auditorium. Key topics, including UAV basics, quadcopter dynamics, RC planes, and avionics, were presented by AeroClub members. The session featured live demonstrations of RC planes and a quadcopter, offering attendees practical insights. The event successfully inspired interest in aeronautics among students and faculty.',
        },
      ],
    },
    {
      id: 'year-2023-2024',
      year: '2023-2024',
      events: [
        {
          id: 'rc-workshop-23-24',
          title: 'RC Workshop',
          popupTitle: 'RC Workshop',
          dateLabel: '2023–2024',
          originalImagePath: 'assets/img/events/rc_aeromodelling.jpg', imageSrc: '/images/home/rc-aeromodelling.jpg',
          description:
            'Students actively participated in the hands-on workshop, building their own RC planes. After completion, flying demonstrations were conducted by pilots led by Rathan Raj. Feedback forms revealed positive responses, with students appreciating the learning experience. Club seniors were present throughout the workshop to clarify doubts and assist participants.',
        },
        {
          id: 'quadcopter-workshop-23-24',
          title: 'Quadcopter Workshop',
          popupTitle: 'Quadcopter Workshop',
          dateLabel: '2023–2024',
          originalImagePath: 'assets/img/events/quad23.jpg', imageSrc: '/images/events/quadcopter-workshop-2023-24.jpg',
          description:
            "Aeroclub's Quadcopter workshop, led by Rithesh Shetty and Pratheeksha Nayak, introduced 42 participants to the basics of quadcopters, their electronic components, and hands-on building. Participants even built their own quadcopters from scratch and learned flight controller calibration for practical experience. With 20 volunteers supporting the event, it was a successful workshop.",
        },
        {
          id: 'outreach-events-23-24',
          title: 'Outreach Events',
          popupTitle: 'Outreach Events',
          dateLabel: 'February 17, 2024',
          originalImagePath: 'assets/img/events/outreach23.jpg', imageSrc: '/images/events/outreach-events-2023-24.jpg',
          description:
            "Rotary Club Sullia City and Rotary Club Sullia, along with Aero Club NITTE, presented the AEROGYAN outreach program at Rotary High School Mithadka on February 17th, 2024. The Aero Club members impressed with their professionalism and expertise and a captivating flying demonstration.The successful AEROGYAN program showcased the participating organizations' dedication to inspiring the community about aviation.",
        },
        {
          id: 'vayurvya-23-24',
          title: 'Vayurvya',
          popupTitle: 'Vayurvya',
          dateLabel: 'February 9–10, 2024',
          originalImagePath: 'assets/img/events/vayu23.jpg', imageSrc: '/images/events/vayurvya-2023-24.jpg',
          description:
            'To celebrate the 10th Anniversary of AeroClub Nitte, the event "Vayurvya" was held on the college grounds on the 9th and 10th of February 2024. The distinguished chief guests included Lt. Cdr Divin Bharadwaj, Dr. Balbir Singh, CAP. Ganesh Karnik, AVM Ramesh Karnik (Retd.), and Dr. M. R. K. Menon.',
        },
      ],
    },
    {
      id: 'year-2022-2023',
      year: '2022-2023',
      events: [
        {
          id: 'rc-workshop-22-23',
          title: 'RC Workshop',
          popupTitle: 'RC Workshop',
          dateLabel: 'December 3–4, 2022',
          originalImagePath: 'assets/img/events/rc22.jpg', imageSrc: '/images/events/rc-workshop-2022-23.jpg',
          description:
            'Aero Club Nitte conducted RC AEROMODELLING WORKSHOP for all four years of engineering students at NMAMIT college, on 3rd and 4th of December,2022. Workshop was held for two days from 9:00am to 5:00pm where building of radio -controlled planes with electronic components took place.',
        },
        {
          id: 'quadcopter-workshop-22-23',
          title: 'Quadcopter Workshop',
          popupTitle: 'Quadcopter Workshop',
          dateLabel: 'October 8–9, 2022',
          originalImagePath: 'assets/img/events/quad24.jpg', imageSrc: '/images/events/quadcopter-workshop-2022-23.jpg',
          description:
            'Quadcopter workshop was conducted by Aeroclub on 8th and 9th October 2022. The participants were taught the basics of Quadcopter and the electronic components involved in building a Quadcopter. A hand on experience was also given to the participants wherein they built their own Quadcopter from scratch, the flight controller caliberation was also taught to the participants using which they hands-on caliberated the quadcopter.',
        },
        {
          id: 'chikmagaluru-outreach-22-23',
          title: 'Chikmagaluru Outreach Program',
          popupTitle: 'Chikmagaluru Outreach Program',
          dateLabel: 'February 27, 2023',
          originalImagePath: 'assets/img/events/chikmagaluroutreach22.jpg', imageSrc: '/images/events/chikmagaluru-outreach-2022-23.jpg',
          description:
            'AeroClub Nitte conducted an Outreach program on 27th of February 2023 for the students of 9th standard in Government High School, Chikmagalur District. A team of 6 from Aeroclub along with Dr. Gururaj Upadhyaya conducted the event.',
        },
        {
          id: 'overhaulin-22-23',
          title: 'Overhaulin',
          popupTitle: 'Overhaulin',
          dateLabel: 'December 9, 2022',
          originalImagePath: 'assets/img/events/overhaulin.jpg', imageSrc: '/images/events/overhaulin-2022-23.jpg',
          description:
            'Aero Club Nitte conducted a competition ’Crack The Crash’ in Overhaulin 2022,a Mechanical department fest conducted by AIMS association held on 9th December 2022. The competition was held in three rounds which were simulation, crash investigation and glider rush.The first round had 42 contestants out of which 10 were selected for the second round and final two winners were selected based on the final round.',
        },
        {
          id: 'talk-on-quadcopter-22-23',
          title: 'Talk on Quadcopter',
          popupTitle: 'Talk on Quadcopter',
          dateLabel: 'December 9, 2022',
          originalImagePath: 'assets/img/events/talk on quadcopter.jpg', imageSrc: '/images/events/talk-on-quadcopter-2022-23.jpg',
          description:
            'Aeroclub Nitte conducted a talk for the diploma students of NRAM Polytechnic college Nitte on the topic UAV and Quadcopter on 9th December 2022 the club volunteered and went to two venues.',
        },
        {
          id: 'outreach-program-22-23',
          title: 'Outreach Program',
          popupTitle: 'Outreach Program',
          dateLabel: 'December 8, 2022',
          originalImagePath: 'assets/img/events/outreach22.jpg', imageSrc: '/images/events/outreach-program-2022-23.jpg',
          description:
            'Aero Club Nitte conducted an outreach program for the students of class 8-10 of NSAM School, NSAM Senior Secondary High School and Nitte Pre-University College on 8th December,2022. The members of the club volunteered and went to three venues by splitting into a group of two.',
        },
      ],
    },
  ] satisfies EventYearGroup[],
};
