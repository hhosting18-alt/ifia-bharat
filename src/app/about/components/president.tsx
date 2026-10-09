import Image from "next/image";

export const President = () => (
  <div className="w-full py-0 lg:py-20">
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
        <Image
          src="/images/IFIA PRESIDENT.jpeg"
          alt="President of IFIA"
          width={256}
          height={256}
          className="w-1/2 h-1/2 mx-auto lg:w-64 lg:h-64 object-cover rounded-md mt-4 lg:mt-0"
        />
        <div className="flex gap-4 flex-col flex-1">
          <h1 className="text-3xl md:text-5xl lg:text-7xl max-w-lg tracking-tighter text-left font-regular">
        President of <strong>IFIA</strong>
          </h1>
          <p className="text-lg leading-relaxed tracking-tight text-muted-foreground text-left">
        <strong>Alireza Rastegar</strong> was elected as IFIA President in
        November 2014 for a mandate of four years, re-elected in September
        2018 to continue until 2022, and re-elected again in April 2023 to
        serve until the end of 2027. Under his leadership, IFIA has made
        significant strides in promoting innovation and supporting inventors
        globally. Rastegar&apos;s tenure has been marked by efforts to
        expand IFIA&apos;s reach, enhance its impact, and foster a culture
        of innovation worldwide.
          </p>
        </div>
      </div>
    </div>
  </div>
  //   </div>
  // </div>
);
