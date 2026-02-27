import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";

import Image from "next/image";

export default function Home() {
return (
  <div>
    <h2>Welcome to AI Video Generator App</h2>
    <Button>Generate Video</Button>
    <UserButton/>
 
  </div>
);
}