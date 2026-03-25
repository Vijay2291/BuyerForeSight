import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Globe, Briefcase, MapPin } from 'lucide-react';

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center py-12 text-slate-500">Loading profile data...</div>;
  if (!user) return <div className="text-center py-12 text-red-500">User records not found.</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 transition-colors mb-6"
      >
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>

        <div className="p-8 relative">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">{user.name}</h1>
              <p className="text-slate-500">@{user.username}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left: Contact View */}
            <div>
              <h2 className="text-sm uppercase tracking-wider font-semibold text-slate-400 mb-4 flex items-center gap-2">
                <Mail size={16} /> Contact & Details
              </h2>
              <ul className="space-y-3 text-slate-700">
                <li><span className="font-medium">Email:</span> {user.email}</li>
                <li className="flex items-center gap-1"><span className="font-medium">Phone:</span> {user.phone}</li>
                <li><span className="font-medium">Website:</span> <a href={`https://${user.website}`} className="text-blue-600 hover:underline">{user.website}</a></li>
              </ul>
            </div>

            {/* Right: Company Node */}
            <div>
              <h2 className="text-sm uppercase tracking-wider font-semibold text-slate-400 mb-4 flex items-center gap-2">
                <Briefcase size={16} /> Professional
              </h2>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <p className="font-bold text-slate-800 mb-1">{user.company.name}</p>
                <p className="text-sm italic text-slate-600 mb-2">"{user.company.catchPhrase}"</p>
                <p className="text-xs text-slate-400 font-mono">{user.company.bs}</p>
              </div>
            </div>
          </div>

          {/* Bottom: Address */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <h2 className="text-sm uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-2">
              <MapPin size={16} /> Address Context
            </h2>
            <address className="not-italic text-slate-700 bg-slate-50 p-4 rounded-lg border border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="font-medium">Physical Location</p>
                <p>{user.address.suite}</p>
                <p>{user.address.street}</p>
                <p>{user.address.city}, {user.address.zipcode}</p>
              </div>
              <div className="flex flex-col justify-end text-right text-xs text-slate-400 font-mono">
                <p>Lat: {user.address.geo.lat}</p>
                <p>Lng: {user.address.geo.lng}</p>
              </div>
            </address>
          </div>
        </div>
      </div>
    </div>
  );
}