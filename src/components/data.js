import { GraduationCap, Briefcase, PartyPopper } from "lucide-react";

export const categoryStyle = {
  Academic: { icon: GraduationCap, ramp: "#2E5C4E", rampBg: "#DCE8E1", label: { en: "Academic", th: "วิชาการ" } },
  Career: { icon: Briefcase, ramp: "#8A4B24", rampBg: "#EFE0CF", label: { en: "Career", th: "ฝึกงาน" } },
  StudentLife: { icon: PartyPopper, ramp: "#5A4A7A", rampBg: "#E4DEEC", label: { en: "Student life", th: "กิจกรรม" } },
};

export const links = [
  {
    category: "Academic",
    url: "https://elective.cedt.community/",
    name: { en: "CEDT Elective", th: "CEDT Elective" },
    desc: { en: "Register for department elective courses.", th: "ลงทะเบียนวิชาเลือกของสาขา" },
  },
  {
    category: "Academic",
    url: "https://capstone.cedt.community/",
    name: { en: "CEDT Capstone", th: "CEDT Capstone" },
    desc: { en: "Track and submit your Capstone project.", th: "ติดตามและส่งงาน Capstone Project ของสาขา" },
  },
  {
    category: "Academic",
    url: "https://nisitez.siamcodex.com/",
    name: { en: "NISITEZ", th: "NISITEZ" },
    desc: {
      en: "View your grades, Talent Journey history and competency levels.",
      th: "ดูผลการเรียน ประวัติ Talent Journey และเปรียบเทียบสมรรถนะ",
    },
  },
  {
    category: "Career",
    url: "https://cedtintern.cp.eng.chula.ac.th/",
    name: { en: "CEDT Intern Portal", th: "CEDT Intern Portal" },
    desc: { en: "Apply for internships.", th: "สมัครฝึกงานของสาขา" },
  },
  {
    category: "Career",
    url: "https://cedt-ices.com/",
    name: { en: "CEDT ICES", th: "CEDT ICES" },
    desc: { en: "Submit internship evaluations.", th: "ประเมินผลการฝึกงานของสาขา" },
  },
  {
    category: "StudentLife",
    url: "https://talent.cedt.community/",
    name: { en: "CEDT Talent Journey", th: "CEDT Talent Journey" },
    desc: { en: "Earn activity points and register for Friday Activity.", th: "แลกแต้มกิจกรรมและลงทะเบียน Friday Activity ของสาขา" },
  },
];

// \u00A0 (non-breaking space) and \u2060 (word joiner) keep names and phrases on one line.
export const copy = {
  th: {
    title: "CEDT Compass",
    subtitle: "ทางลัดไปยังทุกเว็บไซต์ของสาขา CEDT",
    intro: "CEDT\u00A0Compass รวมเว็บไซต์ทั้งหมดของสาขา\u00A0CEDT คณะ\u2060วิศวกรรมศาสตร์ จุฬาลงกรณ์\u2060มหาวิทยาลัยไว้\u2060ใน\u2060ที่เดียว ทั้งลง\u2060ทะเบียนวิชาเลือก Capstone ดูผล\u2060การ\u2060เรียนและสมรรถนะ สมัครและประเมิน\u2060การ\u2060ฝึกงาน และแลกแต้มกิจกรรม Talent\u00A0Journey",
  },
  en: {
    title: "CEDT Compass",
    subtitle: "Find your way to every CEDT portal.",
    intro: "CEDT\u00A0Compass gathers every website for CEDT students at the Faculty of Engineering, Chulalongkorn\u00A0University in one place: elective registration, Capstone, grades and competency levels, internship applications and evaluations, and Talent\u00A0Journey activity points.",
  },
};
