/** @format */

import {  MoveLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

function GoToHomeBtn({text}) {
  return (
    <Link
      href="/"
      className="px-4 py-2 my-4 flex w-fit mx-auto gap-2 bg-blue-500 text-white rounded hover:bg-blue-600"
    >
    
      <span>{text}</span>
    </Link>
  );
}

export default GoToHomeBtn;
