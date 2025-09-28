import Image from "next/image";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div className="container">
      <Navbar />

      <div className="background-image">
        <Image src="/slide1.jpg" alt="Background" fill priority />
      </div>

      <div className="content">
        {/* Your content goes here */}
        <div className="hero-content">
          <h1>Welcome to Our College</h1>
          <p>Excellence in Education</p>
        </div>
      </div>
    </div>
  );
}
