export default function Contact() {
    return (
      <section className="py-20 bg-blue-50">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 px-6">

    {/* FORM */}
    <div>
      <h2 className="text-3xl font-bold text-gray-800">Let's Talk</h2>
      <p className="text-gray-500 mt-2 text-sm">
      Feel free to reach out for any questions or collaborations.
      </p>

      <form className="mt-8 space-y-5">
      <input 
        type="text"
        placeholder="Your Name"
        className="w-full p-3 rounded-lg border border-gray-300"
      />
      <input 
        type="email"
        placeholder="Your Email"
        className="w-full p-3 rounded-lg border border-gray-300"
      />
      <textarea 
        placeholder="Your Message"
        rows={5}
        className="w-full p-3 rounded-lg border border-gray-300"
      />
      </form>
    </div>

    {/* ILLUSTRATION + CONTACT */}
    <div className="flex flex-col justify-center">
      <img src="/book-flower.png" className="w-75 mx-auto" />

      <div className="mt-6 space-y-2">
      <p className="flex items-center gap-3">
        📞 <span>0827-8222-9299</span>
      </p>
      <p className="flex items-center gap-3">
        ✉️ <span>cerypedia1007@gmail.com</span>
      </p>
      <div className="flex gap-4 items-center mt-4 justify-start">
        <img src="/icon-dc.png" alt="chat dc" className="h-9 w-auto object-contain" />    
        <img src="/icon-wa.png" alt="chat wa" className="h-9 w-auto object-contain" />    
        <img src="/icon-ig.png" alt="chat ig" className="h-9 w-auto object-contain" />    
      </div>
      </div>
    </div>

    </div>
  </section>
    );
}