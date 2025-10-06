import Image, { type StaticImageData } from "next/image";

type cardProps = {
  name: string;
  imageSrc: string | StaticImageData;
};

const Card = ({ name, imageSrc }: cardProps) => (
  <div className="relative hover:bg-blue-500">
    <div className="group relative w-full h-64 overflow-hidden bg-white">
      <Image
        src={imageSrc}
        alt={name}
        width={256}
        height={320}
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-1000 ease-in-out will-change-[filter]"
      />
    </div>

    <div className="mt-2 mb-2">
      <h3
        className="text-md font-semibold"
        style={{ fontFamily: "monospace" }}
      >
        {name.toUpperCase()}
      </h3>
    </div>
  </div>
);

export default Card;
