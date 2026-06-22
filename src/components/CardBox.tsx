
import { JSX } from "react";
interface Props {
  title: string;
  hover?:boolean;
  hoverClass?:string;
  description?: string;
  icon?: JSX.Element;
  url?: string;
}
const CardBox = ({ title, hover, hoverClass, description, url }: Props) => {
  return (
    <>
    {/* <Card>
        { url ? <div className="h-20 w-20"><img src={url} alt="card image" className="w-full h-full object-contain" /></div> : null }
      <h5 className="text-base font-bold tracking-tight text-gray-900 dark:text-white">
        {title}
      </h5>
      { description ? <p className="font-normal text-gray-700 dark:text-gray-400">{description}</p> : null }
    </Card> */}


<div className={`p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 ${hover ? hoverClass : ""}`}>
{ url ? <div className="h-20 w-20"><img src={url} alt="card image" className="w-full h-full object-contain" /></div> : null }
<h5 className="text-base font-bold tracking-tight text-gray-900 dark:text-white">
        {title}
      </h5>
      { description ? <p className="font-normal text-gray-500 dark:text-gray-400">{description}</p> : null }
    
</div>

    </>
  );
}

export default CardBox;