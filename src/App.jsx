import React from "react";
import Home from "./pages/Home"; // Agar aapki Home file components folder mein hai, toh "./components/Home" likhein

export default function App() {
  return (
    <>
      {/* Ab saare sections is Home component ke andar se hi load honge */}
      <Home />
    </>
  );
}

// {/* <section className="w-full">
//           <O2Section />
//         </section>
        
//       </main>

//       {/* 3. CONTACT / FOOTER SECTION
//           Removed the inner 'max-w-7xl' div wrapper that was crushing the layout to the left.
//           Our Footer component already handles its own internal layout & full background color.
//       */}
//       <section id="contact" className="w-full mt-auto">
//         <Footer />
//       </section>
//        */}