import React from "react"


const Username = async ({ params }) => {
  const { username } = await params;
  return (
    <>

      <div className="cover w-full bg-red-50 relative">
        <img className="object-cover w-full h-[330]" src="https://patviewer.live/images/unlock.png" alt="" />
        <div className="absolute -bottom-20 right-[45%] border-white border-2 rounded-full">
          <img className="rounded-full" width={120} height={120} src="https://science.nasa.gov/wp-content/uploads/2023/05/coronagraph.gif" alt="" />
        </div>
      </div>
      <div className="info flex justify-center items-center my-20 flex-col gap-2">
        <div className="font-bold text-lg">

          @{username}
        </div>
        <div className="text-slate-500">
          Creating Animated art for BBB's
        </div>
        <div className="text-slate-500">
          9,344 members . 102 posts . $15,450/release
        </div>
        <div className="payment flex gap-3 w-[80%] mt-10">
          <div className="supporters w-1/2 bg-slate-900 rounded-lg text-white p-10">
            <h2 className="text-lg font-bold my-5">Supporters</h2>
            <ul className="mx-5">
              <li className="my-4 flex gap-3 items-center" >
                <img width={30} src="avatar.gif" alt="user avatar" />
                <span>Hitesh donate <span className="font-bold">&89</span>  with message "I suppoet you bro. Lots of love"</span>
              </li>
              <li className="my-4 flex gap-3 items-center" >
                <img width={30} src="avatar.gif" alt="user avatar" />
                <span>Kamal donate <span className="font-bold">&59</span>  with message "I suppoet you bro. Lots of love"</span>
              </li>
              <li className="my-4 flex gap-3 items-center" >
                <img width={30} src="avatar.gif" alt="user avatar" />
                <span>Bimal donate <span className="font-bold">&59</span>  with message "I suppoet you bro. Lots of love"</span>
              </li>

            </ul>
          </div>
          <div className="makePayment w-1/2 bg-slate-900 rounded-lg text-white p-10">
            <h2 className="text-2xl font-bold my-5">Make a Payment</h2>
            <div className="flex m-4 flex-col">
              <div>

                <input type="text" className="w-full p-3 m-2 rounded-lg bg-slate-800 " placeholder="Enter Name " name="" id="" />
              </div>
              <input type="text" className="w-full p-3 m-2 rounded-lg bg-slate-800 " placeholder="Enter Message " name="" id="" />
              <input type="text" className="w-full p-3 m-2 rounded-lg bg-slate-800 " placeholder="Enter Amount " name="" id="" />
              <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 m-2 rounded-full text-center leading-5">Pay</button>

            </div>
            <div className="flex gap-2 mt-5">
              <button className="bg-slate-800 p-3 rounded-lg">Pay $10</button>
              <button className="bg-slate-800 p-3 rounded-lg">Pay $20</button>
              <button className="bg-slate-800 p-3 rounded-lg">Pay $30</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Username;

