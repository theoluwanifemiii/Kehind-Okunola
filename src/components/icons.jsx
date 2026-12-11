// All site icons, from react-icons: Lucide (lu) for UI icons, matching the
// design's thin line style, and Font Awesome 6 (fa6) for brand marks and solid
// glyphs. Wrapped here so sizes and stroke weight stay consistent everywhere.
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuCheck,
  LuChevronUp,
  LuCopy,
  LuMusic,
  LuPlus,
  LuX,
  LuDownload,
  LuCode,
  LuGlobe,
  LuGraduationCap,
  LuLayoutGrid,
  LuMail,
  LuMapPin,
  LuMessageCircle,
  LuMic,
  LuMonitorPlay,
  LuPill,
  LuSearch,
  LuTarget,
  LuUsers,
  LuZap,
} from 'react-icons/lu'
import {
  FaBehance,
  FaCircle,
  FaForwardStep,
  FaLinkedinIn,
  FaPause,
  FaPlay,
  FaSpotify,
  FaStar,
  FaStop,
} from 'react-icons/fa6'

// Decorative by default, so hidden from screen readers.
const hidden = { 'aria-hidden': true, focusable: 'false' }

// Brands
export const LinkedInIcon = (props) => <FaLinkedinIn size={15} {...hidden} {...props} />
export const BehanceIcon = (props) => <FaBehance size={17} {...hidden} {...props} />

// Solid glyphs
export const StarIcon = (props) => <FaStar size={11} {...hidden} {...props} />
export const DotIcon = (props) => <FaCircle size={7} {...hidden} {...props} />

// Arrows and actions
export const ArrowUpRightIcon = (props) => <LuArrowUpRight size={14} strokeWidth={2} {...hidden} {...props} />
export const ArrowLeftIcon = (props) => <LuArrowLeft size={14} strokeWidth={2} {...hidden} {...props} />
export const ArrowRightIcon = (props) => <LuArrowRight size={16} strokeWidth={2} {...hidden} {...props} />
export const CheckIcon = (props) => <LuCheck size={30} strokeWidth={2.2} {...hidden} {...props} />

// Feature and contact icons
export const PillIcon = (props) => <LuPill size={22} strokeWidth={1.8} {...hidden} {...props} />
export const TargetIcon = (props) => <LuTarget size={20} strokeWidth={1.8} {...hidden} {...props} />
export const BoltIcon = (props) => <LuZap size={20} strokeWidth={1.8} {...hidden} {...props} />
export const GlobeIcon = (props) => <LuGlobe size={20} strokeWidth={1.8} {...hidden} {...props} />
export const GridIcon = (props) => <LuLayoutGrid size={20} strokeWidth={1.8} {...hidden} {...props} />
export const CapIcon = (props) => <LuGraduationCap size={20} strokeWidth={1.8} {...hidden} {...props} />
export const MailIcon = (props) => <LuMail size={18} strokeWidth={1.8} {...hidden} {...props} />
export const PinIcon = (props) => <LuMapPin size={18} strokeWidth={1.8} {...hidden} {...props} />

// Case study stage icons
export const MicIcon = (props) => <LuMic size={20} strokeWidth={1.8} {...hidden} {...props} />
export const CodeIcon = (props) => <LuCode size={20} strokeWidth={1.8} {...hidden} {...props} />
export const ChatIcon = (props) => <LuMessageCircle size={20} strokeWidth={1.8} {...hidden} {...props} />
export const SearchIcon = (props) => <LuSearch size={20} strokeWidth={1.8} {...hidden} {...props} />
export const UsersIcon = (props) => <LuUsers size={20} strokeWidth={1.8} {...hidden} {...props} />
export const VideoIcon = (props) => <LuMonitorPlay size={44} strokeWidth={1.5} {...hidden} {...props} />
export const DownloadIcon = (props) => <LuDownload size={16} strokeWidth={2} {...hidden} {...props} />
export const CopyIcon = (props) => <LuCopy size={16} strokeWidth={2} {...hidden} {...props} />
export const MusicIcon = (props) => <LuMusic size={16} strokeWidth={2} {...hidden} {...props} />
export const PlusIcon = (props) => <LuPlus size={18} strokeWidth={2} {...hidden} {...props} />
export const CloseIcon = (props) => <LuX size={16} strokeWidth={2} {...hidden} {...props} />
export const SpotifyIcon = (props) => <FaSpotify size={32} {...hidden} {...props} />
export const PlayIcon = (props) => <FaPlay size={12} {...hidden} {...props} />
export const PauseIcon = (props) => <FaPause size={12} {...hidden} {...props} />
export const StopIcon = (props) => <FaStop size={11} {...hidden} {...props} />
export const NextIcon = (props) => <FaForwardStep size={13} {...hidden} {...props} />
export const ChevronUpIcon = (props) => <LuChevronUp size={17} strokeWidth={2.2} {...hidden} {...props} />

// Spotify mark: green circle with black sound bars.
export const SpotifyMark = (props) => (
  <svg viewBox="0 0 24 24" width="26" height="26" {...hidden} {...props}>
    <circle cx="12" cy="12" r="12" fill="#1ed760" />
    <g fill="none" stroke="#000" strokeLinecap="round">
      <path d="M5.9 9.2c4-1.25 8.7-.9 12.2 1.1" strokeWidth="1.9" />
      <path d="M6.6 12.5c3.3-.95 7.1-.65 9.9.95" strokeWidth="1.6" />
      <path d="M7.3 15.6c2.6-.7 5.4-.45 7.6.75" strokeWidth="1.35" />
    </g>
  </svg>
)
