import type { ScreenshotConfig } from "@/lib/app-store-screenshots";
import { IPHONE_67 } from "@/lib/app-store-screenshots";
import { PHONE_DISPLAY_WIDTH } from "@/lib/screenshot-brand";

import { FloatingElements } from "./FloatingElements";
import { MockScreen } from "./MockScreens";
import { PhoneFrame } from "./PhoneFrame";
import { ScreenshotBackground } from "./ScreenshotBackground";

type AppStoreScreenshotProps = {
  config: ScreenshotConfig;
  previewScale?: number;
  forExport?: boolean;
};

export function AppStoreScreenshot({
  config,
  previewScale = 1,
  forExport = false,
}: AppStoreScreenshotProps) {
  const scale = previewScale;
  const w = IPHONE_67.width * scale;
  const h = IPHONE_67.height * scale;

  const copyZoneH = h * 0.36;
  const headlineSize = 132 * scale;
  const subSize = 40 * scale;
  const phoneW = PHONE_DISPLAY_WIDTH * scale;

  /** Natural phone height; bottom ~18% bleeds below canvas for App Store crop */
  const phoneH = Math.round(phoneW * (852 / 393));
  const phoneTop = 0;
  const phoneBleed = phoneH * 0.18;

  return (
    <div
      {...(forExport
        ? {
            "data-screenshot": config.id,
            "data-export-width": IPHONE_67.width,
            "data-export-height": IPHONE_67.height,
          }
        : {})}
      className="relative shrink-0 overflow-hidden"
      style={{ width: w, height: h }}
    >
      <ScreenshotBackground variant={config.background}>
        <div
          className="relative z-20 flex flex-col justify-end px-[56px] pb-[28px]"
          style={{ height: copyZoneH }}
        >
          <h2
            className="whitespace-pre-line font-black leading-[0.98] tracking-tight text-white"
            style={{
              fontSize: headlineSize,
              textShadow: "0 2px 20px rgba(0,0,0,0.2)",
            }}
          >
            {config.headline}
          </h2>
          {config.subheadline && (
            <p
              className="mt-5 max-w-[95%] font-bold leading-snug text-white/90"
              style={{ fontSize: subSize }}
            >
              {config.subheadline}
            </p>
          )}
        </div>

        <div
          className="relative overflow-hidden"
          style={{ height: h - copyZoneH + phoneBleed }}
        >
          <FloatingElements floaters={config.floaters} scale={scale} />
          <div
            className="absolute left-1/2 z-10"
            style={{
              top: phoneTop,
              transform: "translateX(-50%)",
            }}
          >
            <PhoneFrame layout={config.layout} width={phoneW}>
              <MockScreen
                id={config.mockScreen}
                phoneWidth={PHONE_DISPLAY_WIDTH}
                animate={!forExport}
              />
            </PhoneFrame>
          </div>
        </div>
      </ScreenshotBackground>
    </div>
  );
}
