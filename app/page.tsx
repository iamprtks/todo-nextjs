import Image from "next/image";
import Button from "./components/button";
export default async function Home() {
  const res= fetch('https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10')
  const data = await (await res).json()
  console.log(data)
  return (
    <div>
      <h1>Home Page</h1>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tenetur dolore aliquid, expedita ex 
        nulla aut accusamus ab neque. Molestias, accusantium. Laborum sequi libero nobis deleniti, 
        reprehenderit repudiandae exercitationem blanditiis. Blanditiis.</p>
      <Button/>
    </div>
  );
}
