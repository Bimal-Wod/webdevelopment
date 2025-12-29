import Image from "next/image";

export default function Home() {
  return (
     <div className="container my-5 size-80 bg-red-300 relative">
      <Image className="mx-auto object-cover" fill={true} src="https://showme.missouri.edu/wp-content/uploads/2021/09/091521FaceSwap.jpg" alt="" />
     </div>
  );
}