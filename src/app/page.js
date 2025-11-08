import Image from "next/image";
import React from "react";

export default function Home() {
   return (
    <div className="h-screen">
      <Header />
      <Main />
    </div>
  );
}

function Header(){
  return (
    /*шапка header  bg-blue-200/30 backdrop-blur-lg*/
  <div className="w-full h-25 bg-slate-200 rounded-b-2xl flex items-center justify-between p-7">
    <div className="w-60 h-15 flex rounded-2xl ">
      <img  src="/dragon-svgrepo-com.svg" alt="dragon" width={50} height={70}></img>
      <div className="w-100 ml-1.5 text-center p-2 pr-4 pl-4 font-extrabold text-red-400">POPEX TOP MEN</div>
    </div>
    {/*книпки и ссылка в header*/}
    <div className=" w-240 h-20 flex pt-4 justify-around">
      <div className="w-37 h-13 flex items-center ">
        <a href="https://www.youtube.com/watch?v=egoMqpY2myQ" className="font_ font-light active:scale-95 underline text-1xl pl-10 transition-all text-gray-800 hover:text-blue-400 ">О нас</a>
      </div>
      <div className="w-37 h-13 flex items-center pl-10 ">
        <button className="bg-sky-200/50 w-37 h-13 font-bold  backdrop-blur-lg hover:bg-sky-100 text-gray-700 rounded-2xl">Main</button>
      </div>
      <div className="w-37 h-13 flex items-center pl-10 ">
        <button className="bg-sky-200/50 w-37 h-13 font-bold  backdrop-blur-lg hover:bg-sky-100 text-gray-700 rounded-2xl">Services</button>
      </div>
      <div className="w-37 h-13 flex items-center pl-10 ">
        <button className="bg-sky-200/50 w-37 h-13 font-bold  backdrop-blur-lg hover:bg-sky-100 text-gray-700 rounded-2xl">Contacts</button>
      </div>
      <div className="w-55 h-13 flex items-center pl-10 ">
        <button className="pt-1 font-bold bg-gradient-to-br from-yellow-400 to-orange-500 hover:bg-gradient-to-br hover:from-yellow-300 hover:to-orange-400 text-white px-6 py-3 rounded-2xl w-37 h-13 text-base">Submit your application</button>
      </div>
    </div>
  </div>
  );

}

