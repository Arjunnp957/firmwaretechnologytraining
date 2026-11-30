import { useState } from 'react'
import {
  Code2,
  Terminal,
  Cpu,
  Layers,
  Database,
  Server,
  Globe,
  Shield,
  Cloud,
  Radio,
  Wifi,
  Smartphone,
  Laptop,
  Palette,
  PenTool,
  CheckCircle2,
  Send,
  Camera,
  Boxes,
  Search,
  Target,
  TrendingUp,
  Flame,
  Wrench,
  HardDrive,
} from 'lucide-react'

// All 18 courses with exactly 2 tech stacks each (Total = 36 tech stacks)
const TECH_RAIN_ITEMS = [
  // 1. Full Stack Development
  {
    name: 'MongoDB',
    course: 'Full Stack Dev',
    color: '#15803D',
    bgColor: '#DCFCE7',
    icon: Database,
    left: 3,
    duration: 11,
    delay: -3.2,
    depth: 'foreground',
  },
  {
    name: 'Node.js',
    course: 'Full Stack Dev',
    color: '#16A34A',
    bgColor: '#DCFCE7',
    icon: Server,
    left: 28,
    duration: 15,
    delay: -8.5,
    depth: 'midground',
  },

  // 2. Front-End Development with React
  {
    name: 'React',
    course: 'Front-End React',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    icon: Code2,
    left: 55,
    duration: 10,
    delay: -1.7,
    depth: 'foreground',
  },
  {
    name: 'JavaScript',
    course: 'Front-End React',
    color: '#D97706',
    bgColor: '#FEF3C7',
    icon: Terminal,
    left: 82,
    duration: 16,
    delay: -11.2,
    depth: 'midground',
  },

  // 3. Python Full Stack Development
  {
    name: 'Python',
    course: 'Python Full Stack',
    color: '#2563EB',
    bgColor: '#DBEAFE',
    icon: Terminal,
    left: 12,
    duration: 12,
    delay: -6.4,
    depth: 'foreground',
  },
  {
    name: 'Django',
    course: 'Python Full Stack',
    color: '#059669',
    bgColor: '#D1FAE5',
    icon: Layers,
    left: 38,
    duration: 19,
    delay: -14.1,
    depth: 'background',
  },

  // 4. Data Analytics
  {
    name: 'Power BI',
    course: 'Data Analytics',
    color: '#D97706',
    bgColor: '#FEF3C7',
    icon: TrendingUp,
    left: 67,
    duration: 14,
    delay: -7.8,
    depth: 'midground',
  },
  {
    name: 'SQL',
    course: 'Data Analytics',
    color: '#2563EB',
    bgColor: '#DBEAFE',
    icon: Database,
    left: 91,
    duration: 10.5,
    delay: -2.9,
    depth: 'foreground',
  },

  // 5. Java Full Stack Development
  {
    name: 'Java',
    course: 'Java Full Stack',
    color: '#EA580C',
    bgColor: '#FFEDD5',
    icon: Code2,
    left: 7,
    duration: 13,
    delay: -5.1,
    depth: 'foreground',
  },
  {
    name: 'Spring Boot',
    course: 'Java Full Stack',
    color: '#16A34A',
    bgColor: '#DCFCE7',
    icon: Layers,
    left: 45,
    duration: 17,
    delay: -12.3,
    depth: 'midground',
  },

  // 6. Network Engineering
  {
    name: 'Cisco Routing',
    course: 'Network Engineering',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    icon: Radio,
    left: 74,
    duration: 11.5,
    delay: -4.0,
    depth: 'foreground',
  },
  {
    name: 'Wireshark',
    course: 'Network Engineering',
    color: '#0EA5E9',
    bgColor: '#E0F2FE',
    icon: Wifi,
    left: 21,
    duration: 20,
    delay: -15.8,
    depth: 'background',
  },

  // 7. Cloud Computing Essentials
  {
    name: 'AWS Cloud',
    course: 'Cloud Computing',
    color: '#EA580C',
    bgColor: '#FFEDD5',
    icon: Cloud,
    left: 50,
    duration: 9.5,
    delay: -0.8,
    depth: 'foreground',
  },
  {
    name: 'Azure',
    course: 'Cloud Computing',
    color: '#2563EB',
    bgColor: '#DBEAFE',
    icon: Globe,
    left: 86,
    duration: 15.5,
    delay: -9.4,
    depth: 'midground',
  },

  // 8. Cyber Security Essentials
  {
    name: 'Kali Linux',
    course: 'Cyber Security',
    color: '#4F46E5',
    bgColor: '#EEF2FF',
    icon: Shield,
    left: 16,
    duration: 18,
    delay: -13.6,
    depth: 'background',
  },
  {
    name: 'Ethical Hacking',
    course: 'Cyber Security',
    color: '#E11D48',
    bgColor: '#FFE4E6',
    icon: Shield,
    left: 62,
    duration: 12.5,
    delay: -6.0,
    depth: 'foreground',
  },

  // 9. UI/UX Design
  {
    name: 'Figma',
    course: 'UI/UX Design',
    color: '#9333EA',
    bgColor: '#F3E8FF',
    icon: Palette,
    left: 33,
    duration: 13.5,
    delay: -4.7,
    depth: 'foreground',
  },
  {
    name: 'Adobe XD',
    course: 'UI/UX Design',
    color: '#C026D3',
    bgColor: '#FAE8FF',
    icon: PenTool,
    left: 95,
    duration: 21,
    delay: -16.4,
    depth: 'background',
  },

  // 10. Software Testing and QA
  {
    name: 'Selenium',
    course: 'Software Testing',
    color: '#059669',
    bgColor: '#D1FAE5',
    icon: CheckCircle2,
    left: 24,
    duration: 14.5,
    delay: -8.1,
    depth: 'midground',
  },
  {
    name: 'Postman API',
    course: 'Software Testing',
    color: '#EA580C',
    bgColor: '#FFEDD5',
    icon: Send,
    left: 77,
    duration: 10.8,
    delay: -3.6,
    depth: 'foreground',
  },

  // 11. CCTV & IT Technician
  {
    name: 'IP Cameras',
    course: 'CCTV & IT Tech',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    icon: Camera,
    left: 5,
    duration: 19.5,
    delay: -14.9,
    depth: 'background',
  },
  {
    name: 'DVR / NVR',
    course: 'CCTV & IT Tech',
    color: '#475569',
    bgColor: '#F1F5F9',
    icon: HardDrive,
    left: 58,
    duration: 16.5,
    delay: -10.5,
    depth: 'midground',
  },

  // 12. DevOps Engineering
  {
    name: 'Docker',
    course: 'DevOps Engineering',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    icon: Boxes,
    left: 41,
    duration: 11.2,
    delay: -2.3,
    depth: 'foreground',
  },
  {
    name: 'Kubernetes',
    course: 'DevOps Engineering',
    color: '#4F46E5',
    bgColor: '#EEF2FF',
    icon: Server,
    left: 88,
    duration: 17.5,
    delay: -11.9,
    depth: 'midground',
  },

  // 13. Digital Marketing
  {
    name: 'Google Ads',
    course: 'Digital Marketing',
    color: '#CA8A04',
    bgColor: '#FEF9C3',
    icon: Target,
    left: 18,
    duration: 13.8,
    delay: -5.7,
    depth: 'midground',
  },
  {
    name: 'SEO Rank',
    course: 'Digital Marketing',
    color: '#059669',
    bgColor: '#D1FAE5',
    icon: Search,
    left: 70,
    duration: 11.8,
    delay: -4.3,
    depth: 'foreground',
  },

  // 14. Artificial Intelligence & Machine Learning
  {
    name: 'TensorFlow',
    course: 'AI & Machine Learning',
    color: '#EA580C',
    bgColor: '#FFEDD5',
    icon: Cpu,
    left: 47,
    duration: 10.2,
    delay: -1.4,
    depth: 'foreground',
  },
  {
    name: 'PyTorch',
    course: 'AI & Machine Learning',
    color: '#DC2626',
    bgColor: '#FEE2E2',
    icon: Flame,
    left: 80,
    duration: 18.5,
    delay: -13.1,
    depth: 'background',
  },

  // 15. Mobile Phone Technician
  {
    name: 'SMD Soldering',
    course: 'Mobile Phone Tech',
    color: '#D97706',
    bgColor: '#FEF3C7',
    icon: Wrench,
    left: 10,
    duration: 16,
    delay: -9.8,
    depth: 'midground',
  },
  {
    name: 'Motherboard',
    course: 'Mobile Phone Tech',
    color: '#2563EB',
    bgColor: '#DBEAFE',
    icon: Smartphone,
    left: 64,
    duration: 12.2,
    delay: -6.8,
    depth: 'foreground',
  },

  // 16. Graphic Design
  {
    name: 'Photoshop',
    course: 'Graphic Design',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    icon: Palette,
    left: 36,
    duration: 10.6,
    delay: -3.0,
    depth: 'foreground',
  },
  {
    name: 'Illustrator',
    course: 'Graphic Design',
    color: '#EA580C',
    bgColor: '#FFEDD5',
    icon: PenTool,
    left: 93,
    duration: 20.5,
    delay: -15.2,
    depth: 'background',
  },

  // 17. Laptop Technician
  {
    name: 'Laptop Hardware',
    course: 'Laptop Technician',
    color: '#475569',
    bgColor: '#F1F5F9',
    icon: Laptop,
    left: 26,
    duration: 14.8,
    delay: -7.4,
    depth: 'midground',
  },
  {
    name: 'Chipset Repair',
    course: 'Laptop Technician',
    color: '#4F46E5',
    bgColor: '#EEF2FF',
    icon: Cpu,
    left: 52,
    duration: 12.8,
    delay: -5.4,
    depth: 'foreground',
  },

  // 18. Linux Administration
  {
    name: 'Linux Shell',
    course: 'Linux Admin',
    color: '#334155',
    bgColor: '#F1F5F9',
    icon: Terminal,
    left: 14,
    duration: 19,
    delay: -14.5,
    depth: 'background',
  },
  {
    name: 'Bash Scripting',
    course: 'Linux Admin',
    color: '#2563EB',
    bgColor: '#DBEAFE',
    icon: Code2,
    left: 72,
    duration: 11.0,
    delay: -2.1,
    depth: 'foreground',
  },
]

