import { motion } from 'framer-motion';

interface ToolkitItem {
  id: string;
  label: string;
}

const TOOLKIT_ITEMS: ToolkitItem[] = [
  { id: 'pixel-coffee', label: 'Build & Brew' },
  { id: 'github', label: 'GitHub' },
  { id: 'openai', label: 'OpenAI / LLMs' },
  { id: 'python', label: 'Python' },
];

export function ToolkitIcons() {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3 pt-1">
      {TOOLKIT_ITEMS.map((item, idx) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 10, scale: 0.85 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            type: 'spring',
            stiffness: 340,
            damping: 18,
            delay: 0.15 + idx * 0.06,
          }}
          whileHover={{ y: -4, scale: 1.15 }}
          className="group relative flex items-center justify-center w-8 h-8 cursor-pointer"
          title={item.label}
        >
          {item.id === 'pixel-coffee' && (
            <img
              src="/assets/pixel-coffee.png"
              alt="Pixel coffee buddy at laptop"
              className="w-8 h-8 object-contain"
            />
          )}
          {item.id === 'github' && <GitHubOctocatIcon className="w-7 h-7 text-[#141414]" />}
          {item.id === 'openai' && <OpenAIRosetteIcon className="w-7 h-7 text-[#141414]" />}
          {item.id === 'python' && <PythonLogoIcon className="w-7 h-7" />}

          {/* Micro tooltip */}
          <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#141414] px-1.5 py-0.5 text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
            {item.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

export function GitHubOctocatIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function OpenAIRosetteIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  );
}

export function PythonLogoIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 255" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pyBlue" x1="12.96%" y1="12.04%" x2="79.64%" y2="78.01%">
          <stop offset="0%" stopColor="#387EB8" />
          <stop offset="100%" stopColor="#366994" />
        </linearGradient>
        <linearGradient id="pyYellow" x1="19.13%" y1="20.58%" x2="90.74%" y2="88.43%">
          <stop offset="0%" stopColor="#FFE052" />
          <stop offset="100%" stopColor="#FFC331" />
        </linearGradient>
      </defs>
      <path
        d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.557 34.475-33.319V33.97S194.67.072 126.916.072zM92.802 19.66a11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13 11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.13z"
        fill="url(#pyBlue)"
      />
      <path
        d="M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.127H127.6v-8.745h86.441s41.486 4.705 41.486-60.712c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21h-61.362s-34.475-.557-34.475 33.32v56.013s-5.235 33.897 62.518 33.897zm34.114-19.586a11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.131 11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13z"
        fill="url(#pyYellow)"
      />
    </svg>
  );
}

export function LinkedInBadgeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        fill="#FFFFFF"
        d="M6.94 8.5H4.2V18.5H6.94V8.5ZM5.57 4.25C4.68 4.25 4 4.96 4 5.83C4 6.7 4.68 7.41 5.57 7.41C6.45 7.41 7.14 6.7 7.14 5.83C7.14 4.96 6.45 4.25 5.57 4.25ZM19.5 12.66C19.5 9.69 17.92 8.27 15.81 8.27C14.11 8.27 13.34 9.2 12.92 9.86V8.5H10.22C10.26 9.31 10.22 18.5 10.22 18.5H12.92V12.92C12.92 12.61 12.94 12.31 13.04 12.09C13.28 11.49 13.84 10.87 14.79 10.87C16.01 10.87 16.51 11.8 16.51 13.17V18.5H19.5V12.66Z"
      />
    </svg>
  );
}

export function GmailBadgeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M3 7.5V18.5C3 19.33 3.67 20 4.5 20H7V11.2L3 8.2V7.5Z" />
      <path fill="#34A853" d="M21 7.5V18.5C21 19.33 20.33 20 19.5 20H17V11.2L21 8.2V7.5Z" />
      <path fill="#FBBC05" d="M17 11.2V5.5L21 8.5V7.5C21 6.08 19.38 5.26 18.25 6.11L17 7.05V11.2Z" />
      <path fill="#EA4335" d="M7 11.2L12 14.95L17 11.2V7.05L12 10.8L7 7.05V11.2Z" />
      <path fill="#C5221F" d="M3 7.5V8.5L7 11.5V7.05L5.75 6.11C4.62 5.26 3 6.08 3 7.5Z" />
    </svg>
  );
}
