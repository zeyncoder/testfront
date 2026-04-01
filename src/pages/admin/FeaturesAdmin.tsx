import { useState } from 'react';
import toast from 'react-hot-toast';

interface FeatureItem {
    id?: number;
    header: string;
    description: string;
    sortOrder: number;
}

interface FeatureSection {
    id?: number;
    title: string;
    sortOrder: number;
    items: FeatureItem[];
}

const FeaturesAdmin = () => {
    const [sections, setSections] = useState<FeatureSection[]>([
        {
            id: 1,
            title: "Operations Management",
            sortOrder: 1,
            items: [
                { header: "Front Office", description: "Reservations, check-ins, room availability, and guest information efficiently from one streamlined interface.", sortOrder: 1 },
                { header: "House Keeping", description: "Room cleaning and maintenance management with real-time updates.", sortOrder: 2 }
            ]
        },
        {
            id: 2,
            title: "Finance & Administration",
            sortOrder: 2,
            items: [
                { header: "Accounting", description: "Financial tracking, reporting and invoicing.", sortOrder: 1 }
            ]
        }
    ]);

    const [editingSection, setEditingSection] = useState<FeatureSection | null>(null);
    const [newItemHeader, setNewItemHeader] = useState('');
    const [newItemDesc, setNewItemDesc] = useState('');

    const openEdit = (section: FeatureSection) => {
        setEditingSection({ ...section });
        setNewItemHeader('');
        setNewItemDesc('');
    };

    const saveSection = () => {
        if (!editingSection) return;

        setSections(sections.map(s =>
            s.id === editingSection.id ? editingSection : s
        ));

        toast.success('Bölmə yadda saxlanıldı');
        setEditingSection(null);
    };

    const addItem = () => {
        if (!editingSection || !newItemHeader.trim()) return;

        const newItem: FeatureItem = {
            header: newItemHeader,
            description: newItemDesc,
            sortOrder: editingSection.items.length + 1
        };

        setEditingSection({
            ...editingSection,
            items: [...editingSection.items, newItem]
        });

        setNewItemHeader('');
        setNewItemDesc('');
    };

    const removeItem = (index: number) => {
        if (!editingSection) return;
        const updatedItems = editingSection.items.filter((_, i) => i !== index);
        setEditingSection({ ...editingSection, items: updatedItems });
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Features</h1>
                    <p className="text-gray-600 mt-1">Platformanın xüsusiyyətlərini idarə edin</p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {sections.map((section) => (
                    <div key={section.id} className="bg-white rounded-3xl shadow p-8 border border-gray-100">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-semibold">{section.title}</h2>
                            <button
                                onClick={() => openEdit(section)}
                                className="px-6 py-2 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition"
                            >
                                Edit
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {section.items.map((item, i) => (
                                <div key={i} className="bg-gray-50 p-6 rounded-2xl">
                                    <h4 className="font-semibold text-lg mb-2">{item.header}</h4>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Modal */}
            {editingSection && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-white rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-auto">
                        <h2 className="text-2xl font-semibold mb-6">Edit: {editingSection.title}</h2>

                        <div className="mb-8">
                            <h3 className="font-medium mb-4">Mövcud xüsusiyyətlər:</h3>
                            {editingSection.items.map((item, index) => (
                                <div key={index} className="bg-gray-50 p-4 rounded-2xl mb-3 flex justify-between items-center">
                                    <div>
                                        <p className="font-medium">{item.header}</p>
                                        <p className="text-sm text-gray-600">{item.description}</p>
                                    </div>
                                    <button
                                        onClick={() => removeItem(index)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Sil
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="border-t pt-6">
                            <h3 className="font-medium mb-3">Yeni xüsusiyyət əlavə et</h3>
                            <input
                                type="text"
                                value={newItemHeader}
                                onChange={(e) => setNewItemHeader(e.target.value)}
                                placeholder="Xüsusiyyət başlığı"
                                className="w-full border border-gray-300 rounded-2xl px-4 py-3 mb-3"
                            />
                            <textarea
                                value={newItemDesc}
                                onChange={(e) => setNewItemDesc(e.target.value)}
                                placeholder="Təsvir"
                                className="w-full border border-gray-300 rounded-2xl px-4 py-3 h-24 mb-4"
                            />
                            <button
                                onClick={addItem}
                                className="px-6 py-3 bg-gray-800 text-white rounded-2xl hover:bg-black"
                            >
                                Əlavə et
                            </button>
                        </div>

                        <div className="flex gap-4 mt-10">
                            <button onClick={saveSection} className="flex-1 bg-blue-600 text-white py-3.5 rounded-2xl font-medium hover:bg-blue-700">
                                Yadda Saxla
                            </button>
                            <button onClick={() => setEditingSection(null)} className="flex-1 bg-gray-200 py-3.5 rounded-2xl font-medium hover:bg-gray-300">
                                Ləğv et
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FeaturesAdmin;