import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="text-teal-400" size={24} />
              <span className="font-bold gradient-text">Outcome Lab</span>
            </div>
            <p className="text-slate-400 text-sm">
              Experimental marketing agency focused on outcomes, not outputs.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Packages</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="/#packages" className="hover:text-teal-400 transition-colors">Sprint</a></li>
              <li><a href="/#packages" className="hover:text-teal-400 transition-colors">Pilot</a></li>
              <li><a href="/#packages" className="hover:text-teal-400 transition-colors">Lab Partner</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="/#case-studies" className="hover:text-teal-400 transition-colors">Case Studies</a></li>
              <li><a href="/#campaign-studio" className="hover:text-teal-400 transition-colors">Campaign Studio</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">About</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="mailto:hello@outcomelab.co" className="hover:text-teal-400 transition-colors">hello@outcomelab.co</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
          <p>© 2024 Outcome Lab. All rights reserved.</p>
          <p className="text-xs text-slate-600">
            Static UI Demo — No Backend / No Database
          </p>
        </div>
      </div>
    </footer>
  );
}
