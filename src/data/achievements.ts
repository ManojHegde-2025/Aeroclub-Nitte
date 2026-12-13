export interface AchievementItem {
  id: string;
  title: string;
  badge?: string;
  description: string;
  originalImagePath: string;
  imageSrc?: string;
}

export interface AchievementClassGroup {
  id: string;
  label: string;
  items: AchievementItem[];
}

export const achievementsPageData = {
  bannerOriginalPath: 'assets/img/banners/achievements.png',
  groups: [
    {
      id: 'class-2025',
      label: 'CLASS OF 2025',
      items: [
        {
          id: '2025-boeing-iit-madras',
          title: 'Boeing IIT National Aeromodelling Competition-Madras',
          description:
            'We are thrilled to announce that two outstanding teams from AeroClub Nitte have achieved remarkable success at the Boeing National Aeromodelling (South Zone) Competition, held at IIT Madras on 25th–26th January 2025. With an impressive 1st and 2nd place finish, this achievement is a testament to the hard work, dedication, and passion of every team member. From countless practice sessions to flawless execution, every effort has contributed to this incredible milestone.',
          originalImagePath: "assets/img/achieve/iit _madras'25.png",
          imageSrc: '/images/achievements/boeing-iit-madras-2025.png',
        },
        {
          id: '2025-bharath-mobility-expo',
          title: 'Bharath Mobility Expo - Bharath Mandapam, New Delhi',
          badge: 'AIR 1',
          description:
            'AeroClub Nitte is thrilled to have showcased its award-winning SAE DDC and SAE ADDC models at the prestigious Bharat Mobility Global Expo 2025, held in Delhi from 17th to 22nd January 2025. With an All India Rank 1, this milestone reflects our unwavering commitment to innovation, excellence, and the future of mobility. Our participation in this landmark event underscores the dedication, passion, and hard work of our team in advancing cutting-edge technology and shaping the future of transportation in India!',
          originalImagePath: 'assets/img/achieve/bharathexpo25.png',
          imageSrc: '/images/achievements/bharath-mobility-expo-2025.png',
        },
        {
          id: '2025-sae-ddc-2024',
          title: 'SAE DDC 2024',
          badge: 'AIR 1',
          description:
            'The Aero Club Nitte team proudly clinched 1st place in the overall category at the prestigious SAE DDC 2024, outperforming 54 formidable teams! Held from August 29th to 31st at SRM University, Chennai, this renowned competition, organized by SAE India Southern Section, tested our skills across various aeronautics and engineering disciplines. We set a remarkable record in the flying round, successfully assembling an aircraft within a constrained timeframe and showcasing its superior performance with a payload.',
          originalImagePath: 'assets/img/achieve/SAE-DDC.jpg',
          imageSrc: '/images/achievements/sae-ddc-2024.jpg',
        },
        {
          id: '2025-sae-regular',
          title: 'SAE Regular',
          description:
            'We are thrilled to announce the successful debut of AeroClub Nitte in the Regular Class category at the SAE DDC 2025 in Chennai. In our very first entry into this competitive category, the team showcased a commendable performance by securing Second Place in the Technical Design Report. The team further proved their expertise by delivering high-quality Technical Presentations and advanced CFD Analysis. This achievement marks a significant step forward for the club as we expand our engineering capabilities into new and challenging categories.',
          originalImagePath: 'assets/img/achieve/regular.jpeg',
          imageSrc: '/images/achievements/sae-regular-2025.jpeg',
        },
        {
          id: '2025-sae-addc-2025',
          title: 'SAE ADDC 2025',
          badge: 'AIR 2',
          description:
            'We are thrilled to announce that AeroClub NITTE achieved an outstanding performance at the SAE Autonomous Drone Development Challenge 2025, held at KCG College of Technology, Chennai, from April 3rd to 5th, 2025. The team secured an impressive All India Rank 2, showcasing mastery in autonomous flight systems and technical precision. Further highlighting our innovative spirit, we were honored with the Third Prize in the Unique Technology Award, recognizing our groundbreaking solutions in autonomous systems. These remarkable achievements reflect the team’s technical excellence, creativity, and relentless dedication to shaping the future of drone technology.',
          originalImagePath: 'assets/img/achieve/addc.jpeg',
          imageSrc: '/images/achievements/sae-addc-2025.jpeg',
        },
        {
          id: '2025-boeing-finals',
          title: 'Boeing Finals',
          badge: 'AIR 1',
          description:
            "We are thrilled to announce that AeroClub Nitte achieved an outstanding performance at the 10th Edition Boeing National Aeromodelling, held at RV College on August 19th, 2025. Our team secured All India Rank 1 (AIR-1), marking a significant milestone in our competitive journey. This achievement stands as a testament to our team's commitment to excellence and innovation in aeromodelling",
          originalImagePath: 'assets/img/achieve/boeing_final.jpg',
          imageSrc: '/images/achievements/boeing-finals-2025.jpg',
        },
        {
          id: '2025-wright-flight',
          title: 'Wright Flight 2025',
          description:
            'Wright Flight 2025, held at NITK Surathkal on September 27–28, featured strong participation from AeroClub Nitte. The competition included obstacle and payload rounds, testing precision, control, and technical expertise.Demonstrating exceptional skill and resilience throughout the event, AeroClub Nitte secured 2nd and 3rd places. The performance highlighted technical capability and disciplined execution, making the event a valuable learning experience.',
          originalImagePath: 'assets/img/achieve/wright_flight_nitk.jpeg',
          imageSrc: '/images/achievements/wright-flight-2025.jpeg',
        },
        {
          id: '2025-sky-drive-sahyadri',
          title: 'SKY DRIVE, Sahyadri',
          description:
            'We are thrilled to share that Aero Club Nitte, with Team Bhairava and Team Thandava, secured First and Second Place at the Skydive Aeromodelling Competition 2025, held during Aerophilia at Sahyadri College of Engineering & Management on 6th–7th November 2025. This achievement is a testament to the hard work, dedication, and passion of every team member. From precise maneuvers to successful execution, every effort has contributed to this incredible milestone',
          originalImagePath: 'assets/img/achieve/sahyadri.png', imageSrc: '/images/achievements/sky-drive-sahyadri-2025.png',
        },
        {
          id: '2025-flight-fury-sjec',
          title: 'Flight Fury-SJEC',
          description:
            'Flight Fury 2025, held on November 13 at St. Joseph Engineering College (SJEC), featured competitive aeromodelling rounds that tested precision flying, payload handling, stability, and overall flight performance. The event brought together skilled participants under a structured technical evaluation format. AeroClub Nitte delivered an exceptional performance, securing 1st and 2nd places through consistent and strong technical design. The competition highlighted engineering accuracy, strategic planning, and disciplined preparation.This performance reflects continued excellence in aeromodelling and competitive flying events',
          originalImagePath: 'assets/img/achieve/sjec.JPG', imageSrc: '/images/achievements/flight-fury-sjec-2025.jpg',
        },
      ],
    },
    {
      id: 'class-2024',
      label: 'CLASS OF 2024',
      items: [
        {
          id: '2024-wright-flight',
          title: 'Wright Flight',
          description:
            'Wright Flight 2024, held on October 17-18 at NIT Karnataka as part of ENGINEER’24, featured five teams from Aeroclub Nitte. Teams competed in obstacle and payload rounds, showcasing exceptional skill and resilience. Team Ghatotkach won 1st place with flawless payload dropping, while Team Gravity Defiers secured 2nd place. All teams demonstrated technical expertise and teamwork, making the event a great learning experience.',
          originalImagePath: 'assets/img/achieve/Wright Flight.png', imageSrc: '/images/achievements/wright-flight-2024.png',
        },
        {
          id: '2024-sae-ddc',
          title: 'SAE DDC 2024',
          badge: 'AIR 1',
          description:
            'The Aero Club Nitte team proudly clinched 1st place in the overall category at the prestigious SAE DDC 2024, outperforming 54 formidable teams! Held from August 29th to 31st at SRM University, Chennai, this renowned competition, organized by SAE India Southern Section, tested our skills across various aeronautics and engineering disciplines. We set a remarkable record in the flying round, successfully assembling an aircraft within a constrained timeframe and showcasing its superior performance with a payload.',
          originalImagePath: 'assets/img/achieve/SAE-DDC.jpg',
          imageSrc: '/images/achievements/sae-ddc-2024.jpg',
        },
        {
          id: '2024-aerodash-vit',
          title: 'Aerodash- VIT,Vellore',
          badge: 'AIR 1',
          description:
            'Remarkable event is the 1st place victory at the VIT Aero Dash 2024, held on August 8th and 9th in Vellore, and organized by the American Society of Mechanical Engineers (ASME). Competing against some of the best teams, our success was driven by innovative designs, technical precision, and exceptional flight performance. The competition required teams to optimize aircraft for maximum payloads while adhering to strict guidelines on launch accuracy and timing. The outstanding efforts in both the technical presentation and flight rounds showcased their dedication to innovation and engineering excellence. This achievement is ongoing commitment to advancing aviation technology through collaboration and precision.',
          originalImagePath: 'assets/img/achieve/Aerodash.jpg', imageSrc: '/images/achievements/aerodash-vit-2024.jpg',
        },
        {
          id: '2024-sae-addc',
          title: 'SAE ADDC 2024',
          badge: 'AIR 1',
          description:
            'AeroClub Nitte is here with one more announcement about winning 1st place at the SAE Drone Development Competition 2024, held at KCG Tech Engineering College, Chennai, on July 19th and 20th. Competing against 47 teams, we excelled across three rigorous rounds: technical inspection, flight performance, and presentation.',
          originalImagePath: 'assets/img/achieve/SAE-ADDC.jpg', imageSrc: '/images/achievements/sae-addc-2024.jpg',
        },
        {
          id: '2024-boeing-finals-rvce',
          title: 'Boeing National Aeromodelling Competition Finals, RVCE Bengaluru',
          description:
            'Aeroclub has achieved a historic feat, claiming the 1st, 2nd, and 3rd places in the finals of the prestigious Boeing National Aeromodelling Competition Finals held at RVCE, Bengaluru. This extraordinary accomplishment underscores the unwavering dedication, technical prowess, and competitive spirit of our team members.',
          originalImagePath: 'assets/img/achieve/Boeing-Finals.jpg',
          imageSrc: '/images/achievements/boeing-finals-2024.jpg',
        },
        {
          id: '2024-boeing-iit-kanpur',
          title: 'Boeing IIT National Aeromodelling Competition-Kanpur',
          description:
            'Aeroclub has soared to unprecedented heights, capturing both the 1st and 3rd places in the prestigious Boeing National Aeromodelling Competition. This extraordinary achievement is a testament to the unwavering dedication, technical prowess, and competitive spirit of our team. By qualifying for the finals and securing these top positions, we have not only showcased our exceptional talent but have also cemented our reputation.',
          originalImagePath: 'assets/img/achieve/IIT-KANPUR.jpg', imageSrc: '/images/achievements/boeing-iit-kanpur-2024.jpg',
        },
        {
          id: '2024-boeing-iit-kharagpur',
          title: 'Boeing IIT National Aeromodelling Competition-Kharagpur',
          description:
            "Aeroclub Nitte has added another noteworthy accomplishment to its repertoire by securing the 1st, 2nd, and 3rd prizes at the prestigious Boeing IIT National Aeromodelling competition hosted at IIT Kharagpur in the academic year 2023-2024. This outstanding feat not only strengthens our standing but also propels three of our teams to qualify for the finals. It signifies Aeroclub Nitte's steadfast dedication to excellence in aeromodelling at a national level, marking a significant milestone in our list of achievements.",
          originalImagePath: 'assets/img/achieve/IIT_Kharagpur.jpg', imageSrc: '/images/achievements/boeing-iit-kharagpur-2024.jpg',
        },
        {
          id: '2024-boeing-iit-madras',
          title: 'Boeing IIT National Aeromodelling Competition-Madras',
          description:
            'Aeroclub Nitte has made an indelible mark in the prestigious Boeing IIT National Aeromodelling Competition during the academic year 2023-2024. Our exceptional journey unfolded at the Zonals held at IIT Madras, where we achieved notable success with outstanding performances, securing both 1st and 2nd positions.',
          originalImagePath: 'assets/img/achieve/IIT_Madras2024.jpg', imageSrc: '/images/achievements/boeing-iit-madras-2024.jpg',
        },
        {
          id: '2024-boeing-iit-bombay',
          title: 'Boeing IIT National Aeromodelling Competition-Bombay',
          description:
            'The competition provides a unified national platform for students passionate about aerospace and related engineering disciplines to demonstrate their aeromodelling expertise. It aims to foster innovation and creativity in the field while inspiring students to pursue careers in aerospace engineering. Aeroclub Nitte proudly secured the 3rd position in this prestigious event.',
          originalImagePath: 'assets/img/achieve/IIT_Bombay2024.jpg', imageSrc: '/images/achievements/boeing-iit-bombay-2024.jpg',
        },
        {
          id: '2024-bharat-mobility-expo',
          title: 'Bharat Mobility Global Expo 2024- Bharath Mandapam , New Dehli',
          description:
            'We are delighted to share that our SAE AIR 1-winning team had the incredible opportunity to showcase their winning model and expertise at the prestigious Bharat Mobility Global Expo 2024, held in New Delhi from 1st to 3rd February 2024. Representing AeroClub Nitte with immense pride, NSK Abhiram from the Electronics & Communication Department and Navraj D from the Computer Science Department are all set to redefine excellence in the thrilling world of RC planes. Their dedication and expertise continue to make a lasting impact on the global stage of mobility and automotive innovation!',
          originalImagePath: 'assets/img/achieve/bharathexpo 24.jpg', imageSrc: '/images/achievements/bharat-mobility-expo-2024.jpg',
        },
      ],
    },
    {
      id: 'class-2023',
      label: 'CLASS OF 2023',
      items: [
        {
          id: '2023-wright-flight',
          title: 'Wright Flight',
          description:
            "In the challenging domain of the Wright Flight Technical Aeromodelling and Flying Competition at NITK Surathkal, our team showcased remarkable precision in executing maneuvers and aerial stunts. Overcoming obstacles with finesse, we are thrilled to announce our team's triumph in securing the prestigious Rank 1 in the event. This noteworthy accomplishment not only highlights our technical prowess but also emphasizes our unwavering commitment to excellence in aeromodelling. It is a source of immense pride for the entire team, symbolizing our dedication and achievements in this dynamic field.",
          originalImagePath: 'assets/img/achieve/wrightflight2.jpg', imageSrc: '/images/achievements/wright-flight-2023.jpg',
        },
        {
          id: '2023-sae-ddc',
          title: 'SAE DDC 2023',
          badge: 'AIR 1',
          description:
            'Collaboratively with a committed team of 10 individuals across interdisciplinary courses and with the consistent support of the team, we have secured rank 1, claiming the top position in a prestigious SAE drone design competition. Our outstanding aircraft stood out as the exclusive contender capable of carrying a payload exceeding 2 kg. Notably, We take immense pride in being the sole female pilot to achieve this remarkable feat in the competition..',
          originalImagePath: 'assets/img/achieve/saeddc.jpg', imageSrc: '/images/achievements/sae-ddc-2023.jpg',
        },
        {
          id: '2023-boeing-iit',
          title: 'Boeing IIT National Aeromodelling Competition',
          description:
            'The year 2022-2023 stands as a momentous chapter for the Aeroclub, embodying our steadfast commitment encapsulated in the mantra, "if it\'s about skies, then it\'s always about us." 5 Team have participated in zonals held at multiple IIT\'s , Notably, all five of our teams advanced to the finals . IIT Kanpur - 1st, 2nd, 3rd Position IIT Bombay - 2nd Position IIT Madras - 2nd Position Finals - 2nd , 3rd Position Post propelling into the final round. Impressively have secured consecutive positions in the event, instilling immense pride in our Aeroclub\'s remarkable accomplishments.',
          originalImagePath: 'assets/img/achieve/boeingfinals.jpg', imageSrc: '/images/achievements/boeing-finals-2023.jpg',
        },
        {
          id: '2023-cognizance-iit-roorkee',
          title: 'Cognizance, IIT Roorkee',
          description:
            'Two of our teams participated in the technical festival of IIT Roorkee, showcasing their skills in the Aeromodelling and Multirotor competitions named Flight Fury and AeroHelix, respectively. Both teams demonstrated outstanding capabilities, securing notable positions in their respective events. This accomplishment adds another feather to the cap of our club, further glorifying our commitment to excellence in aviation and aeromodelling. FlightFury - 2nd Position AeroHelix - 3rd Position',
          originalImagePath: 'assets/img/achieve/iit roorkee.jpg', imageSrc: '/images/achievements/cognizance-iit-roorkee-2023.jpg',
        },
      ],
    },
    {
      id: 'class-2022',
      label: 'CLASS OF 2022',
      items: [
        {
          id: '2022-sae-aerodesign',
          title: 'SAE Aerodesign Challenge',
          badge: 'AIR 2',
          description:
            "Enduring 10 months of unwavering commitment during the challenges posed by the COVID times, our team of 7 students from diverse interdisciplinary branches, supported by dedicated mentors, participated in the SAE Aerodesign Challenge post-pandemic. The culmination of our relentless effort resulted in securing AIR 2 in the fiercely competitive SAE Aerodesign Challenge South Zone. This achievement serves as a testament to the Aeroclub's core values, highlighting that, irrespective of the situation, our commitment to continuous effort and discipline remains unwavering.",
          originalImagePath: 'assets/img/achieve/sae2.jpg', imageSrc: '/images/achievements/sae-aerodesign-2022.jpg',
        },
        {
          id: '2022-aerophilia',
          title: 'Aerophilia',
          description:
            "This is a distinguished National-level Techno-Cultural fest held at Sahyadri College, serves as a platform for students aspiring to achieve the extraordinary. The event, featuring multiple maneuvers and challenges, witnessed our team's exceptional skills, overcoming obstacles and securing 2nd and 3rd places in the competition. This triumph not only upholds our tradition of excellence but also reaffirms our commitment to pushing boundaries and achieving remarkable feats in the dynamic world of aviation and technology.",
          originalImagePath: 'assets/img/achieve/wrightflight1.jpg', imageSrc: '/images/achievements/aerophilia-2022.jpg',
        },
        {
          id: '2022-wright-flight',
          title: 'Wright Flight',
          description:
            "In the challenging domain of the Wright Flight Technical Aeromodelling and Flying Competition at NITK Surathkal, our team showcased remarkable precision in executing maneuvers and aerial stunts. Overcoming obstacles with finesse, we are thrilled to announce our team's triumph in securing the prestigious Ranks 2nd and 3rd in the event. This noteworthy accomplishment not only highlights our technical prowess but also emphasizes our unwavering commitment to excellence in aeromodelling. It is a source of immense pride for the entire team, symbolizing our dedication and achievements in this dynamic field.",
          originalImagePath: 'assets/img/achieve/wrightflight.jpg', imageSrc: '/images/achievements/wright-flight-2022.jpg',
        },
      ],
    },
    {
      id: 'class-2018-19',
      label: 'CLASS OF 2018-19',
      items: [
        {
          id: '2019-sae-aerodesign',
          title: 'SAE Aerodesign Challenge',
          badge: 'AIR 5',
          description:
            "A formidable team comprising multidisciplinary undergraduate engineering students, totaling 7 members, supported by the collaborative efforts of other teams working behind the scenes and consistent mentorship, achieved a remarkable feat. In their maiden attempt, they secured AIR 5 and Karnataka State Rank 2 in the highly competitive SAE India Aerodesign Challenge. This impressive accomplishment not only reflects the team's dedication and expertise but also demonstrates the power of collaboration and mentorship in achieving success in challenging competitions.",
          originalImagePath: 'assets/img/achieve/sae5.jpg', imageSrc: '/images/achievements/sae-aerodesign-2019.jpg',
        },
      ],
    },
  ] satisfies AchievementClassGroup[],
};
