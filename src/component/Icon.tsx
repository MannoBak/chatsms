import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type IconName =
  | 'nearby'
  | 'lan'
  | 'offline'
  | 'scan'
  | 'send'
  | 'attach'
  | 'file'
  | 'download'
  | 'check'
  | 'checks'
  | 'clock'
  | 'alert'
  | 'retry'
  | 'pause'
  | 'play'
  | 'close'
  | 'user'
  | 'chat'
  | 'settings'
  | 'lock'
  | 'back'
  | 'mic'
  | 'search'
  | 'plus'
  | 'megaphone'
  | 'route'
  | 'qr'
  | 'globe'
  | 'shield'
  | 'chevron';

type Props = {
  name: IconName;
  size?: number;
  color: string;
  strokeWidth?: number;
  accessibilityLabel?: string;
};

export function Icon({
  name,
  size = 20,
  color,
  strokeWidth = 1.75,
  accessibilityLabel,
}: Props) {
  const s = {
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };
  const dot = { fill: color, stroke: 'none' };
  let body: React.ReactNode;
  switch (name) {
    case 'nearby':
      body = (
        <>
          <Circle cx={12} cy={12} r={1.8} {...dot} />
          <Path
            d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"
            {...s}
          />
        </>
      );
      break;
    case 'lan':
      body = (
        <>
          <Path
            d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.7 15.8a5 5 0 0 1 6.6 0"
            {...s}
          />
          <Circle cx={12} cy={19} r={1.3} {...dot} />
        </>
      );
      break;
    case 'offline':
      body = (
        <>
          <Path
            d="M2.5 9a14 14 0 0 1 6-3.3M13.5 5.2a14 14 0 0 1 8 3.8M8.7 15.8a5 5 0 0 1 6.6 0M3 3l18 18"
            {...s}
          />
          <Circle cx={12} cy={19} r={1.3} {...dot} />
        </>
      );
      break;
    case 'scan':
      body = (
        <>
          <Circle cx={12} cy={12} r={9} {...s} />
          <Circle cx={12} cy={12} r={4.5} {...s} />
          <Path d="M12 12l6.4-6.4" {...s} />
        </>
      );
      break;
    case 'send':
      body = <Path d="M4 12l16-8-6 16-2.5-6.5zM11.5 13.5L20 4" {...s} />;
      break;
    case 'attach':
      body = (
        <Path
          d="M20 11.5l-7.8 7.8a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8"
          {...s}
        />
      );
      break;
    case 'file':
      body = <Path d="M6 3h8l5 5v13H6zM14 3v5h5" {...s} />;
      break;
    case 'download':
      body = <Path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" {...s} />;
      break;
    case 'check':
      body = <Path d="M4.5 12.5l4.5 4.5 10.5-10.5" {...s} />;
      break;
    case 'checks':
      body = <Path d="M2 12.5l4.5 4.5L17 6.5M11.5 16.5l.5.5L22.5 6.5" {...s} />;
      break;
    case 'clock':
      body = (
        <>
          <Circle cx={12} cy={12} r={9} {...s} />
          <Path d="M12 7v5l3.5 2" {...s} />
        </>
      );
      break;
    case 'alert':
      body = (
        <>
          <Circle cx={12} cy={12} r={9} {...s} />
          <Path d="M12 7.5v5.5" {...s} />
          <Circle cx={12} cy={16.5} r={1.1} {...dot} />
        </>
      );
      break;
    case 'retry':
      body = <Path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4.5h4.5" {...s} />;
      break;
    case 'pause':
      body = <Path d="M9 6v12M15 6v12" {...s} />;
      break;
    case 'play':
      body = <Path d="M7 4l13 8-13 8z" fill={color} stroke="none" />;
      break;
    case 'close':
      body = <Path d="M6 6l12 12M18 6L6 18" {...s} />;
      break;
    case 'user':
      body = (
        <>
          <Circle cx={12} cy={8} r={4} {...s} />
          <Path d="M4.5 20a7.5 7.5 0 0 1 15 0" {...s} />
        </>
      );
      break;
    case 'chat':
      body = <Path d="M4 5h16v11H9l-5 4z" {...s} />;
      break;
    case 'settings':
      body = (
        <>
          <Path d="M4 7h10M18 7h2M4 17h4M12 17h8" {...s} />
          <Circle cx={16} cy={7} r={2} {...s} />
          <Circle cx={10} cy={17} r={2} {...s} />
        </>
      );
      break;
    case 'lock':
      body = (
        <>
          <Rect x={5} y={11} width={14} height={9} rx={2} {...s} />
          <Path d="M8 11V8a4 4 0 0 1 8 0v3" {...s} />
        </>
      );
      break;
    case 'back':
      body = <Path d="M15 5l-7 7 7 7" {...s} />;
      break;
    case 'chevron':
      body = <Path d="M9 5l7 7-7 7" {...s} />;
      break;
    case 'mic':
      body = (
        <>
          <Rect x={9} y={3} width={6} height={12} rx={3} {...s} />
          <Path d="M5 11a7 7 0 0 0 14 0M12 18v3" {...s} />
        </>
      );
      break;
    case 'search':
      body = (
        <>
          <Circle cx={11} cy={11} r={7} {...s} />
          <Path d="M20 20l-4-4" {...s} />
        </>
      );
      break;
    case 'plus':
      body = <Path d="M12 5v14M5 12h14" {...s} />;
      break;
    case 'megaphone':
      body = (
        <Path
          d="M4 10v4h3l8 4V6L7 10zM18 9.5a3 3 0 0 1 0 5M7 14l1 5h2.5l-1-4.5"
          {...s}
        />
      );
      break;
    case 'route':
      body = (
        <>
          <Circle cx={6} cy={6} r={2.5} {...s} />
          <Circle cx={18} cy={18} r={2.5} {...s} />
          <Path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5" {...s} />
        </>
      );
      break;
    case 'qr':
      body = (
        <>
          <Rect x={4} y={4} width={6} height={6} rx={1} {...s} />
          <Rect x={14} y={4} width={6} height={6} rx={1} {...s} />
          <Rect x={4} y={14} width={6} height={6} rx={1} {...s} />
          <Path d="M14 14h2v2M20 14v6h-6v-2M17 17h0" {...s} />
        </>
      );
      break;
    case 'globe':
      body = (
        <>
          <Circle cx={12} cy={12} r={9} {...s} />
          <Path
            d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
            {...s}
          />
        </>
      );
      break;
    case 'shield':
      body = (
        <Path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z" {...s} />
      );
      break;
  }
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      accessible={!!accessibilityLabel}
      accessibilityLabel={accessibilityLabel}
    >
      {body}
    </Svg>
  );
}