export default function TechRainBackground() {
  const [activeItem, setActiveItem] = useState(null)

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Embedded Rain Animation Keyframes */}
      <style>{`
        @keyframes techRainDrop {
          0% {
            top: -90px;
            opacity: 0;
            transform: scale(var(--rain-scale, 1)) rotate(var(--rain-rot, 0deg));
          }
          10% {
            opacity: var(--rain-opacity, 0.85);
          }
          85% {
            opacity: var(--rain-opacity, 0.85);
          }
          100% {
            top: 105%;
            opacity: 0;
            transform: scale(var(--rain-scale, 1)) rotate(var(--rain-rot, 0deg));
          }
        }

        .tech-rain-stream {
          animation-name: techRainDrop;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        .tech-rain-stream:hover {
          animation-play-state: paused !important;
          z-index: 50 !important;
        }
      `}</style>

      {/* Subtle Digital Rain Streaks in Far Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {[10, 25, 40, 55, 70, 85].map((colX, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#2563EB]/40 to-transparent"
            style={{ left: `${colX}%` }}
          />
        ))}
      </div>

      {/* 36 Falling Tech Stacks Rain */}
      {TECH_RAIN_ITEMS.map((item, index) => {
        const IconComponent = item.icon
        const isSelected = activeItem?.name === item.name

        // Depth parameters
        let scale = 1.0
        let opacity = 0.92
        let zIndex = 6
        let blurClass = ''

        if (item.depth === 'midground') {
          scale = 0.85
          opacity = 0.68
          zIndex = 4
        } else if (item.depth === 'background') {
          scale = 0.72
          opacity = 0.42
          zIndex = 2
          blurClass = 'backdrop-blur-[0.5px]'
        }

        // Slight natural rotation sway
        const rotationAngle = (index % 5) - 2 // -2deg to +2deg

        return (
          <div
            key={item.name}
            onClick={() => setActiveItem(isSelected ? null : item)}
            onMouseEnter={() => setActiveItem(item)}
            onMouseLeave={() => setActiveItem(null)}
            className="tech-rain-stream group absolute pointer-events-auto cursor-pointer flex flex-col items-center"
            style={{
              left: `${item.left}%`,
              animationDuration: `${item.duration}s`,
              animationDelay: `${item.delay}s`,
              zIndex: isSelected ? 60 : zIndex,
              '--rain-scale': scale,
              '--rain-opacity': opacity,
              '--rain-rot': `${rotationAngle}deg`,
            }}
          >
            {/* Luminous Raindrop Trail / Light Stream */}
            <div
              className="w-[1.5px] h-8 sm:h-12 bg-gradient-to-t from-[#60A5FA]/60 via-[#2563EB]/25 to-transparent transition-opacity duration-300 group-hover:opacity-100"
              style={{
                opacity: item.depth === 'background' ? 0.35 : 0.6,
              }}
            />

            {/* Tech Stack Glass Badge */}
            <div
              className={`flex items-center gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border shadow-2xs transition-all duration-200 ${blurClass} ${
                isSelected
                  ? 'bg-white border-[#2563EB] shadow-md shadow-blue-500/25 scale-115 ring-2 ring-blue-400/40'
                  : 'bg-white/90 border-[#BFDBFE] group-hover:bg-white group-hover:border-[#2563EB] group-hover:shadow-md group-hover:scale-110'
              }`}
            >
              {/* Tech Icon */}
              <div
                className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-115"
                style={{
                  backgroundColor: item.bgColor,
                  color: item.color,
                }}
              >
                <IconComponent size={10} strokeWidth={2.4} />
              </div>

              {/* Tech Name */}
              <span className="text-[10px] sm:text-xs font-bold text-[#1E3A5F] tracking-tight whitespace-nowrap">
                {item.name}
              </span>

              {/* Micro Glowing Particle for Foreground Drops */}
              {item.depth === 'foreground' && (
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: item.color }}
                />
              )}
            </div>

            {/* Interactive Tooltip showing which Course this tech belongs to */}
            {isSelected && (
              <div className="absolute -top-7 px-2.5 py-0.5 rounded-md bg-[#1E3A5F] text-white text-[10px] font-medium tracking-wide shadow-xl whitespace-nowrap pointer-events-none animate-in fade-in zoom-in-95 duration-150 z-50">
                <span className="text-[#60A5FA] font-bold">Course:</span> {item.course}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
