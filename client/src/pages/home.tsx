import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import profileImg from "@assets/profile.jpg";
import { 
  SiLinkedin, 
  SiInstagram, 
  SiX, 
  SiFacebook, 
  SiGithub 
} from "react-icons/si";
import { Bot, Sparkles, Code, GraduationCap } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/mahmoudhossam24",
      icon: SiLinkedin,
      color: "bg-blue-500",
      label: "Gravida posuere"
    },
    {
      name: "Discord", 
      url: "https://discord.com/users/mahmoudotaku24",
      icon: SiFacebook,
      color: "bg-purple-500",
      label: "Mattis urna amet"
    },
    {
      name: "YouTube",
      url: "https://youtube.com/@mahmoudotaku24", 
      icon: SiInstagram,
      color: "bg-red-500",
      label: "Arcu lorem"
    },
    {
      name: "X",
      url: "https://x.com/Mahmoud_Otaku24",
      icon: SiX,
      color: "bg-gray-700",
      label: "Laoreet vulputat"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gray-900">
      {/* Background Pattern with diagonal lines */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-10">
          {/* Diagonal line patterns */}
          <div className="absolute top-0 left-0 w-full h-full"
               style={{
                 backgroundImage: `repeating-linear-gradient(
                   45deg,
                   transparent,
                   transparent 20px,
                   rgba(255,255,255,0.03) 20px,
                   rgba(255,255,255,0.03) 40px
                 ), repeating-linear-gradient(
                   -45deg,
                   transparent,
                   transparent 20px,
                   rgba(255,255,255,0.03) 20px,
                   rgba(255,255,255,0.03) 40px
                 )`
               }}>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 w-full">
          {/* Profile Card - Horizontal Layout */}
          <Card className="profile-card rounded-2xl overflow-hidden bg-gray-800/80 backdrop-blur-lg border border-gray-700/50">
            <CardContent className="p-8">
              <div className="flex items-center gap-8">
                
                {/* Left Side - Profile Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-6 mb-4">
                    {/* Profile Image */}
                    <div className="w-20 h-20 rounded-full overflow-hidden ring-2 ring-gray-600 flex-shrink-0">
                      <img 
                        src={profileImg}
                        alt="mahmoudotaku24 Profile" 
                        className="w-full h-full object-cover rounded-full"
                        data-testid="img-profile"
                      />
                    </div>
                    
                    {/* Name and Info */}
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                        ALIQUAM LOREM
                      </p>
                      <h1 className="text-3xl font-bold text-white mb-3" data-testid="text-name">
                        Mahmoud Hossam
                      </h1>
                      <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                        Scelerisque mollis iaculis commodo dolor vis metus vestibulum eget. Sapien dui diam vitae.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Side - Social Buttons */}
                <div className="flex flex-col gap-3 min-w-[200px]">
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon;
                    return (
                      <a 
                        key={index}
                        href={social.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`${social.color} h-12 rounded-full flex items-center justify-between px-4 text-white text-sm font-medium group hover:scale-105 transition-all duration-300`}
                        data-testid={`link-${social.name.toLowerCase()}`}
                      >
                        <span>{social.label}</span>
                        <div className="w-5 h-5 flex items-center justify-center">
                          <IconComponent className="text-sm" />
                        </div>
                      </a>
                    );
                  })}
                  
                  {/* AI Chat Button */}
                  <Link href="/ai-chat">
                    <Button 
                      className="gradient-gemini w-full h-12 rounded-full text-white font-medium hover:scale-105 transition-all duration-300 group relative overflow-hidden"
                      data-testid="button-ai-chat"
                    >
                      <span className="relative z-10 flex items-center justify-between w-full px-4">
                        <span>تحدث مع الذكاء الاصطناعي</span>
                        <div className="w-5 h-5 flex items-center justify-center">
                          <Bot className="text-sm" />
                        </div>
                      </span>
                    </Button>
                  </Link>
                </div>

              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-blue-500/30 rounded-full"></div>
      <div className="absolute top-40 right-16 w-1 h-1 bg-purple-500/40 rounded-full"></div>
      <div className="absolute bottom-32 left-20 w-1.5 h-1.5 bg-green-500/20 rounded-full"></div>
      <div className="absolute bottom-20 right-8 w-1 h-1 bg-red-500/30 rounded-full"></div>
    </div>
  );
}
