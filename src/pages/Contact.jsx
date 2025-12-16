export default function Contact() {
  const submit = (e) => {
    e.preventDefault();
    alert("Message sent (demo)");
    e.target.reset();
  };

  return (
    <div className="max-w-6xl mx-auto p-6 text-white">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* LEFT — FORM */}
        <form 
          onSubmit={submit} 
          className="md:col-span-2 bg-[#0F172A] p-6 rounded-xl shadow-lg space-y-4 border border-slate-700"
        >
          <h2 className="text-xl font-semibold mb-2">Send us a message</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              required 
              placeholder="Name *" 
              className="w-full p-3 bg-[#1E293B] border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500" 
            />
            <input 
              required 
              type="email" 
              placeholder="Email *" 
              className="w-full p-3 bg-[#1E293B] border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500" 
            />
          </div>

          <input 
            placeholder="Subject" 
            className="w-full p-3 bg-[#1E293B] border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500" 
          />

          <textarea 
            required 
            placeholder="Message *" 
            rows="6" 
            className="w-full p-3 bg-[#1E293B] border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button 
            className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg font-medium"
          >
            Send Message
          </button>
        </form>

        {/* RIGHT — CONTACT INFO CARDS */}
        <div className="space-y-4">

          <div className="bg-[#0F172A] p-4 rounded-xl shadow border border-slate-700">
            <h3 className="font-semibold mb-1">Email</h3>
            <p className="text-slate-300 text-sm">rachamallalokesh73@gmail.com</p>
          </div>

          <div className="bg-[#0F172A] p-4 rounded-xl shadow border border-slate-700">
            <h3 className="font-semibold mb-1">Phone</h3>
            <p className="text-slate-300 text-sm">6300858047</p>
          </div>

          <div className="bg-[#0F172A] p-4 rounded-xl shadow border border-slate-700">
            <h3 className="font-semibold mb-1">Location</h3>
            <p className="text-slate-300 text-sm">India</p>
          </div>

          <div className="bg-[#0F172A] p-4 rounded-xl shadow border border-slate-700">
            <h3 className="font-semibold mb-1">Response Time</h3>
            <p className="text-slate-300 text-sm">Typically replies within 24 hours on business days.</p>
          </div>

        </div>

      </div>
    </div>
  );
}
