import type { IconType } from 'react-icons';
import {
  SiAnthropic,
  SiClaude,
  SiCursor,
  SiDeepgram,
  SiDigitalocean,
  SiDocker,
  SiElasticsearch,
  SiFastapi,
  SiFlask,
  SiGithub,
  SiGooglecloud,
  SiGooglegemini,
  SiJavascript,
  SiLangchain,
  SiLanggraph,
  SiMongodb,
  SiMysql,
  SiN8N,
  SiNodedotjs,
  SiOllama,
  SiPydantic,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiSupabase,
  SiTypescript,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import {
  TbApi,
  TbArrowsSplit,
  TbBrain,
  TbBrandOpenai,
  TbCloudCog,
  TbDatabaseSearch,
  TbFileSearch,
  TbPlugConnected,
  TbRobot,
  TbSql,
  TbTopologyStar3,
} from 'react-icons/tb';

const skillIcons: Record<string, IconType> = {
  Py: SiPython,
  Js: SiJavascript,
  Ts: SiTypescript,
  Sq: TbSql,
  Fa: SiFastapi,
  Fk: SiFlask,
  Nd: SiNodedotjs,
  Rc: SiReact,
  Pd: SiPydantic,
  Lc: SiLangchain,
  Lg: SiLanggraph,
  Dc: SiDocker,
  Oa: TbBrandOpenai,
  Cl: SiAnthropic,
  Gm: SiGooglegemini,
  Br: TbBrain,
  Ol: SiOllama,
  Dg: SiDeepgram,
  Rg: TbFileSearch,
  Ag: TbRobot,
  Pg: SiPostgresql,
  My: SiMysql,
  Mg: SiMongodb,
  Sb: SiSupabase,
  Es: SiElasticsearch,
  Cr: TbDatabaseSearch,
  Aw: FaAws,
  Gc: SiGooglecloud,
  Do: SiDigitalocean,
  Dk: TbCloudCog,
  Ci: TbArrowsSplit,
  Gh: SiGithub,
  N8: SiN8N,
  Cc: SiClaude,
  Cu: SiCursor,
  Ws: TbPlugConnected,
  Ra: TbApi,
  Mq: SiRabbitmq,
  Ms: TbTopologyStar3,
};

export function hasSkillIcon(symbol: string) {
  return symbol in skillIcons;
}

export function BrandIcon({
  symbol,
  name,
  className = 'w-6 h-6',
}: {
  symbol: string;
  name: string;
  className?: string;
}) {
  const Icon = skillIcons[symbol];

  if (!Icon) {
    return (
      <span className="block max-w-full break-words text-center text-[9px] font-mono font-semibold leading-tight text-current sm:text-[10px]">
        {name}
      </span>
    );
  }

  return <Icon className={className} aria-hidden="true" />;
}
