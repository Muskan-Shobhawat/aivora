'use client';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import PhoneIphoneRoundedIcon from '@mui/icons-material/PhoneIphoneRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import PaletteRoundedIcon from '@mui/icons-material/PaletteRounded';
import MovieFilterRoundedIcon from '@mui/icons-material/MovieFilterRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import HeadsetMicRoundedIcon from '@mui/icons-material/HeadsetMicRounded';

const map = {
  web: CodeRoundedIcon,
  app: PhoneIphoneRoundedIcon,
  ai: AutoAwesomeRoundedIcon,
  design: PaletteRoundedIcon,
  video: MovieFilterRoundedIcon,
  social: ForumRoundedIcon,
  marketing: CampaignRoundedIcon,
  bpo: HeadsetMicRoundedIcon,
};

export default function ServiceIcon({ name, ...props }) {
  const Icon = map[name] || CodeRoundedIcon;
  return <Icon {...props} />;
}
