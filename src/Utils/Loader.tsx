import React from "react";
import { showToastSuccess } from "./alert";

const Loader = () => {
    
  return (
    <>   
       <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
      <div className="w-12 h-12 border-4 bg-white border-t-[rgb(184,142,47)] rounded-full animate-spin" />
    </div>
    </>
   
  );
};

export default Loader;
