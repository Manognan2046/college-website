import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

export default function BlueButton({ children }: { children: ReactNode }) {
  return (
    <Button
      variant="outline"
      className={`w-full group bg-blue-400 cursor-pointer text-white hover:bg-blue-400 items-center justify-between`}
    >
      <p className="group-hover:text-base-300">{children}</p>
      <section className="group-hover:text-base-300 transition-all group-hover:translate-x-2 duration-300 ease-in-out">
        <ArrowRight size={20} />
      </section>
    </Button>
  );
}
