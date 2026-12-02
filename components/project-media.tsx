import Image from "next/image";
import type { ProjectMedia } from "@/lib/data";
import DemoVideo from "./demo-video";

export default function ProjectMediaFrame({ media }: { media: ProjectMedia }) {
  return (
    <figure className="jp-case-figure">
      <div className="jp-media">
        {media.kind === "video" ? (
          <DemoVideo {...media} />
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            sizes="(max-width: 1440px) 100vw, 1360px"
          />
        )}
      </div>
    </figure>
  );
}
