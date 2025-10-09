import Image, { type StaticImageData } from "next/image";

type cardProps = {
  name: string;
  imageSrc: string | StaticImageData;
};

const Card = ({ name, imageSrc }: cardProps) => (
  <div className="relative bg-white hover:bg-blue-500 transition duration-1000 ease-in-out cursor-pointer">
    <div className="group relative w-full h-64 overflow-hidden">
      <Image
        src={imageSrc}
        alt={name}
        width={256}
        height={320}
        className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-1000 ease-in-out"
      />
    </div>

    <div className="my-2 px-2 pb-5">
      <h3 className="text-md font-semibold" style={{ fontFamily: "monospace" }}>
        {name.toUpperCase()}
      </h3>
    </div>
  </div>
);

export default Card;
