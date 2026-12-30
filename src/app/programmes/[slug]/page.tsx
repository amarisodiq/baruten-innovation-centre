
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactiveParticles from "@/components/ui/ReactiveParticles";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Wrench,
} from "lucide-react";

const programmes = {
  "web-design-and-development": {
    title: "Web Design and Development",
    category: "Information & Communication Technology",
    intro: "Learn how to design, build, and maintain modern websites. Develop practical skills in web technologies and create responsive websites for individuals, organizations, and businesses.",
    learn: [
      "Introduction to websites and web technologies",
      "HTML and website structure",
      "CSS, styling, and responsive layouts",
      "JavaScript fundamentals and interactivity",
      "Website design and user experience principles",
      "Website hosting, domains, and deployment",
      "Website maintenance and basic security",
    ],
    practical: ["Build a personal website", "Create a business website", "Develop a responsive landing page", "Publish a website online"],
    skills: ["Website development", "Responsive design", "Problem-solving", "Website maintenance"],
    careers: ["Frontend developer", "Freelance web designer", "Website administrator", "Website maintenance service provider"],
  },
  "graphic-design": {
    title: "Graphic Design",
    category: "Information & Communication Technology",
    intro: "Develop creative and technical skills for producing visual content used in branding, advertising, communication, and digital media.",
    learn: [
      "Graphic design principles and visual communication",
      "Color theory, typography, and layout",
      "Logo and brand identity design",
      "Social media graphics and marketing materials",
      "Flyer, poster, and banner design",
      "Image editing and manipulation",
      "Preparing designs for print and digital platforms",
    ],
    practical: ["Design a logo", "Create a brand identity", "Produce promotional flyers", "Design social media content"],
    skills: ["Visual communication", "Branding", "Layout design", "Image editing"],
    careers: ["Graphic designer", "Branding assistant", "Freelance designer", "Print-design business owner"],
  },
  "ui-ux-design": {
    title: "UI/UX Design",
    category: "Information & Communication Technology",
    intro: "Learn to create useful and user-friendly digital experiences. Understand how to research user needs, plan interfaces, and design websites and mobile applications.",
    learn: [
      "Introduction to user interface and user experience design",
      "Understanding users and their needs",
      "User research and competitor analysis",
      "User journeys and information architecture",
      "Wireframing and prototyping",
      "Visual interface design",
      "Usability testing and design improvements",
      "Introduction to design systems",
    ],
    practical: ["Design a mobile application interface", "Create a website wireframe", "Build an interactive prototype", "Conduct basic usability testing"],
    skills: ["Interface design", "User research", "Prototyping", "Design thinking"],
    careers: ["UI designer", "UX designer", "Product design assistant", "Freelance product designer"],
  },
  "digital-marketing": {
    title: "Digital Marketing",
    category: "Information & Communication Technology",
    intro: "Understand how businesses use digital platforms to reach customers, promote products, build brands, and grow their online presence.",
    learn: [
      "Introduction to digital marketing",
      "Social media marketing and management",
      "Content creation and marketing strategy",
      "Search engine optimization",
      "Email marketing",
      "Paid online advertising fundamentals",
      "Audience targeting and customer engagement",
      "Digital marketing analytics and reporting",
    ],
    practical: ["Develop a digital marketing plan", "Create a social media campaign", "Prepare promotional content", "Review campaign performance"],
    skills: ["Content planning", "Social media management", "Online promotion", "Marketing analysis"],
    careers: ["Digital marketer", "Social media manager", "Content marketer", "Freelance marketing consultant"],
  },
  "computer-appreciation-and-office-productivity": {
    title: "Computer Appreciation and Office Productivity",
    category: "Information & Communication Technology",
    intro: "Build essential computer skills for education, employment, business, and everyday digital activities.",
    learn: [
      "Computer fundamentals and operating systems",
      "Keyboard and mouse skills",
      "File and folder management",
      "Microsoft Word for document creation",
      "Microsoft Excel for spreadsheets and calculations",
      "Microsoft PowerPoint for presentations",
      "Internet browsing and email communication",
      "Digital file management and computer safety",
    ],
    practical: ["Prepare a professional letter", "Create an Excel spreadsheet", "Design a presentation", "Organize digital records"],
    skills: ["Computer operation", "Document preparation", "Spreadsheet management", "Digital communication"],
    careers: ["Office assistant", "Administrative assistant", "Data-entry operator", "Computer operator"],
  },
  "networking-and-computer-maintenance": {
    title: "Networking and Computer Maintenance",
    category: "Information & Communication Technology",
    intro: "Develop practical knowledge of computer hardware, software troubleshooting, networking, and preventive computer maintenance.",
    learn: [
      "Computer hardware components",
      "Computer assembly and disassembly",
      "Operating system installation and configuration",
      "Hardware and software troubleshooting",
      "Computer networking fundamentals",
      "LAN setup and network connections",
      "Router and switch configuration fundamentals",
      "Preventive maintenance and basic network security",
    ],
    practical: ["Assemble a desktop computer", "Install an operating system", "Configure a basic local network", "Troubleshoot common computer faults"],
    skills: ["Hardware maintenance", "Technical troubleshooting", "Network configuration", "IT support"],
    careers: ["Computer technician", "IT support assistant", "Network support technician", "Computer maintenance business owner"],
  },
  "cybersecurity-fundamentals": {
    title: "Cybersecurity Fundamentals",
    category: "Information & Communication Technology",
    intro: "Understand common digital security risks and learn the fundamental practices used to protect computers, networks, accounts, and information.",
    learn: [
      "Introduction to cybersecurity",
      "Common cyber threats and attacks",
      "Password and account protection",
      "Safe internet and email practices",
      "Data protection and privacy",
      "Network security fundamentals",
      "Malware awareness and prevention",
      "Backup and recovery fundamentals",
      "Ethical and responsible use of technology",
    ],
    practical: ["Identify phishing examples", "Create a security checklist", "Practice account protection", "Perform basic security exercises in a controlled environment"],
    skills: ["Security awareness", "Risk identification", "Data protection", "Safe technology practices"],
    careers: ["IT support assistant", "Cybersecurity awareness trainer", "Junior security support", "Further cybersecurity education"],
  },
  "phone-repair-and-maintenance": {
    title: "Phone Repair and Maintenance",
    category: "Information & Communication Technology",
    intro: "Learn the fundamentals of smartphone maintenance, fault identification, troubleshooting, and basic component replacement.",
    learn: [
      "Smartphone components and operating systems",
      "Basic electronics and electrical safety",
      "Phone disassembly and reassembly",
      "Identification of common hardware faults",
      "Screen, battery, and charging-port troubleshooting",
      "Software troubleshooting and updates",
      "Use of phone repair tools and equipment",
      "Customer service and repair business management",
    ],
    practical: ["Diagnose common phone faults", "Practice phone disassembly", "Replace selected components under supervision", "Perform basic phone maintenance"],
    skills: ["Fault diagnosis", "Device maintenance", "Component handling", "Customer service"],
    careers: ["Mobile phone technician", "Phone repair shop operator", "Mobile device maintenance provider"],
  },
  "technical-skills": {
    title: "Technical Skills",
    category: "Information & Communication Technology",
    intro: "Build foundational technical and workshop skills through practical activities involving tools, materials, measurements, and basic technical problem-solving.",
    learn: [
      "Introduction to technical and vocational skills",
      "Basic workshop safety",
      "Hand tools and power tools",
      "Measurement and marking-out techniques",
      "Materials identification and handling",
      "Basic technical drawing and interpretation",
      "Practical problem-solving",
      "Workshop maintenance",
    ],
    practical: ["Practice measuring and marking", "Identify and handle tools", "Complete supervised assembly exercises", "Carry out basic workshop activities"],
    skills: ["Tool handling", "Measurement", "Technical problem-solving", "Workshop safety"],
    careers: ["Technical assistant", "Workshop assistant", "Entry-level technical trades"],
  },
  "fashion-design-and-tailoring": {
    title: "Fashion Design and Tailoring",
    category: "Fashion, Beauty & Lifestyle",
    intro: "Develop practical fashion and garment-making skills, from fabric selection and measurements to pattern drafting, sewing, and garment finishing.",
    learn: [
      "Introduction to fashion design",
      "Fabric identification and selection",
      "Body measurements and sizing",
      "Pattern drafting and cutting",
      "Sewing machine operation",
      "Garment construction and finishing",
      "Clothing alterations and repairs",
      "Fashion illustration and design development",
      "Basic fashion business management",
    ],
    practical: ["Produce simple garments", "Practice pattern drafting", "Make traditional and casual outfits", "Complete garment alterations"],
    skills: ["Pattern drafting", "Sewing", "Garment construction", "Fashion design"],
    careers: ["Fashion designer", "Tailor", "Garment maker", "Alteration specialist", "Clothing brand owner"],
  },
  "hairdressing-and-styling": {
    title: "Hairdressing and Styling",
    category: "Fashion, Beauty & Lifestyle",
    intro: "Learn hair care and styling techniques while developing the practical skills required to provide professional hairdressing services.",
    learn: [
      "Hair types, textures, and basic hair care",
      "Hair and scalp hygiene",
      "Hair washing and conditioning",
      "Hair sectioning and preparation",
      "Braiding and plaiting techniques",
      "Hair styling and finishing",
      "Wig handling and basic installation",
      "Salon hygiene and customer service",
      "Salon business management",
    ],
    practical: ["Practice hair washing and conditioning", "Perform supervised braiding", "Practice styling techniques", "Prepare and handle wigs"],
    skills: ["Hair care", "Braiding", "Hair styling", "Salon customer service"],
    careers: ["Hair stylist", "Professional hairdresser", "Salon assistant", "Salon owner"],
  },
  "beauty-and-cosmetology": {
    title: "Beauty and Cosmetology",
    category: "Fashion, Beauty & Lifestyle",
    intro: "Develop foundational beauty-care skills in skincare, makeup, nail care, hygiene, and customer service.",
    learn: [
      "Introduction to beauty and cosmetology",
      "Skin types and basic skincare",
      "Personal hygiene and sanitation",
      "Facial care fundamentals",
      "Makeup tools and product knowledge",
      "Day, evening, and event makeup",
      "Nail care and basic manicure techniques",
      "Beauty product handling",
      "Client consultation and salon management",
    ],
    practical: ["Practice basic skincare routines", "Perform supervised makeup applications", "Practice basic manicure services", "Prepare beauty service plans"],
    skills: ["Makeup application", "Skincare fundamentals", "Nail care", "Beauty customer service"],
    careers: ["Makeup artist", "Beauty therapist", "Nail technician", "Beauty consultant", "Beauty business owner"],
  },
  monogramming: {
    title: "Monogramming",
    category: "Fashion, Beauty & Lifestyle",
    intro: "Learn how to personalize fabric products using lettering, embroidery, and monogramming techniques for individuals and businesses.",
    learn: [
      "Introduction to monogramming and personalization",
      "Lettering, fonts, and design placement",
      "Fabric and material selection",
      "Introduction to embroidery and monogramming machines",
      "Machine setup and operation",
      "Design preparation and digitization fundamentals",
      "Embroidery techniques and finishing",
      "Quality control and product pricing",
    ],
    practical: ["Personalize shirts", "Customize uniforms and caps", "Practice towel and bag embroidery", "Prepare personalized gift products"],
    skills: ["Embroidery", "Design placement", "Machine operation", "Product finishing"],
    careers: ["Monogramming specialist", "Embroidery operator", "Uniform customization business", "Personalized gift business"],
  },
  "welding-and-fabrication": {
    title: "Welding and Fabrication",
    category: "Engineering & Technical Trades",
    intro: "Develop foundational metalworking, welding, and fabrication skills through supervised workshop training and practical exercises.",
    learn: [
      "Workshop safety and personal protective equipment",
      "Introduction to metals and material identification",
      "Measurement, marking, and cutting",
      "Welding principles and processes",
      "Arc welding fundamentals",
      "Joint preparation and assembly",
      "Welding defects and basic inspection",
      "Grinding, finishing, and fabrication",
      "Interpretation of basic engineering drawings",
    ],
    practical: ["Produce simple welded joints", "Fabricate basic metal frames", "Practice cutting and grinding", "Construct simple brackets and structures"],
    skills: ["Metal preparation", "Welding fundamentals", "Fabrication", "Workshop safety"],
    careers: ["Welder", "Fabrication technician", "Workshop operator", "Fabrication business owner"],
  },
  "automobile-repair": {
    title: "Automobile Repair",
    category: "Engineering & Technical Trades",
    intro: "Understand vehicle systems and develop practical skills in basic vehicle servicing, inspection, fault identification, and maintenance.",
    learn: [
      "Introduction to vehicle systems",
      "Engine components and operation",
      "Lubrication and cooling systems",
      "Fuel and ignition systems",
      "Brake and suspension systems",
      "Steering and transmission fundamentals",
      "Automotive electrical systems",
      "Vehicle inspection and troubleshooting",
      "Preventive maintenance and servicing",
    ],
    practical: ["Perform basic vehicle servicing", "Inspect vehicle components", "Identify common vehicle faults", "Practice supervised maintenance tasks"],
    skills: ["Vehicle inspection", "Basic diagnostics", "Servicing", "Automotive maintenance"],
    careers: ["Automobile technician", "Mechanic", "Vehicle maintenance assistant", "Auto repair workshop owner"],
  },
  "building-and-construction": {
    title: "Building and Construction",
    category: "Engineering & Technical Trades",
    intro: "Learn the fundamentals of building construction, construction materials, site safety, measurement, masonry, and finishing.",
    learn: [
      "Introduction to building construction",
      "Construction materials and their uses",
      "Site safety and protective equipment",
      "Measurement and setting out",
      "Foundation and masonry fundamentals",
      "Block laying and plastering",
      "Basic concrete mixing and application",
      "Reading simple building drawings",
      "Finishing and maintenance",
    ],
    practical: ["Practice site measurement", "Complete supervised block-laying exercises", "Practice plastering", "Carry out basic construction activities"],
    skills: ["Measurement", "Masonry fundamentals", "Material handling", "Construction safety"],
    careers: ["Mason", "Construction technician", "Site assistant", "Building maintenance service provider"],
  },
  "crop-production": {
    title: "Crop Production",
    category: "Agriculture & Agribusiness",
    intro: "Understand the processes involved in growing crops, from soil preparation and planting to crop management, harvesting, and farm records.",
    learn: [
      "Introduction to crop production",
      "Soil preparation and management",
      "Seed selection and planting",
      "Nursery establishment and transplanting",
      "Crop nutrition and fertilizer application",
      "Weed, pest, and disease management",
      "Irrigation and water management",
      "Harvesting and post-harvest handling",
      "Farm planning and record keeping",
    ],
    practical: ["Establish a demonstration crop plot", "Practice seed planting", "Monitor crop growth", "Maintain farm production records"],
    skills: ["Crop management", "Soil preparation", "Planting", "Farm record keeping"],
    careers: ["Crop farmer", "Farm supervisor", "Agricultural entrepreneur", "Produce supplier"],
  },
  "livestock-production": {
    title: "Livestock Production",
    category: "Agriculture & Agribusiness",
    intro: "Develop knowledge of livestock farming, including animal housing, feeding, health, hygiene, breeding fundamentals, and farm management.",
    learn: [
      "Introduction to livestock farming",
      "Types and breeds of livestock",
      "Housing and farm management",
      "Animal feeding and nutrition",
      "Animal health and hygiene",
      "Disease prevention and biosecurity",
      "Breeding and reproduction fundamentals",
      "Livestock handling and welfare",
      "Farm records and business planning",
    ],
    practical: ["Practice livestock feeding", "Observe animal health", "Participate in housing management", "Maintain basic farm records"],
    skills: ["Animal care", "Livestock feeding", "Farm hygiene", "Livestock management"],
    careers: ["Livestock farmer", "Poultry operator", "Livestock farm assistant", "Animal production entrepreneur"],
  },
  "agriculture-value-chain-training": {
    title: "Agriculture Value Chain Training",
    category: "Agriculture & Agribusiness",
    intro: "Explore how agricultural products move from production to processing, storage, packaging, distribution, and the marketplace.",
    learn: [
      "Understanding agricultural value chains",
      "Agricultural produce handling",
      "Sorting, grading, and packaging",
      "Food processing and preservation fundamentals",
      "Storage and inventory management",
      "Agricultural transportation and distribution",
      "Market research and customer identification",
      "Agricultural product marketing",
      "Agribusiness planning and financial records",
    ],
    practical: ["Develop a simple value-added agricultural product", "Practice sorting and grading", "Prepare product packaging", "Create a basic marketing plan"],
    skills: ["Produce handling", "Packaging", "Market research", "Agribusiness planning"],
    careers: ["Agro-processing entrepreneur", "Agricultural produce distributor", "Packaging business owner", "Agribusiness operator"],
  },
  photography: {
    title: "Photography",
    category: "Creative Media & Photography",
    intro: "Develop creative and technical photography skills, including camera operation, composition, lighting, editing, and professional presentation.",
    learn: [
      "Introduction to photography",
      "Camera types and components",
      "Exposure, aperture, shutter speed, and ISO",
      "Composition and framing",
      "Lighting techniques",
      "Portrait and product photography",
      "Event photography fundamentals",
      "Photo editing and image enhancement",
      "Photography business and client management",
    ],
    practical: ["Produce portrait photographs", "Practice product photography", "Complete outdoor photography exercises", "Build a basic photography portfolio"],
    skills: ["Camera operation", "Composition", "Lighting", "Photo editing"],
    careers: ["Professional photographer", "Event photographer", "Product photographer", "Photography business owner"],
  },
  cinematography: {
    title: "Cinematography",
    category: "Creative Media & Photography",
    intro: "Learn the fundamentals of video production, camera operation, lighting, sound, shot planning, and post-production.",
    learn: [
      "Introduction to video production",
      "Camera operation and settings",
      "Shot composition and camera angles",
      "Lighting for video",
      "Audio recording fundamentals",
      "Storyboarding and shot planning",
      "Video recording techniques",
      "Video editing and post-production",
      "Production planning and teamwork",
    ],
    practical: ["Produce a short video", "Record an interview", "Create a promotional video", "Develop a simple documentary-style project"],
    skills: ["Camera operation", "Video production", "Lighting", "Video editing"],
    careers: ["Videographer", "Camera operator", "Video editor", "Content creator", "Media production business owner"],
  },
  "furniture-design": {
    title: "Furniture Design",
    category: "Furniture & Wood Technology",
    intro: "Develop the skills to plan, design, and construct furniture while learning about materials, measurements, tools, assembly, and finishing.",
    learn: [
      "Introduction to furniture design",
      "Furniture types and construction principles",
      "Measurement and design planning",
      "Material selection",
      "Furniture drawings and dimensions",
      "Hand tools and woodworking machines",
      "Furniture assembly and joining",
      "Upholstery and finishing fundamentals",
      "Product costing and business management",
    ],
    practical: ["Design a simple stool", "Construct a basic table", "Build a simple shelf", "Practice furniture assembly and finishing"],
    skills: ["Furniture planning", "Woodworking", "Assembly", "Product finishing"],
    careers: ["Furniture maker", "Furniture designer", "Workshop technician", "Furniture business owner"],
  },
  "wood-technology": {
    title: "Wood Technology",
    category: "Furniture & Wood Technology",
    intro: "Understand wood materials and develop practical woodworking skills in timber preparation, cutting, shaping, joining, treatment, and finishing.",
    learn: [
      "Introduction to wood and timber",
      "Types and properties of wood",
      "Timber selection and preparation",
      "Wood measurement and marking",
      "Hand tools and woodworking equipment",
      "Cutting, shaping, and joining",
      "Wood treatment and preservation",
      "Sanding and finishing",
      "Workshop safety and maintenance",
    ],
    practical: ["Produce simple wooden products", "Practice different wood joints", "Complete supervised cutting exercises", "Practice wood finishing"],
    skills: ["Timber preparation", "Woodworking", "Joining", "Wood finishing"],
    careers: ["Woodworker", "Carpenter", "Woodworking technician", "Wood product business owner"],
  },
  entrepreneurship: {
    title: "Entrepreneurship",
    category: "Entrepreneurship & Business Development",
    intro: "Build the knowledge and confidence to identify business opportunities, develop ideas, plan businesses, and take practical steps toward self-employment.",
    learn: [
      "Introduction to entrepreneurship",
      "Identifying business opportunities",
      "Business idea development",
      "Market research and customer identification",
      "Business model development",
      "Business registration and basic compliance awareness",
      "Business budgeting and financial management",
      "Marketing and sales",
      "Business planning and growth",
    ],
    practical: ["Develop a business idea", "Conduct basic market research", "Prepare a simple business plan", "Present a business pitch"],
    skills: ["Opportunity identification", "Business planning", "Financial awareness", "Marketing"],
    careers: ["Small business owner", "Startup founder", "Self-employed professional", "Entrepreneur"],
  },
  "business-development": {
    title: "Business Development",
    category: "Entrepreneurship & Business Development",
    intro: "Learn how businesses identify growth opportunities, build customer relationships, improve operations, and develop strategies for sustainable growth.",
    learn: [
      "Introduction to business development",
      "Business operations and management",
      "Customer relationship management",
      "Sales and negotiation",
      "Marketing strategy",
      "Business communication and networking",
      "Business proposals and presentations",
      "Financial planning and performance tracking",
      "Business growth and expansion strategies",
    ],
    practical: ["Prepare a business proposal", "Develop a customer acquisition plan", "Practice a sales presentation", "Create a basic business growth strategy"],
    skills: ["Business communication", "Sales", "Customer management", "Business planning"],
    careers: ["Business development assistant", "Sales executive", "Business consultant", "Business operations assistant"],
  },
};

