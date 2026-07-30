"use client";

import { useState } from "react";

import Landing from "./scenes/Landing";
import Ceremony from "./scenes/Ceremony";
import Letter from "./scenes/Letter";
import TreasureChest from "./scenes/TreasureChest";
import QRSection from "./scenes/QRSection";
import Ending from "./scenes/Ending";

export default function Story() {

  const [scene, setScene] = useState(0);

  switch(scene){

    case 0:
      return <Landing onNext={()=>setScene(1)}/>

    case 1:
      return <Ceremony onNext={()=>setScene(2)}/>

    case 2:
      return <Letter onNext={()=>setScene(3)}/>

    case 3:
      return <TreasureChest onNext={()=>setScene(4)}/>

    case 4:
      return <QRSection onNext={()=>setScene(5)}/>

    default:
      return <Ending/>

  }

}