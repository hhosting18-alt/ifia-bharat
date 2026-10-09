import { MapPin, Mail, Clock } from "lucide-react";
import Link from "next/link";

export default function ContactDetails() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-semibold text-blue-900 mb-6">
        Direct Contact Details
      </h2>
      <div className="space-y-4">
        <div className="flex items-start">
          <MapPin className="w-6 h-6 text-blue-900 mr-2 mt-1" />
          <address className="not-italic">
            IFIA Bharat <br />
            Bangalore Bioinnovation Centre, <br />
            Helix Biotech Park, IBAB Campus, <br />
            Electronics City Phase 1, <br />
            Bengaluru, Karnataka 560100, <br />
            India
          </address>
        </div>
        <div className="flex items-center">
          <Mail className="w-6 h-6 text-blue-900 mr-2" />
          <Link
            href="mailto:anand@yenilikfoundation.org"
            className="text-blue-600 hover:underline"
          >
            anand@yenilikfoundation.org
          </Link>
        </div>
        <div className="flex items-start">
          <Clock className="w-6 h-6 text-blue-900 mr-2 mt-1" />
          <div>
            <h3 className="font-semibold">Office Hours:</h3>
            <p>Monday to Friday: 9:00 AM to 6:00 PM IST</p>
            <p>Saturday: 10:00 AM to 4:00 PM IST</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
      </div>
    </div>
  );
}
