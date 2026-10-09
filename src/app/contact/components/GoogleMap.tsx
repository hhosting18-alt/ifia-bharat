'use client';

// import Image from "next/image";

export default function GoogleMap() {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
      <h2 className="text-xl sm:text-2xl font-semibold text-blue-900 mb-4 sm:mb-6">Our Location</h2>
      <div className="w-full aspect-w-16 aspect-h-9 relative">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.98867376075!2d77.65404847507425!3d12.844007887459746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6dbdfea071c3%3A0x70e66e617bbe6b93!2sBangalore%20Bioinnovation%20Centre!5e0!3m2!1sen!2sin!4v1737113072026!5m2!1sen!2sin" 
        style={{ border: 0, width: '100%', height: '100%' }} 
        allowFullScreen={true} 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade">
      </iframe>
      </div>

      {/* Partner Colleges Section */}
      {/* <div className="mt-8 bg-gray-100 py-4 sm:py-6 rounded-lg">
        <h2 className="text-xl sm:text-2xl font-semibold text-center text-blue-900 mb-4 sm:mb-6">Our Partners</h2>
        <div className="logo-scroller">
            <div className="scroll-content">
            <Image fill src="/images/college1.jpg" alt="College 1" className="h-20 w-20 mx-4" />
            <Image fill src="/images/college2.jpg" alt="College 2" className="h-20 w-20 mx-4" />
            <Image fill src="/images/college3.jpg" alt="College 3" className="h-20 w-20 mx-4" />
            <Image fill src="/images/college4.jpg" alt="College 4" className="h-20 w-20 mx-4" />
            <Image fill src="/images/college5.jpg" alt="College 5" className="h-20 w-20 mx-4" />
            <Image fill src="/images/college6.jpg" alt="College 1" className="h-20 w-20 mx-4" />
            </div>
        </div>
      </div> */}

      {/* Inline Styles */}
      <style jsx>
        {`
        .logo-scroller {
        position: relative;
        overflow: hidden;
        white-space: nowrap;
        }
        .scroll-content {
        display: flex;
        animation: scroll 30s linear infinite; 
        }

  .scroll-content Image {
    flex-shrink: 0;
  }

  @keyframes scroll {
    0% {
      transform: translateX(100%);
    }
    100% {
      transform: translateX(-100%);
    }
  }
`}</style>
    </div>
  );
}
