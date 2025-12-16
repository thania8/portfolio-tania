export default function Home() {
    return (
      <main className="min-h-screen bg-black text-white px-10 py-20">
        <section className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">
            Hi, I’m Tania 👋
          </h1>
  
          <p className="text-xl text-gray-300 mb-10">
            Informatics Engineering Student <br />
            Design & Tech Enthusiast
          </p>
  
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 border border-gray-700 rounded-xl">
              <h2 className="text-2xl font-semibold mb-2">About Me</h2>
              <p className="text-gray-400">
                Mahasiswa Teknik Informatika semester 3 yang tertarik
                pada desain visual dan pengembangan web.
              </p>
            </div>
  
            <div className="p-6 border border-gray-700 rounded-xl">
              <h2 className="text-2xl font-semibold mb-2">Skills</h2>
              <ul className="text-gray-400 list-disc ml-5">
                <li>HTML, CSS, JavaScript</li>
                <li>Canva & Figma</li>
                <li>UI Design</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    );
  }  