import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { LogIn } from 'lucide-react';
import api from '../../api/axiosInstance.ts';   // ← Real API
/* eslint-disable @typescript-eslint/no-explicit-any */
const Login = () => {
    const [email, setEmail] = useState('admin@webonly.com');
    const [password, setPassword] = useState('admin123');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            console.log("🔄 Login sorğusu göndərilir...");

            const response = await api.post('/auth/login', {
                email,
                password
            });

            console.log("✅ Backend cavabı:", response.data);

            if (response.data.success) {
                const { accessToken, refreshToken } = response.data.data;

                localStorage.setItem('accessToken', accessToken);
                localStorage.setItem('refreshToken', refreshToken);

                toast.success('Giriş uğurlu oldu! 🎉');
                navigate('/admin/dashboard');
            } else {
                toast.error(response.data.message || 'Giriş alınmadı');
            }
        } catch (error: any) {
            console.error("❌ Login xətası:", error.response?.data || error.message);

            const errorMsg = error.response?.data?.message
                || error.message
                || 'Backend ilə əlaqə qurula bilmədi. Server işləyirmi?';

            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="mx-auto w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
                        <LogIn size={32} className="text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">WebOnly Admin</h1>
                    <p className="text-gray-500 mt-1">Panele daxil olun</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="admin@webonly.com"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Şifrə</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3.5 rounded-2xl transition-all"
                    >
                        {loading ? 'Giriş edilir...' : 'Daxil ol'}
                    </button>
                </form>

                <p className="text-center text-xs text-gray-500 mt-8">
                    Test hesab: admin@webonly.com / admin123
                </p>
            </div>
        </div>
    );
};

export default Login;