import { useState, useEffect } from 'react';
import api from '../../api/axiosInstance';
import toast from 'react-hot-toast';

interface DemoRequestItem {
    id: number;
    fullName: string;
    company?: string;
    field?: string;
    phone: string;
    email: string;
    comment?: string;
    answer?: string;
}

const DemoRequests = () => {
    const [demoRequests, setDemoRequests] = useState<DemoRequestItem[]>([]);
    const [selectedDemo, setSelectedDemo] = useState<DemoRequestItem | null>(null);
    const [answerText, setAnswerText] = useState('');

    // Sorğuları yüklə
    const fetchDemoRequests = async () => {
        try {
            const res = await api.get('/admin/demo-requests');
            const data = res.data.data || res.data || [];
            setDemoRequests(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Demo Requests xətası:", error);
            toast.error('Demo sorğuları yükləmək alınmadı');
        }
    };

    useEffect(() => {
        fetchDemoRequests();
    }, []);

    // Cavab göndər
    const sendAnswer = async () => {
        if (!selectedDemo || !answerText.trim()) {
            toast.error('Cavab yazın');
            return;
        }

        try {
            await api.patch(`/admin/demo-requests/${selectedDemo.id}/answer`, {
                answer: answerText
            });

            toast.success('Cavab uğurla göndərildi');
            setAnswerText('');
            setSelectedDemo(null);
            fetchDemoRequests();
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            toast.error('Cavab göndərmək alınmadı');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Demo Sorğuları</h1>
                <button
                    onClick={fetchDemoRequests}
                    className="px-6 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition"
                >
                    Yenilə
                </button>
            </div>

            {demoRequests.length === 0 ? (
                <div className="bg-white rounded-3xl p-20 text-center shadow">
                    <div className="text-7xl mb-6">📭</div>
                    <h3 className="text-2xl font-semibold mb-3">Hal-hazırda demo sorğu yoxdur</h3>
                    <p className="text-gray-500">Ziyarətçilər "Demo sorğu göndər" formunu doldurduqda burada görünəcək.</p>
                </div>
            ) : (
                <div className="bg-white rounded-3xl shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-4 text-left">Ad Soyad</th>
                            <th className="px-6 py-4 text-left">Şirkət</th>
                            <th className="px-6 py-4 text-left">Sahə</th>
                            <th className="px-6 py-4 text-left">Email</th>
                            <th className="px-6 py-4 text-left">Telefon</th>
                            <th className="px-6 py-4 text-center">Status</th>
                            <th className="px-6 py-4 text-center">Əməliyyat</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y">
                        {demoRequests.map((req) => (
                            <tr key={req.id} className="hover:bg-gray-50">
                                <td className="px-6 py-5 font-medium">{req.fullName}</td>
                                <td className="px-6 py-5">{req.company || '-'}</td>
                                <td className="px-6 py-5">{req.field || '-'}</td>
                                <td className="px-6 py-5 text-blue-600">{req.email}</td>
                                <td className="px-6 py-5">{req.phone}</td>
                                <td className="px-6 py-5 text-center">
                    <span className={`px-4 py-1 rounded-full text-xs font-medium ${req.answer ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {req.answer ? 'Cavablandı' : 'Gözləyir'}
                    </span>
                                </td>
                                <td className="px-6 py-5 text-center">
                                    <button
                                        onClick={() => setSelectedDemo(req)}
                                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm"
                                    >
                                        Cavab Yaz
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Cavab Yazma Modalı */}
            {selectedDemo && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-white rounded-3xl p-8 w-full max-w-lg">
                        <h2 className="text-xl font-semibold mb-4">Cavab yaz: {selectedDemo.fullName}</h2>

                        <textarea
                            value={answerText}
                            onChange={(e) => setAnswerText(e.target.value)}
                            className="w-full h-40 p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500"
                            placeholder="Müştəriyə cavab yazın..."
                        />

                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={sendAnswer}
                                className="flex-1 bg-blue-600 text-white py-3 rounded-2xl hover:bg-blue-700"
                            >
                                Göndər
                            </button>
                            <button
                                onClick={() => {
                                    setSelectedDemo(null);
                                    setAnswerText('');
                                }}
                                className="flex-1 bg-gray-200 py-3 rounded-2xl hover:bg-gray-300"
                            >
                                Ləğv et
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DemoRequests;