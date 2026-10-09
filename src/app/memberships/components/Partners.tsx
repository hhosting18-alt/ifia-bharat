import Image from 'next/image';

type Partner = {
  name: string;
  logo: string;
};

const partners: Partner[] = [
  {
    name: "Office of the Principal Scientific Adviser to the Government of India",
    logo: "/images/partner.jpeg?height=500&width=400",
  },
];

export const Partners = () => {
  return (
    <div className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white text-center mb-8">Our Partner</h2>
        <div className="flex justify-center">
          {partners.map((partner) => (
            <div key={partner.name} className="flex flex-col items-center max-w-md">
              <Image src={partner.logo} alt={partner.name} width={400} height={500} className="mb-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

