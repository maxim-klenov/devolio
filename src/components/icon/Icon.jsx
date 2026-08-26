import ArrowDownIcon from "./icons/ArrowDownIcon";
import ArrowSideIcon from './icons/ArrowSideIcon';
import BlockIcon from './icons/BlockIcon';
import ExternalLinkIcon from './icons/ExternalLinkIcon'
import GithubIcon from './icons/GithubIcon'
import ArrowDownExpIcon from './icons/ArrowDownExpIcon'
import StackIcon from './icons/StackIcon'
import ExpandIcon from './icons/ExpandIcon'
import CloseIcon from './icons/CloseIcon'


/** 
 interface IconProps {
  name: string;
  color?: string;
  width?: number;
  height?: number;
  ariaLabel?: string;
}

let ariaHidden:boolean = false;

interface BaseIconProps {
  color?: string;
  width?: number;
  height?: number;
  ariaLabel?: string;
  ariaHidden?: boolean;
}

type IconComponentMap = {
  [key: string]: FC<BaseIconProps & React.SVGProps<SVGSVGElement>>
}

*/

// :IconComponentMap
const icons = {
  'arrow-down-hero': ArrowDownIcon,
  'arrow-side': ArrowSideIcon,
  'block': BlockIcon,
  'external-link': ExternalLinkIcon,
  'github': GithubIcon,
  'arrow-down-exp': ArrowDownExpIcon,
  'stack': StackIcon,
  'expand': ExpandIcon,
  'close': CloseIcon
}

const Icon = ({ name, color = "black", width = 50, height = 50, ariaLabel, ariaHidden, ...props }) => {
  if (ariaLabel == null) ariaHidden = true;

  const IconComponent = icons[name];
  if (!IconComponent) console.error("No icon with such 'name' to render");

  return <IconComponent color={color} width={width} height={height} aria-hidden={ariaHidden} aria-label={ariaLabel} {...props} />;
}
 
export default Icon;