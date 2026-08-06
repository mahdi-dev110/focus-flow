import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "../global.css";

export default function MarketingLayout({ children }) {

  return (<>
    <Navbar />
    {children}
    <Footer />
  </>
  );
}
