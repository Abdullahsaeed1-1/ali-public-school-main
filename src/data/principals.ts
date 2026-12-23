/**
 * The Main Branch's two Principals — one for the Junior & Girls Campus, one
 * for the Boys Campus — as Ali Uncle described it in December 2026.
 *
 * The previous Principal (2015 onwards) has been removed from the site
 * entirely, his message and portrait included, at the school's request.
 * Do not bring that material back from APSCONTENTREFERENCE.md.
 *
 * Complete as of 22 December 2026: both Principals' messages, bios and
 * photographs are in, as each sent them.
 *
 * Every section of the site that shows a Principal reads this file, and
 * shows only what is filled in. A message or photo appears the moment it is
 * set here — nothing else needs touching.
 */

export interface Principal {
  /** Anchor on /principals-message/, e.g. /principals-message/#boys-campus */
  id: string;
  /** As she wants it shown. TODO: confirm full names and spelling. */
  name: string;
  campus: string;
  /** Path under /public, once the school sends a photograph. */
  photo?: string;
  qualifications?: string[];
  /** e.g. "5 years at Ali Public School" */
  experience?: string;
  /** Short biography, paragraph by paragraph. Approved by Ali Uncle first. */
  bio?: string[];
  /** Her message, paragraph by paragraph. Approved by Ali Uncle first. */
  message?: string[];
  /** One line from her message for the homepage quote band. Optional. */
  pullQuote?: string;
}

export const principals: Principal[] = [
  {
    // Name, qualifications and bio supplied by Ms Ayesha Maqbali herself,
    // 18 December 2026 (spelling set to British English, otherwise as sent).
    // Photograph replaced at her request, 23 December 2026 (cropped to 4:5);
    // message sent 22 December 2026 (one typo fixed, otherwise as sent).
    id: "junior-and-girls-campus",
    name: "Ayesha Maqbali",
    campus: "Junior & Girls Campus",
    photo: "/photos/principals/ayesha-maqbali-desk.jpg",
    message: [
      // Her one-line welcome joined to the first paragraph, as for the Boys Campus.
      "It is a privilege to welcome you to Ali Public School, Junior & Girls Campus. Our vision is to nurture confident, disciplined, and responsible individuals who excel academically while upholding strong moral and ethical values.",
      "We believe that education is not merely about academic achievement but also about character building, creativity, leadership, and lifelong learning.",
      "At our campus, we are committed to providing a supportive, inclusive, and stimulating learning environment where every student is encouraged to explore their potential, develop critical thinking skills, and achieve excellence.",
      "Through innovative teaching methodologies, activity-based learning, and a strong focus on personal development, we strive to prepare our students for the challenges of the future.",
      "We believe that a strong partnership between parents, teachers, and the school is essential for the holistic development of every child.",
      "Together, let us empower our students to become confident, compassionate, and successful individuals who contribute positively to society.",
    ],
    qualifications: [
      "Master's Degree",
      "Diploma in Information Technology (DIT)",
      "English Language Course",
    ],
    experience: "5 years at Ali Public School",
    bio: [
      "Ayesha Maqbali is a dedicated and committed educationist serving as the Principal of Ali Public School Junior & Girls Campus. With five years of experience at Ali Public School, she has demonstrated strong leadership, professional commitment, and a passion for educational excellence. She has also worked in the Administration Department of Ali Public School, which has given her valuable experience in school management and operations.",
      "Her educational philosophy focuses on academic excellence, character development, discipline, and the holistic growth of every student. She believes in creating a positive, inclusive, and student-centred learning environment where children are encouraged to think independently, communicate confidently, explore their abilities, and achieve their full potential.",
      "She strongly emphasises activity-based learning, effective teaching strategies, continuous teacher development, and the integration of modern educational practices. She also believes that strong coordination between parents, teachers, and school management is essential for building a successful educational institution.",
      "Through her leadership, she strives to maintain high educational standards, promote a culture of respect and responsibility, and empower students with the knowledge, confidence, and values needed to succeed in life.",
      "Her vision is to nurture confident learners, responsible individuals, and future leaders.",
    ],
  },
  {
    // Bio and message supplied by Mrs Sarwat Zahoor herself, 21 December
    // 2026 (British punctuation, otherwise as sent); photograph sent
    // 22 December 2026 (cropped to 4:5 from the original).
    id: "boys-campus",
    name: "Sarwat Zahoor",
    campus: "Boys Campus",
    photo: "/photos/principals/sarwat-zahoor.jpg",
    qualifications: ["Master's Degree", "Primary Teaching Certificate (PTC)"],
    experience:
      "19 years in education; at Ali Public School since 2017, Principal of the Boys Campus since June 2026",
    bio: [
      "Mrs Sarwat Zahoor is a dedicated and experienced educationist with 19 years of experience in the education sector. She holds a Master's Degree and a Primary Teaching Certificate (PTC). She has served at Alazhar Model School, Abasin Public School, and The Educators, gaining valuable experience in teaching and academic management.",
      "She joined Ali Public School in 2017 and has been serving as Principal of the Boys Campus since June 2026.",
      "Her educational approach focuses on academic excellence, discipline, character building, and the overall development of students. She believes in creating a positive and supportive learning environment where students are encouraged to build confidence, develop their abilities, and achieve their full potential.",
      "She strongly values teamwork, teacher development, and cooperation between parents and teachers.",
      "Her vision is to nurture confident learners, responsible individuals, and future leaders.",
    ],
    message: [
      // Her one-line greeting joined to the first paragraph, which the site
      // sets large and uses as the homepage excerpt.
      "Welcome to Ali Public School, Boys Campus. At Ali Public School, we believe that education is not just about academic achievements. It is also about developing responsible, confident, respectful and well-mannered individuals who can make a positive contribution to society.",
      "As Principal of the Boys Campus, my vision is to provide students with a safe, supportive and disciplined learning environment where every child gets the opportunity to learn, grow and discover his potential.",
      "I strongly believe that every student has unique abilities and deserves proper guidance, encouragement and attention. Our focus is not only on improving academic performance but also on building good character, confidence, communication skills, leadership qualities and a sense of responsibility.",
      "We encourage our students to develop positive attitudes, respect their teachers and elders, support one another and become independent learners.",
      "I also believe that parents and teachers must work together to achieve the best results. Your trust, cooperation and involvement play an important role in your child's educational journey.",
      "Together, let us prepare our students not only for examinations but also for the challenges and opportunities of life.",
    ],
  },
];

/** Principals whose message has arrived and been approved. */
export const principalsWithMessages = principals.filter((p) => p.message?.length);
