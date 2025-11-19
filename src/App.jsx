import Random from "./components/Random";
import Tag from "./components/Tag";


const App =() => {
  return(
<div className=" relative w-full h-full flex flex-col background items-center">
<h1 className="  bg-white rounded-lg mt-[40px] w-11/12 text-center
    px-10 py-2 text-4xl font-bold ">
      Random GIFS</h1>
<div className=" flex flex-col items-center w-full gap-y-10 mt-[30px]">
  <Random/>
  <Tag></Tag>
</div>
</div>
  );
}

export default App