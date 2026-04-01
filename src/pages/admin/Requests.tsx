import { useState, useEffect } from 'react';
import api from '../../api/axiosInstance';
import toast from 'react-hot-toast';
import { Eye, Reply } from 'lucide-react';

interface RequestItem {
    id: number;
    nameSurname: string;
    company: string;
    field: string;
    email: string;
    phone: string;
    comment?: string;
    status: 'UNREAD' | 'READ';
    createdAt: string;
}

const Requests = () => {
    const [requests, setRequests] = useState<RequestItem[]>([]);
    const [selectedRequest, setSelectedRequest] = useState<RequestItem | null>(null);
    const [answerText, setAnswerText] = useState('');

    const fetchRequests = async () => {
        try {
            const res = await api.get('/requests');
            const data = res.data.data || res.data || [];
            setRequests(Array.isArray(data) ? data : []);
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            toast.error('Sorğuları yükləmək alınmadı');
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const markAsRead = async (id: number) => {
        try {
            await api.patch(`/requests/${id}/read`);
            toast.success('Oxunmuş kimi işarələndi');
            fetchRequests();
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            toast.error('İşarələmə alınmadı');
        }
    };

    const sendAnswer = async () => {
        if (!selectedRequest || !answerText.trim()) {
            toast.error('Cavab yazın');
            return;
        }

        try {
            await api.post(`/requests/${selectedRequest.id}/answer`, {
                answer: answerText,
                email: 'admin@webonly.com'
            });

            toast.success('Cavab uğurla göndərildi');
            setAnswerText('');
            setSelectedRequest(null);
            fetchRequests();
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            toast.error('Cavab göndərmək alınmadı');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Sorğular</h1>
                    <p className="text-gray-600 mt-1">Müştərilərdən gələn bütün sorğular</p>
                </div>
                <button
                    onClick={fetchRequests}
                    className="px-6 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 flex items-center gap-2"
                >
                    🔄 Yenilə
                </button>
            </div>

            {requests.length === 0 ? (
                <div className="bg-white rounded-3xl p-20 text-center shadow">
                    <div className="text-7xl mb-6">📭</div>
                    <h3 className="text-2xl font-semibold mb-3">Hal-hazırda sorğu yoxdur</h3>
                    <p className="text-gray-500">Saytdan yeni sorğu gələndə burada görünəcək.</p>
                </div>
            ) : (
                <div className="bg-white rounded-3xl shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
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
                        <tbody className="divide-y divide-gray-200">
                        {requests.map((req) => (
                            <tr key={req.id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-5 font-medium">{req.nameSurname}</td>
                                <td className="px-6 py-5 text-gray-600">{req.company}</td>
                                <td className="px-6 py-5">{req.field}</td>
                                <td className="px-6 py-5 text-blue-600">{req.email}</td>
                                <td className="px-6 py-5">{req.phone}</td>
                                <td className="px-6 py-5 text-center">
                    <span className={`px-4 py-1 rounded-full text-xs font-medium ${req.status === 'UNREAD' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                      {req.status === 'UNREAD' ? 'Oxunmamış' : 'Oxunmuş'}
                    </span>
                                </td>
                                <td className="px-6 py-5 text-center">
                                    <div className="flex gap-2 justify-center">
                                        <button
                                            onClick={() => setSelectedRequest(req)}
                                            className="p-3 hover:bg-blue-100 rounded-xl text-blue-600"
                                            title="Cavab yaz"
                                        >
                                            <Reply size={20} />
                                        </button>
                                        <button
                                            onClick={() => markAsRead(req.id)}
                                            className="p-3 hover:bg-gray-100 rounded-xl text-gray-600"
                                            title="Oxunmuş et"
                                        >
                                            <Eye size={20} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Cavab Modalı */}
            {selectedRequest && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-white rounded-3xl p-8 w-full max-w-lg">
                        <h2 className="text-xl font-semibold mb-4">Cavab yaz: {selectedRequest.nameSurname}</h2>

                        <textarea
                            value={answerText}
                            onChange={(e) => setAnswerText(e.target.value)}
                            className="w-full h-40 p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 resize-y"
                            placeholder="Müştəriyə cavab yazın..."
                        />

                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={sendAnswer}
                                className="flex-1 bg-blue-600 text-white py-3.5 rounded-2xl font-medium hover:bg-blue-700"
                            >
                                Göndər
                            </button>
                            <button
                                onClick={() => {
                                    setSelectedRequest(null);
                                    setAnswerText('');
                                }}
                                className="flex-1 bg-gray-200 py-3.5 rounded-2xl font-medium hover:bg-gray-300"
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

export default Requests;