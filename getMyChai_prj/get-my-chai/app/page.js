import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="hero flex justify-center flex-col items-center text-white gap-4 h-[44vh]">
        <div className="font-bold text-5xl justify-center items-center flex gap-2">Buy Me a chai
          <span><img src="/tea.gif" width={88} alt="" /></span>
        </div>
        <p>
          A crowdfunding platform for creators. Get funded by your fans and followers.
        </p>
        <div className=" flex  mx-2">
          <button type="button" className="text-white mx-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-2xl">Start Here</button>
          <button type="button" className="text-white mx-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-2xl">Read More</button>

        </div >
      </div >
      <div className="flex bg-white h-1 opacity-10">
      </div>

      <div className="text-white container mx-auto py-32">
        <h1 className="text-2xl font-bold text-center mb-14">Your Fans can buy you a Chai</h1>
        <div className="flex gap-5 justify-around">
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2 text-black " src="/man.gif" width={88} alt="" />
            <p className="font-bold">fans want to help</p>
            <p className="text-center">Your fans are available for you to help you</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2 text-black " src="/coin.gif" width={88} alt="" />
            <p className="font-bold">fans want to help</p>
            <p className="text-center">Your fans are available for you to help you</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img className="bg-slate-400 rounded-full p-2 text-black " src="/group.gif" width={88} alt="" />
            <p className="font-bold">fans want to help</p>
            <p className="text-center">Your fans are available for you to help you</p>
          </div>
        </div>
      </div>
      <div className="flex bg-white h-1 opacity-10">
      </div>
      <div className="text-white container mx-auto py-32 flex justify-center items-center flex-col">
        <h1 className="text-3xl font-bold text-center mb-14">Learn more about us </h1>
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/qc4mG38tdJg?si=qfQcGvxCtD98ZMey"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
    </>
  );
}
