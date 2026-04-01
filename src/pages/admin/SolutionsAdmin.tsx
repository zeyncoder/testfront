import { useState } from 'react';
import toast from 'react-hot-toast';

interface SolutionContent {
    header: string;
    description: string;
    paymentCount: number;
    userCount: number;
    mainImage?: string;
    contact: {
        phones: string[];
        emails: string[];
    };
}

const SolutionsAdmin = () => {
    const [content, setContent] = useState<SolutionContent>({
        header: "All-in-One Solutions. Built for Modern Hotels",
        description: "From front desk operations to restaurant POS and inventory control, our unified platform connects every department into one powerful, real-time system — reducing costs, saving time, and elevating guest experiences.",
        paymentCount: 12,
        userCount: 12,
        mainImage: "",
        contact: {
            phones: ["+994 50 000 0000", "+994 50 000 0000", "+994 50 000 0000"],
            emails: ["webonly@gmail.com", "webonly@gmail.com", "webonly@gmail.com"]
        }
    });

    const [editing, setEditing] = useState(false);
    const [tempContent, setTempContent] = useState(content);

    const openEdit = () => {
        setTempContent(content);
        setEditing(true);
    };

    const saveChanges = () => {
        setContent(tempContent);
        setEditing(false);
        toast.success('Solutions məlumatları yadda saxlanıldı');
    };

    return (
        <div className="space-y-10">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Solutions</h1>
                <button
                    onClick={openEdit}
                    className="px-6 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition"
                >
                    Edit Solutions
                </button>
            </div>

            {/* Header & Description */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <div className="mb-6">
                    <p className="text-sm font-medium text-gray-500 mb-1">Header</p>
                    <p className="text-xl font-semibold">{content.header}</p>
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Description</p>
                    <p className="text-gray-700 leading-relaxed">{content.description}</p>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">Payment</p>
                    <p className="text-5xl font-bold mt-4">{content.paymentCount}</p>
                </div>
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">User</p>
                    <p className="text-5xl font-bold mt-4">{content.userCount}</p>
                </div>
            </div>

            {/* Main Image Upload Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-dashed border-gray-300 min-h-[380px] flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
                        📤
                    </div>
                    <p className="font-medium">Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-500 mt-1">Main Solutions Image</p>
                </div>

                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                    <img
                        src="https://via.placeholder.com/800x450/1f2937/ffffff?text=Tablet+Dashboard+Preview"
                        alt="Solutions Preview"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold">Contact</h3>
                    <button className="text-blue-600 hover:text-blue-700">+ Əlavə et</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {content.contact.phones.map((phone, i) => (
                        <div key={i} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
                            <span>📞</span>
                            <span>{phone}</span>
                        </div>
                    ))}
                    {content.contact.emails.map((email, i) => (
                        <div key={i} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
                            <span>✉️</span>
                            <span>{email}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Edit Modal */}
            {editing && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-white rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-auto">
                        <h2 className="text-2xl font-semibold mb-6">Solutions Redaktəsi</h2>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-2">Header</label>
                                <input
                                    type="text"
                                    value={tempContent.header}
                                    onChange={(e) => setTempContent({ ...tempContent, header: e.target.value })}
                                    className="w-full border border-gray-300 rounded-2xl px-4 py-3"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Description</label>
                                <textarea
                                    value={tempContent.description}
                                    onChange={(e) => setTempContent({ ...tempContent, description: e.target.value })}
                                    className="w-full h-32 border border-gray-300 rounded-2xl px-4 py-3"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Payment Sayı</label>
                                    <input
                                        type="number"
                                        value={tempContent.paymentCount}
                                        onChange={(e) => setTempContent({ ...tempContent, paymentCount: Number(e.target.value) })}
                                        className="w-full border border-gray-300 rounded-2xl px-4 py-3"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">User Sayı</label>
                                    <input
                                        type="number"
                                        value={tempContent.userCount}
                                        onChange={(e) => setTempContent({ ...tempContent, userCount: Number(e.target.value) })}
                                        className="w-full border border-gray-300 rounded-2xl px-4 py-3"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-10">
                            <button
                                onClick={saveChanges}
                                className="flex-1 bg-blue-600 text-white py-3.5 rounded-2xl font-medium hover:bg-blue-700"
                            >
                                Yadda Saxla
                            </button>
                            <button
                                onClick={() => setEditing(false)}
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

export default SolutionsAdmin;