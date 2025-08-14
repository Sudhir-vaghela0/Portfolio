import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  Server,
  Code2,
  Database,
  Terminal,
  Globe,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
  Menu,
  X,
  Check,
  ArrowRight,
} from "lucide-react";
import { SiReact, SiNextdotjs, SiDotnet } from "react-icons/si";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState<ContactForm>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { toast } = useToast();

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    setContactForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (
      !contactForm.name ||
      !contactForm.email ||
      !contactForm.subject ||
      !contactForm.message
    ) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contactForm.email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "Message Sent!",
      description: "Thank you for your message. I'll get back to you soon.",
    });

    // Reset form
    setContactForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll(".skill-card, .project-card");
      elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add("animate-fade-in-up");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Run once on load

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const skills = [
    {
      icon: <Globe className="text-2xl text-white" />,
      title: "SharePoint Development",
      description:
        "Custom web parts, workflows, and enterprise solutions using SharePoint Framework (SPFx)",
      tags: ["SPFx", "SharePoint Online", "Office 365"],
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: <SiReact className="text-2xl text-white" />,
      title: "React.js Development",
      description:
        "Building interactive user interfaces with modern React patterns and state management",
      tags: ["React 18", "Redux", "Context API"],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: <SiNextdotjs className="text-2xl text-white" />,
      title: "Next.js Development",
      description:
        "Full-stack React applications with server-side rendering and optimal performance",
      tags: ["SSR/SSG", "API Routes", "TypeScript"],
      gradient: "from-gray-700 to-black",
    },
    {
      icon: <SiDotnet className="text-2xl text-white" />,
      title: "ASP.NET Development",
      description:
        "Backend development with .NET Core, Web APIs, and enterprise-grade applications",
      tags: [".NET Core", "Web API", "Entity Framework"],
      gradient: "from-purple-600 to-blue-600",
    },
    {
      icon: <Terminal className="text-2xl text-white" />,
      title: "PowerShell Automation",
      description:
        "Automation scripts, system administration, and DevOps workflows",
      tags: ["PowerShell 7", "Azure", "Automation"],
      gradient: "from-blue-600 to-indigo-600",
    },
    {
      icon: <Database className="text-2xl text-white" />,
      title: "Additional Technologies",
      description:
        "Supporting tools and frameworks for complete development solutions",
      tags: ["SQL Server", "Azure", "Git"],
      gradient: "from-green-600 to-teal-600",
    },
  ];

  const projects = [
    {
      title: "SharePoint Enterprise Dashboard",
      description:
        "Custom SharePoint solution with real-time analytics, automated workflows, and responsive design. Built with SPFx and integrated with Microsoft Graph API.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: [
        { name: "SharePoint", color: "bg-yellow-500/20 text-yellow-400" },
        { name: "SPFx", color: "bg-blue-500/20 text-blue-400" },
        { name: "Microsoft Graph", color: "bg-green-500/20 text-green-400" },
        { name: "PowerShell", color: "bg-purple-500/20 text-purple-400" },
      ],
    },
    {
      title: "React Task Management App",
      description:
        "Full-featured task management application built with React, featuring real-time updates, drag-and-drop functionality, and team collaboration features.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: [
        { name: "React", color: "bg-blue-500/20 text-blue-400" },
        { name: "Redux", color: "bg-purple-500/20 text-purple-400" },
        { name: "Node.js", color: "bg-green-500/20 text-green-400" },
        { name: "Socket.io", color: "bg-yellow-500/20 text-yellow-400" },
      ],
    },
    {
      title: "Next.js E-commerce Platform",
      description:
        "Modern e-commerce platform with server-side rendering, payment integration, and admin dashboard. Optimized for performance and SEO.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: [
        { name: "Next.js", color: "bg-gray-700/50 text-gray-300" },
        { name: "TypeScript", color: "bg-blue-500/20 text-blue-400" },
        { name: "Stripe", color: "bg-green-500/20 text-green-400" },
        { name: "Prisma", color: "bg-purple-500/20 text-purple-400" },
      ],
    },
    {
      title: "ASP.NET Enterprise API",
      description:
        "Scalable REST API built with ASP.NET Core, featuring JWT authentication, automated deployment, and comprehensive documentation.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      tags: [
        { name: "ASP.NET Core", color: "bg-purple-500/20 text-purple-400" },
        { name: "Entity Framework", color: "bg-blue-500/20 text-blue-400" },
        { name: "SQL Server", color: "bg-green-500/20 text-green-400" },
        { name: "Docker", color: "bg-orange-500/20 text-orange-400" },
      ],
    },
  ];

  return (
    <div className="bg-portfolio-dark text-white font-inter overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-portfolio-dark/90 backdrop-blur-sm border-b border-gray-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold gradient-text">
                Sudhir's Portfolio
              </span>
            </div>
            <div className="hidden md:block">
              <div className="flex items-center space-x-8">
                <button
                  onClick={() => scrollToSection("home")}
                  className="hover:text-portfolio-primary transition-colors duration-200"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("skills")}
                  className="hover:text-portfolio-primary transition-colors duration-200"
                >
                  Skills
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="hover:text-portfolio-primary transition-colors duration-200"
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-portfolio-primary transition-colors duration-200"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-portfolio-primary transition-colors duration-200"
                >
                  Contact
                </button>
              </div>
            </div>
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white"
              >
                {isMenuOpen ? (
                  <X className="text-xl" />
                ) : (
                  <Menu className="text-xl" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-portfolio-dark/95 backdrop-blur-sm border-b border-gray-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button
                onClick={() => scrollToSection("home")}
                className="block px-3 py-2 text-base font-medium hover:text-portfolio-primary transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="block px-3 py-2 text-base font-medium hover:text-portfolio-primary transition-colors"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="block px-3 py-2 text-base font-medium hover:text-portfolio-primary transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block px-3 py-2 text-base font-medium hover:text-portfolio-primary transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block px-3 py-2 text-base font-medium hover:text-portfolio-primary transition-colors"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-portfolio-primary/10 via-transparent to-portfolio-secondary/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                Hi, I'm a<span className="gradient-text"> Full-Stack</span>
                <br />
                Developer
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl">
                Specialized in SharePoint development, React.js, Next.js,
                ASP.NET, and PowerShell automation. Building modern web
                applications and enterprise solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => scrollToSection("projects")}
                  className="bg-portfolio-primary hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200"
                  size="lg"
                >
                  View My Work
                </Button>
                <Button
                  variant="outline"
                  onClick={() => scrollToSection("contact")}
                  className="border border-gray-600 hover:border-portfolio-primary text-black hover:text-gray-800 px-8 py-4 rounded-lg font-semibold transition-all duration-200"
                  size="lg"
                >
                  Get In Touch
                </Button>
              </div>
            </div>
            <div className="animate-fade-in hidden lg:block">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-portfolio-primary/20 to-portfolio-secondary/20 rounded-full blur-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                <Card className="relative z-10 bg-portfolio-surface rounded-2xl border border-gray-800">
                  <CardContent className="p-8">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="font-mono text-sm text-gray-300">
                        <div className="text-portfolio-primary">const</div>
                        <div className="ml-4">developer = {`{`}</div>
                        <div className="ml-8">
                          name: '
                          <span className="text-yellow-400">
                            Full-Stack Developer
                          </span>
                          ',
                        </div>
                        <div className="ml-8">skills: [</div>
                        <div className="ml-12 text-green-400">
                          'SharePoint', 'React.js',
                        </div>
                        <div className="ml-12 text-green-400">
                          'Next.js', 'ASP.NET',
                        </div>
                        <div className="ml-12 text-green-400">'PowerShell'</div>
                        <div className="ml-8">],</div>
                        <div className="ml-8">
                          passion: '
                          <span className="text-purple-400">
                            Creating Solutions
                          </span>
                          '
                        </div>
                        <div className="ml-4">{`};`}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-portfolio-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text">
              Technical Skills
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Expertise in modern web technologies and enterprise solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <Card
                key={index}
                className={`skill-card bg-portfolio-surface border border-gray-800 rounded-xl text-center transition-all duration-300 hover:border-portfolio-primary/50`}
              >
                <CardContent className="p-8">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${skill.gradient} rounded-xl flex items-center justify-center mx-auto mb-6`}
                  >
                    {skill.icon}
                  </div>
                  <h3 className="text-white text-xl font-semibold mb-4">
                    {skill.title}
                  </h3>
                  <p className="text-gray-400 mb-6">{skill.description}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {skill.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="bg-blue-200 px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              A collection of projects showcasing my expertise across different
              technologies
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="project-card bg-portfolio-surface border border-gray-800 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-white text-2xl font-bold">
                      {project.title}
                    </h3>
                    <div className="flex gap-2">
                      <button className="text-gray-400 hover:text-white transition-colors">
                        <ExternalLink className="h-5 w-5" />
                      </button>
                      <button className="text-gray-400 hover:text-white transition-colors">
                        <Github className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`${tag.color} px-3 py-1 rounded-full text-sm`}
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button className="bg-portfolio-primary hover:bg-blue-600 text-white transition-colors flex-1">
                      View Project
                    </Button>
                    <Button
                      variant="outline"
                      className="border border-gray-600 hover:border-portfolio-primary bg-blue-200 text-gray-700 hover:text-gray-600 transition-colors"
                    >
                      Case Study
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* <div className="text-center mt-12">
            <Button
              variant="outline"
              className="inline-flex items-center gap-2 bg-portfolio-surface border border-gray-600 hover:border-portfolio-primary text-gray-300 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div> */}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-portfolio-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 gradient-text">
                About Me
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                I'm a passionate full-stack developer with expertise in
                SharePoint development, modern web technologies, and enterprise
                solutions. With a strong background in both frontend and backend
                development, I create scalable applications that solve
                real-world problems.
              </p>
              <p className="text-lg text-gray-300 mb-8">
                My journey in development started with a fascination for
                creating digital solutions that make a difference. I specialize
                in SharePoint customizations, React applications, and .NET
                development, always staying current with the latest industry
                trends and best practices.
              </p>

              <div className="grid sm:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-portfolio-primary">
                    Frontend Focus
                  </h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-green-400" />
                      <span>React.js & Next.js</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-green-400" />
                      <span>SharePoint SPFx</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-green-400" />
                      <span>Responsive Design</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-green-400" />
                      <span>TypeScript</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-portfolio-secondary">
                    Backend Focus
                  </h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-green-400" />
                      <span>ASP.NET Core</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-green-400" />
                      <span>PowerShell Automation</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-green-400" />
                      <span>Database Design</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 text-green-400" />
                      <span>Cloud Solutions</span>
                    </li>
                  </ul>
                </div>
              </div>

              <Button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 bg-portfolio-primary hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200"
              >
                <span>Let's Work Together</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=800"
                  alt="Professional developer portrait"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-portfolio-primary to-portfolio-secondary rounded-full blur-2xl opacity-30"></div>
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-gradient-to-br from-portfolio-secondary to-portfolio-primary rounded-full blur-2xl opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 gradient-text">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Ready to discuss your next project? I'd love to hear from you and
              explore how we can work together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-portfolio-primary/20 rounded-lg flex items-center justify-center">
                    <Mail className="text-portfolio-primary text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-gray-300">your.email@example.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-portfolio-secondary/20 rounded-lg flex items-center justify-center">
                    <Phone className="text-portfolio-secondary text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Phone</h4>
                    <p className="text-gray-300">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <MapPin className="text-green-400 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Location</h4>
                    <p className="text-gray-300">Your City, Country</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-semibold mb-4">Follow Me</h4>
                <div className="flex gap-4">
                  <button className="w-12 h-12 bg-portfolio-surface border border-gray-700 hover:border-portfolio-primary rounded-lg flex items-center justify-center transition-colors">
                    <Linkedin className="text-blue-400" />
                  </button>
                  <button className="w-12 h-12 bg-portfolio-surface border border-gray-700 hover:border-portfolio-primary rounded-lg flex items-center justify-center transition-colors">
                    <Github className="text-gray-300" />
                  </button>
                  <button className="w-12 h-12 bg-portfolio-surface border border-gray-700 hover:border-portfolio-primary rounded-lg flex items-center justify-center transition-colors">
                    <Twitter className="text-blue-400" />
                  </button>
                </div>
              </div>
            </div>

            <Card className="bg-portfolio-surface border border-gray-800 rounded-2xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label
                      htmlFor="name"
                      className="block text-sm font-medium mb-2 text-white"
                    >
                      Full Name
                    </Label>
                    <Input
                      type="text"
                      id="name"
                      value={contactForm.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      required
                      className="w-full px-4 py-3 bg-portfolio-dark border border-gray-700 rounded-lg focus:ring-2 focus:ring-portfolio-primary focus:border-transparent transition-all duration-200 text-white placeholder:text-gray-400"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2 text-white"
                    >
                      Email Address
                    </Label>
                    <Input
                      type="email"
                      id="email"
                      value={contactForm.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      required
                      className="w-full px-4 py-3 bg-portfolio-dark border border-gray-700 rounded-lg focus:ring-2 focus:ring-portfolio-primary focus:border-transparent transition-all duration-200 text-white placeholder:text-gray-400"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="subject"
                      className="block text-sm font-medium mb-2 text-white"
                    >
                      Subject
                    </Label>
                    <Input
                      type="text"
                      id="subject"
                      value={contactForm.subject}
                      onChange={(e) =>
                        handleInputChange("subject", e.target.value)
                      }
                      required
                      className="w-full px-4 py-3 bg-portfolio-dark border border-gray-700 rounded-lg focus:ring-2 focus:ring-portfolio-primary focus:border-transparent transition-all duration-200 text-white placeholder:text-gray-400"
                      placeholder="Project inquiry"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="message"
                      className="block text-sm font-medium mb-2 text-white"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) =>
                        handleInputChange("message", e.target.value)
                      }
                      required
                      className="w-full px-4 py-3 bg-portfolio-dark border border-gray-700 rounded-lg focus:ring-2 focus:ring-portfolio-primary focus:border-transparent transition-all duration-200 text-white placeholder:text-gray-400 resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-portfolio-primary hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 focus:ring-2 focus:ring-portfolio-primary focus:ring-offset-2 focus:ring-offset-portfolio-dark"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-portfolio-surface border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400 mb-4">
              © 2024 Full-Stack Developer Portfolio. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Built with React.js, Next.js, and modern web technologies
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
