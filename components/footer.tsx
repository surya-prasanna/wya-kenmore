export function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Column 1 */}
          <div className="border-4 border-white p-6">
            <h3 className="text-2xl font-black uppercase mb-4">WYA KENMORE</h3>
            <p className="leading-relaxed">
              Student-led advocacy organization fighting for quality education in Northshore School District through
              community engagement and policy action.
            </p>
          </div>

          {/* Column 2 */}
          <div className="border-4 border-white p-6">
            <h3 className="text-2xl font-black uppercase mb-4">QUICK LINKS</h3>
            <ul className="space-y-2">
              <li>
                <a href="#levies" className="hover:text-[#FFED00] transition-colors font-bold">
                  → Levies
                </a>
              </li>
              <li>
                <a href="#action" className="hover:text-[#FFED00] transition-colors font-bold">
                  → Get Involved
                </a>
              </li>
              <li>
                <a href="#mission" className="hover:text-[#FFED00] transition-colors font-bold">
                  → About Us
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-[#FFED00] transition-colors font-bold">
                  → Our Team
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="border-4 border-white p-6">
            <h3 className="text-2xl font-black uppercase mb-4">CONNECT</h3>
            <p className="mb-4 leading-relaxed">Part of Washington Youth Advocacy statewide network</p>
            <a
              href="https://wayouth.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#FFED00] text-black px-6 py-3 border-4 border-white font-black uppercase hover:bg-[#FF006E] transition-colors"
            >
              WAYOUTH.ORG →
            </a>
          </div>
        </div>

        {/* Geometric Decorations */}
        <div className="flex justify-center gap-4 mb-8">
          <div className="w-12 h-12 border-4 border-white rotate-45" />
          <div className="w-12 h-12 rounded-full border-4 border-white" />
          <div className="w-12 h-12 border-4 border-white -rotate-12" />
        </div>

        {/* Copyright */}
        <div className="text-center font-mono text-sm">
          © {new Date().getFullYear()} WYA KENMORE. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  )
}
