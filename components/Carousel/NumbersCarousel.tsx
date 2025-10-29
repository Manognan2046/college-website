export function NumbersCarousel({ children }: { children: React.ReactNode }) {
  return <div className="carousel rounded-box w-full">{children}</div>;
}

export function NumbersCard({
  number,
  text,
}: {
  number: string;
  text: string;
}) {
  return (
    <div className="Number-card py-10 carousel-item w-full md:w-1/2 lg:w-1/3">
      <div className="divider divider-horizontal divider-neutral"></div>

      <div className="card rounded-box grid h-20 place-items-center">
        <span className="text-2xl font-bold">{number}</span>
        <span className="text-md">{text}</span>
      </div>
    </div>
  );
}