function Main(){
  return(
    <div className="w-full h-full bg-[#DAE3E2] ">
      <div className="w-full h-50 items-center flex justify-around roun ">
        <div className="w-90 h-40 bg-slate-50 rounded-3xl  shadow-2xl shadow-blue-400/20 hover:shadow-blue-400/40 ">
          <div className="grid grid-cols pl-2 pt-2">
             <div className="w-85 h-18 text-center flex justify-items-start p-2 gap-2">
              <div className="w-15 h-15 bg-orange-200 rounded-full flex items-center justify-center flex-shrink-0" > 
                <img src="/images-handmade-interface-symbol-svgrepo-com.svg" className="w-8 h-8"></img></div>
              <div className="w-65 h-15  grid grid-cols">
                <div className="w-65 h-9 text-left font-semibold text-lg">Labrary</div>
                <div className="w-65 h-6 text-left font-bolt text-sm">500 coins</div>
              </div>

             </div>
            <div className=" w-85 h-18 flex justify-items-start">
              <div className="w-18 h-18  grid-cols-2">
                <div className="w-18 h-9 flex items-end pl-5">Rate</div>
                <div className="w-18 h-9  flex text-center">
                  <div className="w-9 h-9  text-amber-300 text-lg">☆</div>
                  <div className="w-9 h-9  text-black text-lg">4.8</div>
                </div>
              </div>
              <div className="w-67 h-18 grid grid-cols-1 grid-rows-2 pl-10">
                <div className="flex items-end text-sm"> Type</div>
                <div className="text-sm items-center">Data Research </div>
              </div>

            </div>
          </div>

        </div>

        <div className="w-90 h-40 bg-slate-50 rounded-3xl shadow-2xl shadow-purple-400/20 hover:shadow-purple-400/40">
          <div className="grid grid-cols pl-2 pt-2">
             <div className="w-85 h-18 text-center flex justify-items-start p-2 gap-2">
              <div className="w-15 h-15 bg-purple-300 rounded-full flex items-center justify-center flex-shrink-0" > 
                <img src="/image-02-svgrepo-com.svg" className="w-8 h-8"></img></div>
              <div className="w-65 h-15  grid grid-cols">
                <div className="w-65 h-9 text-left font-semibold text-lg">Photography</div>
                <div className="w-65 h-6 text-left font-bolt text-sm">8 Lessons</div>
              </div>

             </div>
            <div className=" w-85 h-18 flex justify-items-start">
              <div className="w-18 h-18  grid-cols-2">
                <div className="w-18 h-9 flex items-end pl-5">Rate</div>
                <div className="w-18 h-9  flex text-center">
                  <div className="w-9 h-9  text-amber-300 text-lg">☆</div>
                  <div className="w-9 h-9  text-black text-lg">4.8</div>
                </div>
              </div>
              <div className="w-67 h-18 grid grid-cols-1 grid-rows-2 pl-10">
                <div className="flex items-end text-sm"> Type</div>
                <div className="text-sm items-center">Art and Disign</div>
              </div>


              {/*БЛОК 3 */}
            </div>
          </div>
        </div>
        <div className="w-90 h-40 bg-slate-50 rounded-3xl shadow-2xl shadow-pink-400/20 hover:shadow-pink-400/30">
          <div className="grid grid-cols pl-2 pt-2">
             <div className="w-85 h-18 text-center flex justify-items-start p-2 gap-2">
              <div className="w-15 h-15 bg-red-300 rounded-full flex items-center justify-center flex-shrink-0" > 
                <img src="/dragon-head-evil-legend-myth-svgrepo-com.svg" className="w-8 h-8"></img></div>
              <div className="w-65 h-15  grid grid-cols">
                <div className="w-65 h-9 text-left font-semibold text-lg">Usabiliry testing</div>
                <div className="w-65 h-6 text-left font-bolt text-sm">15 Lessons</div>
              </div>

             </div>
            <div className=" w-85 h-18 flex justify-items-start">
              <div className="w-18 h-18  grid-cols-2">
                <div className="w-18 h-9 flex items-end pl-5">Rate</div>
                <div className="w-18 h-9  flex text-center">
                  <div className="w-9 h-9  text-amber-300 text-lg">☆</div>
                  <div className="w-9 h-9  text-black text-lg">4.8</div>
                </div>
              </div>
              <div className="w-67 h-18 grid grid-cols-1 grid-rows-2 pl-10">
                <div className="flex items-end text-sm"> Type</div>
                <div className="text-sm items-center">UI/UX Design </div>
              </div>

              {/*БЛОК 4 */}
            </div>
          </div>
        </div>
        <div className="w-90 h-40 bg-slate-50 rounded-3xl shadow-2xl shadow-blue-400/20 hover:shadow-blue-400/40">
          <div className="grid grid-cols pl-2 pt-2">
             <div className="w-85 h-18 text-center flex justify-items-start p-2 gap-2">
              <div className="w-15 h-15 bg-cyan-300 rounded-full flex items-center justify-center flex-shrink-0" > 
                <img src="/coin-send-svgrepo-com.svg" className="w-8 h-8"></img></div>
              <div className="w-65 h-15  grid grid-cols">
                <div className="w-65 h-9 text-left font-semibold text-lg">Coin</div>
                <div className="w-65 h-6 text-left font-bolt text-sm">Coin на карту ПОПЕХУ</div>
              </div>
             </div>
            <div className=" w-85 h-18 flex justify-items-start">
              <div className="w-18 h-18  grid-cols-2">
                <div className="w-18 h-9 flex items-end pl-5">Rate</div>
                <div className="w-18 h-9  flex text-center">
                  <div className="w-9 h-9  text-amber-300 text-lg">☆</div>
                  <div className="w-9 h-9  text-black text-lg">4.8</div>
                </div>
              </div>
              <div className="w-67 h-18 grid grid-cols-1 grid-rows-2 pl-10">
                <div className="flex items-end text-sm"> Next</div>
                <div className="text-sm items-center">The best type/index </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/*середина мейн с картинкой */}
      <div className="flex mt-5 justify-center gap-2">
        <div className="w-110 h-110 mr-5">
        <img src="/𝓖𝓲𝓻𝓵 𝓐𝓛.jpeg" className="rounded-2xl object-cover shadow-2xl shadow-amber-500/70 hover:shadow-2xl hover:shadow-orange-600/70 transition-all duration-500 border border-cyan-400/20"></img>
      </div>
      <div className="w-100 h-110 bg-slate-50 rounded-3xl mt-17">
        <div className="w-100 h-20  text-center pt-5 font-semibold text-xl px-5">
          <p className="border-b border-solid border-gray-500 px-8 pb-1">Write a letter</p>
          </div>
        <div className="w-90 h-90 ml-10">
          <input type="text" className="search-input border-5 rounded-2xl text-lg  hover:shadow-2xl hover:shadow-blue-500/40 border-blue-400 w-80 h-80 pl-25 " placeholder="Напиши текст.."></input>
        </div>

      </div>
      <div className="w-100 h-110 bg-slate-50 rounded-3xl mt-17">
        <div className="w-100 h-8 text-center font-semibold text-2xl px-8 pb-1 mt-5 px-5">
          <p className="border-b border-solid border-gray-500 px-8 pb-1">Business</p></div>


        <div className="flex flex-col gap-3 p-5 pt-4">
          <div className="flex justify-between  w-full h-20 bg-slate-200/70 rounded-2xl items-center  shadow-2xl hover:shadow-blue-400/40">
          <div className="bg-fuchsia-300 w-19 h-15 rounded-lg ml-2 flex justify-center"><img src="/shop-2-svgrepo-com.svg" className="w-10 h-10 mt-2"></img></div>
          <div className="w-full h-20 rounded-lg ml-3 flex items-center">
            <div className="w-full h-20 text-center mt-10 font-black text-2xl">Magazine</div>
            <div className="w-10 h-10 flex justify-center mb-0.5 mr-1">
              <button type="submit" className=" w-13 h-10"><img src="/button-circle-round-arrow-next-svgrepo-com.svg"></img></button>
            </div>
          </div>
          </div>


          <div className="w-full h-20 bg-slate-200/70 rounded-2xl shadow-2xl hover:shadow-blue-400/40">
          <div className="flex justify-between  w-full h-20 bg-slate-200/70 rounded-2xl items-center ">
          <div className="bg-cyan-300/80 w-19 h-15 rounded-lg ml-2 flex justify-center"><img src="/writer-svgrepo-com.svg" className="w-10 h-10 mt-2"></img></div>
          <div className="w-full h-20 rounded-lg ml-3 flex items-center">
            <div className="w-full h-20 text-center mt-10 font-black text-2xl">Freelance </div>
            <div className="w-10 h-10 flex justify-center mb-0.5 mr-1">
              <button type="submit" className=" w-13 h-10"><img src="/button-circle-round-arrow-next-svgrepo-com.svg"></img></button>
            </div>
          </div>
          </div>
          </div>


          <div className="w-full h-20 bg-slate-200/70 rounded-2xl shadow-2xl hover:shadow-blue-400/40">

          <div className="flex justify-between  w-full h-20 bg-slate-200/70 rounded-2xl items-center ">
          <div className="bg-amber-100 w-19 h-15 rounded-lg ml-2 flex justify-center"><img src="/destination-svgrepo-com.svg" className="w-10 h-10 mt-2"></img></div>
          <div className="w-full h-20 rounded-lg ml-3 flex items-center">
            <div className="w-full h-20 text-center mt-10 font-black text-2xl">Rest </div>
            <div className="w-10 h-10 flex justify-center mb-0.5 mr-1">
              <button type="submit" className=" w-13 h-10"><img src="/button-circle-round-arrow-next-svgrepo-com.svg"></img></button>
            </div>
          </div>
          </div>


          </div>


          <div className="w-full h-20 bg-slate-200/70 rounded-2xl  hover:bg-blue-100/30">
          <div className="flex justify-between  w-full h-20 bg-slate-200/70 rounded-2xl items-center ">
          <div className="bg-slate-50/90 w-19 h-15 rounded-full ml-2 flex justify-center"><img src="/account-box-svgrepo-com.svg" className="w-10 h-10 mt-2"></img></div>
          <div className="w-full h-20 rounded-lg ml-3 flex items-center">
            <div className="w-full h-20 text-center mt-10 font-black text-2xl">Account</div>
            <div className="w-10 h-10 flex justify-center mb-0.5 mr-1">
              <button type="submit" className=" w-13 h-10"><img src="/button-circle-round-arrow-next-svgrepo-com.svg"></img></button>
            </div>
          </div>
          </div>
          </div>



        </div>
        
      </div>

      </div>
      

    </div>
  );
}