type Programme = (typeof programmes)[keyof typeof programmes];

export function generateStaticParams() {
  return Object.keys(programmes).map((slug) => ({ slug }));
}

export default async function ProgrammePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programme = programmes[slug as keyof typeof programmes] as Programme | undefined;

  if (!programme) notFound();

  const sections = [
    {
      title: "What You Will Learn",
      icon: BookOpen,
      items: programme.learn,
    },
    {
      title: "Practical Training",
      icon: Wrench,
      items: programme.practical,
    },
    {
      title: "Skills You Will Develop",
      icon: Lightbulb,
      items: programme.skills,
    },
    {
      title: "Career Opportunities",
      icon: BriefcaseBusiness,
      items: programme.careers,
    },
  ];

  return (
    <main className="bg-white">
      <section className="relative isolate overflow-hidden bg-white px-5 py-20 text-[#003D29] md:py-28">
        {/* Interactive background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <ReactiveParticles />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/programmes"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#005638]"
          >
            <ArrowLeft size={17} />
            All programmes
          </Link>

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#B47A12]">
            {programme.category}
          </p>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-[#003D29] md:text-6xl">
            {programme.title}
          </h1>

          <p className="mt-7 max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
            {programme.intro}
          </p>

          <Link
            href="/register"
            className="mt-9 inline-flex items-center gap-3 rounded-md bg-[#005638] px-7 py-4 font-semibold text-white transition hover:bg-[#003D29]"
          >
            Apply for this programme
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#B47A12]">
              Programme Overview
            </p>
            <h2 className="text-3xl font-bold text-[#003D29] md:text-4xl">
              Build practical skills for the future.
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              This programme outline presents the proposed learning areas and
              practical activities for management review. Training delivery
              should be aligned with the Centre&apos;s approved curriculum,
              instructors, and available facilities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <article
                  key={section.title}
                  className="rounded-xl border border-gray-200 bg-[#FAFBF9] p-7 md:p-9"
                >
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-[#E9A323]/15 text-[#B47A12]">
                      <Icon size={23} />
                    </div>
                    <h3 className="text-xl font-bold text-[#003D29]">
                      {section.title}
                    </h3>
                  </div>

                  <ul className="space-y-4">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-3 text-gray-600">
                        <CheckCircle2
                          size={19}
                          className="mt-0.5 shrink-0 text-[#B47A12]"
                        />
                        <span className="leading-7">{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7F4] px-5 py-16 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#B47A12]">
              <GraduationCap size={19} />
              Start learning
            </div>
            <h2 className="text-3xl font-bold text-[#003D29] md:text-4xl">
              Ready to develop your skills?
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Take the next step towards building your skills and exploring new
              opportunities with Baruten Innovation Centre.
            </p>
          </div>

          <Link
            href="/register"
            className="inline-flex shrink-0 items-center gap-3 rounded-md bg-[#005638] px-7 py-4 font-semibold text-white transition hover:bg-[#003D29]"
          >
            Apply Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
